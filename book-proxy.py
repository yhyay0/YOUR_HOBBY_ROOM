#!/usr/bin/env python3
"""Local, public-PDF-only fetch helper for the room's book editor."""

import http.client
import ipaddress
import json
import socket
import ssl
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from urllib.parse import urljoin, urlsplit

HOST = "127.0.0.1"
PORT = 8766
MAX_PDF_SIZE = 100_000_000
slots = threading.BoundedSemaphore(2)


def allowed_origin(origin):
    if origin == "null":
        return True
    try:
        parsed = urlsplit(origin)
        return (
            parsed.scheme in ("http", "https")
            and parsed.hostname in ("localhost", "127.0.0.1", "::1")
            and parsed.username is None
            and parsed.password is None
            and not parsed.path
            and not parsed.query
            and not parsed.fragment
            and (parsed.port is None or 1 <= parsed.port <= 65535)
        )
    except ValueError:
        return False


def open_public_connection(host, port, secure):
    addresses = socket.getaddrinfo(host, port, type=socket.SOCK_STREAM)
    if not addresses:
        raise ValueError("The PDF host could not be resolved.")
    for _, _, _, _, address in addresses:
        ip = ipaddress.ip_address(address[0])
        if not ip.is_global or ip.is_multicast:
            raise ValueError("Private and local network addresses are not supported.")
    last_error = None
    for family, kind, protocol, _, address in addresses:
        connection = socket.socket(family, kind, protocol)
        connection.settimeout(25)
        try:
            connection.connect(address)
            if secure:
                connection = ssl.create_default_context().wrap_socket(connection, server_hostname=host)
            return connection
        except OSError as error:
            last_error = error
            connection.close()
    raise last_error or OSError("Could not connect to the PDF host.")


def fetch_pdf(url):
    for _ in range(6):
        parsed = urlsplit(url)
        if parsed.scheme not in ("http", "https") or not parsed.hostname or parsed.username or parsed.password:
            raise ValueError("Enter a valid HTTP or HTTPS PDF link without credentials.")
        port = parsed.port or (443 if parsed.scheme == "https" else 80)
        connection = http.client.HTTPConnection(parsed.hostname, port, timeout=25)
        try:
            connection.sock = open_public_connection(parsed.hostname, port, parsed.scheme == "https")
            path = parsed.path or "/"
            if parsed.query:
                path += "?" + parsed.query
            connection.request("GET", path, headers={
                "Accept": "application/pdf, application/octet-stream;q=0.9, */*;q=0.1",
                "Accept-Encoding": "identity",
                "User-Agent": "Mozilla/5.0",
            })
            response = connection.getresponse()
            if response.status in (301, 302, 303, 307, 308):
                location = response.getheader("Location")
                if not location:
                    raise ValueError("The link redirected without a destination.")
                url = urljoin(url, location)
                continue
            if response.status != 200:
                raise ValueError(f"The link returned HTTP {response.status}.")
            length = response.getheader("Content-Length")
            if length and int(length) > MAX_PDF_SIZE:
                raise ValueError("Book files must be 100 MB or smaller.")
            data = response.read(MAX_PDF_SIZE + 1)
            if len(data) > MAX_PDF_SIZE:
                raise ValueError("Book files must be 100 MB or smaller.")
            if b"%PDF-" not in data[:1024]:
                raise ValueError("The link did not return a PDF file.")
            return data, url
        finally:
            connection.close()
    raise ValueError("The link redirected too many times.")


class BookProxy(BaseHTTPRequestHandler):
    def cors_headers(self):
        self.send_header("Access-Control-Allow-Origin", self.headers["Origin"])
        self.send_header("Access-Control-Allow-Methods", "POST, OPTIONS")
        self.send_header("Access-Control-Allow-Headers", "Content-Type")
        self.send_header("Access-Control-Expose-Headers", "X-Book-Final-URL")
        self.send_header("Access-Control-Allow-Private-Network", "true")
        self.send_header("Vary", "Origin")

    def authorized(self):
        return (
            self.path == "/pdf"
            and self.headers.get("Host") == f"{HOST}:{PORT}"
            and allowed_origin(self.headers.get("Origin", ""))
        )

    def do_OPTIONS(self):
        if not self.authorized():
            self.send_error(403)
            return
        self.send_response(204)
        self.cors_headers()
        self.end_headers()

    def do_POST(self):
        if not self.authorized() or self.headers.get_content_type() != "application/json":
            self.send_error(403)
            return
        try:
            length = int(self.headers.get("Content-Length", "0"))
            if length < 1 or length > 8192:
                raise ValueError("Invalid request size.")
            body = json.loads(self.rfile.read(length))
            if not isinstance(body, dict) or not isinstance(body.get("url"), str):
                raise ValueError("A PDF link is required.")
            with slots:
                data, final_url = fetch_pdf(body["url"])
        except (ValueError, OSError, http.client.HTTPException) as error:
            data = json.dumps({"error": str(error)}).encode("utf-8")
            self.send_response(400)
            self.cors_headers()
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            try:
                self.wfile.write(data)
            except (BrokenPipeError, ConnectionResetError):
                pass
            return
        self.send_response(200)
        self.cors_headers()
        self.send_header("Content-Type", "application/pdf")
        self.send_header("X-Book-Final-URL", final_url)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        try:
            self.wfile.write(data)
        except (BrokenPipeError, ConnectionResetError):
            pass


if __name__ == "__main__":
    server = ThreadingHTTPServer((HOST, PORT), BookProxy)
    print(f"Book PDF helper listening on http://{HOST}:{PORT}", flush=True)
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        pass
    finally:
        server.server_close()
