# Loading PDF links

When a PDF website blocks direct browser access, run the local helper:

```sh
cd /Users/yhyay/Desktop/virtual-pet-website
python3 book-proxy.py
```

Keep it running while loading links. The room can stay at its existing address;
its saved data does not move. The helper fetches only public HTTP/HTTPS PDF
files and does not send the link to a third-party proxy. Some sites may still
require sign-in or block automated downloads.
