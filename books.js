const bookSteps = [...document.querySelectorAll(".room-step")];
const bookDialog = document.querySelector("#book-dialog");
const bookForm = document.querySelector("#book-form");
const bookNameInput = document.querySelector("#book-name");
const bookLinkInput = document.querySelector("#book-link");
const bookStatus = document.querySelector("#book-status");
const bookCover = document.querySelector("#book-cover");
const bookEpubPreview = document.querySelector("#book-epub-preview");
const bookPlaceholder = document.querySelector("#book-preview-placeholder");
const bookSave = document.querySelector("#book-save");
const bookRead = document.querySelector("#book-read");
const bookClose = document.querySelector("#book-close");
const bookLoadLink = document.querySelector("#book-load-link");
const bookLinkLoading = document.querySelector("#book-link-loading");
const bookCancelLoad = document.querySelector("#book-cancel-load");
const bookRemove = document.querySelector("#book-remove");
const bookRemoveConfirm = document.querySelector("#book-remove-confirm");
const bookConfirmRemove = document.querySelector("#book-confirm-remove");
const bookCancelRemove = document.querySelector("#book-cancel-remove");
const bookRemoveStatus = document.querySelector("#book-remove-status");
const bookColors = [
  ["Green", "#00a34a"], ["Red", "#d85d5d"], ["Orange", "#e6924a"],
  ["Yellow", "#e8c15a"], ["Blue", "#5f9acb"], ["Purple", "#9d7bc2"],
  ["Pink", "#e994ad"], ["Brown", "#a57759"], ["Teal", "#5caea4"],
  ["Grey", "#9099a0"],
];
const emptyBookColors = bookSteps.map(() => bookColors[Math.floor(Math.random() * bookColors.length)][1]);
let bookEntries = Array(12).fill(null);
let bookDraft = null;
let selectedBookIndex = -1;
let bookStorageError = "";
let bookBusy = false;
let bookPreviewUrl = "";
let previewEpub = null;
let previewRendition = null;
let bookPreviewVersion = 0;
let bookLinkController = null;

if (window.pdfjsLib) pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdfjs/pdf.worker.min.js";

function validateBooks(record) {
  if (!record) return Array(12).fill(null);
  if (record.mode !== bookStoreKey || !Array.isArray(record.books) || record.books.length !== 12
    || record.books.some((book) => book !== null && (
      typeof book !== "object" || typeof book.name !== "string"
      || typeof book.link !== "string" || !bookColors.some(([, color]) => color === book.color)
      || !["", "pdf", "epub", "image", "web"].includes(book.type)
      || (book.file !== null && !(book.file instanceof Blob))
      || (book.cover !== null && !(book.cover instanceof Blob))
    ))) {
    throw new Error("Saved book data has an invalid format.");
  }
  return record.books;
}

function loadBooks() {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readonly");
    const request = transaction.objectStore("images").get(bookStoreKey);
    request.onsuccess = () => {
      try { resolve(validateBooks(request.result)); } catch (error) { reject(error); }
    };
    request.onerror = () => reject(request.error);
    transaction.onerror = () => reject(transaction.error);
  }));
}

function saveBooks(books) {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    transaction.objectStore("images").put({ mode: bookStoreKey, books });
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error ?? new Error("Book save was cancelled."));
  }));
}

function renderBookStep(index) {
  const step = bookSteps[index];
  const book = bookEntries[index];
  const name = book?.name.trim() || `Book ${index + 1}`;
  step.querySelector(".room-step-title").textContent = name;
  step.setAttribute("aria-label", `${name}. Open book details`);
  step.querySelector("feFlood").setAttribute("flood-color", book?.color ?? emptyBookColors[index]);
}

bookSteps.forEach((step, index) => {
  step.setAttribute("role", "button");
  step.tabIndex = 0;
  const title = document.createElement("span");
  title.className = "room-step-title";
  title.setAttribute("aria-hidden", "true");
  step.append(title);
  const svg = step.querySelector("svg");
  const ns = "http://www.w3.org/2000/svg";
  const defs = document.createElementNS(ns, "defs");
  const filter = document.createElementNS(ns, "filter");
  filter.id = `book-step-color-${index}`;
  const flood = document.createElementNS(ns, "feFlood");
  flood.setAttribute("result", "color");
  const composite = document.createElementNS(ns, "feComposite");
  composite.setAttribute("in", "color");
  composite.setAttribute("in2", "SourceAlpha");
  composite.setAttribute("operator", "in");
  filter.append(flood, composite);
  defs.append(filter);
  svg.prepend(defs);
  svg.querySelector("image").setAttribute("filter", `url(#${filter.id})`);
  step.addEventListener("click", () => { void openBook(index); });
  step.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      void openBook(index);
    }
  });
  renderBookStep(index);
});

const colorsContainer = document.querySelector("#book-colors");
bookColors.forEach(([name, color]) => {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "radio";
  input.name = "book-color";
  input.value = color;
  input.setAttribute("aria-label", name);
  const swatch = document.createElement("span");
  swatch.style.setProperty("--swatch", color);
  label.append(input, swatch);
  colorsContainer.append(label);
});

function setBookBusy(busy) {
  bookBusy = busy;
  bookSave.disabled = busy || Boolean(bookStorageError);
  bookRead.disabled = busy;
  bookClose.disabled = busy;
  bookLoadLink.disabled = busy;
  bookRemove.disabled = busy || Boolean(bookStorageError) || !bookEntries[selectedBookIndex];
  bookConfirmRemove.disabled = busy;
  bookCancelRemove.disabled = busy;
  bookForm.querySelectorAll("input").forEach((input) => { input.disabled = busy; });
}

function clearBookPreview() {
  bookPreviewVersion += 1;
  if (previewRendition) previewRendition.destroy();
  if (previewEpub) previewEpub.destroy();
  previewRendition = null;
  previewEpub = null;
  if (bookPreviewUrl) URL.revokeObjectURL(bookPreviewUrl);
  bookPreviewUrl = "";
  bookCover.removeAttribute("src");
  bookCover.hidden = true;
  bookEpubPreview.hidden = true;
  bookEpubPreview.replaceChildren();
  bookPlaceholder.hidden = false;
}

async function showBookPreview(book) {
  clearBookPreview();
  const version = bookPreviewVersion;
  if (book.cover) {
    bookPreviewUrl = URL.createObjectURL(book.cover);
    bookCover.src = bookPreviewUrl;
    await bookCover.decode();
    if (version !== bookPreviewVersion) return;
    bookCover.hidden = false;
    bookPlaceholder.hidden = true;
  } else if (book.type === "epub" && book.file) {
    if (typeof ePub !== "function" || typeof JSZip !== "function") throw new Error("EPUB preview libraries could not load.");
    const data = await book.file.arrayBuffer();
    if (version !== bookPreviewVersion) return;
    previewEpub = ePub(data);
    await previewEpub.ready;
    if (version !== bookPreviewVersion) return;
    bookEpubPreview.hidden = false;
    bookPlaceholder.hidden = true;
    previewRendition = previewEpub.renderTo(bookEpubPreview, {
      width: "100%", height: "100%", spread: "none", allowScriptedContent: false,
    });
    await previewRendition.display();
  }
}

async function openBook(index) {
  if (bookBusy) return;
  await booksReady;
  if (bookDialog.open) return;
  selectedBookIndex = index;
  bookDraft = { ...(bookEntries[index] ?? {
    name: "", link: "", type: "", file: null, cover: null, color: emptyBookColors[index],
  }) };
  bookNameInput.value = bookDraft.name;
  bookLinkInput.value = bookDraft.link;
  bookForm.elements["book-color"].value = bookDraft.color;
  bookStatus.textContent = bookStorageError ? `Unable to load books: ${bookStorageError}` : "";
  bookDialog.showModal();
  setBookBusy(true);
  try {
    await showBookPreview(bookDraft);
  } catch (error) {
    bookStatus.textContent = `Unable to show book preview: ${error.message}`;
  } finally {
    setBookBusy(false);
  }
}

async function renderPdfCover(file) {
  if (!window.pdfjsLib) throw new Error("PDF preview library could not load.");
  const document = await pdfjsLib.getDocument({ data: await file.arrayBuffer(), isEvalSupported: false }).promise;
  try {
    const page = await document.getPage(1);
    const viewport = page.getViewport({ scale: 1 });
    const scale = Math.min(800 / viewport.width, 1000 / viewport.height);
    const scaled = page.getViewport({ scale });
    const canvas = window.document.createElement("canvas");
    canvas.width = Math.ceil(scaled.width);
    canvas.height = Math.ceil(scaled.height);
    await page.render({ canvasContext: canvas.getContext("2d"), viewport: scaled }).promise;
    return await new Promise((resolve, reject) => canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("Could not create the PDF cover."));
    }, "image/png"));
  } finally {
    await document.destroy();
  }
}

async function validateBookImage(blob) {
  if (!blob.type.startsWith("image/")) throw new Error("Choose a valid image.");
  const url = URL.createObjectURL(blob);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
  } finally {
    URL.revokeObjectURL(url);
  }
}

function waitForBookOperation(promise, signal) {
  if (!signal) return promise;
  return new Promise((resolve, reject) => {
    const abort = () => reject(new DOMException("Loading cancelled.", "AbortError"));
    if (signal.aborted) {
      abort();
    } else {
      signal.addEventListener("abort", abort, { once: true });
    }
    promise.then((result) => {
      signal.removeEventListener("abort", abort);
      resolve(result);
    }, (error) => {
      signal.removeEventListener("abort", abort);
      reject(error);
    });
  });
}

async function importBookFile(file, type, link = "", signal) {
  if (!file) return;
  if (file.size > 100_000_000) throw new Error("Book files must be 100 MB or smaller.");
  let cover = null;
  if (type === "pdf") {
    cover = await waitForBookOperation(renderPdfCover(file), signal);
  } else if (type === "image") {
    await waitForBookOperation(validateBookImage(file), signal);
    cover = file;
  } else if (type === "epub") {
    if (typeof ePub !== "function" || typeof JSZip !== "function") throw new Error("EPUB preview libraries could not load.");
    const validate = async () => {
      const epub = ePub(await file.arrayBuffer());
      try { await epub.ready; } finally { epub.destroy(); }
    };
    await waitForBookOperation(validate(), signal);
  }
  const name = file.name.replace(/\.(pdf|epub|png|jpe?g|gif|webp|avif)$/i, "") || "Untitled book";
  const next = { ...bookDraft, name, link, type, file, cover };
  await waitForBookOperation(showBookPreview(next), signal);
  bookDraft = next;
  bookNameInput.value = next.name;
  bookLinkInput.value = link;
}

async function loadBookLink(signal) {
  const url = new URL(bookLinkInput.value);
  if (!["http:", "https:"].includes(url.protocol)) throw new Error("Enter an HTTP or HTTPS link.");
  let response;
  let finalUrl = url.href;
  try {
    response = await fetch(url.href, { signal });
    finalUrl = response.url;
  } catch (error) {
    if (signal?.aborted) throw error;
    if (!(error instanceof TypeError)) throw error;
    try {
      response = await fetch("http://127.0.0.1:8766/pdf", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: url.href }),
        signal,
      });
    } catch (helperError) {
      if (signal?.aborted) throw helperError;
      if (!(helperError instanceof TypeError)) throw helperError;
      throw new Error("The site blocked browser access. Start the local PDF helper with python3 book-proxy.py and try again.");
    }
    if (!response.ok) {
      const details = response.headers.get("content-type")?.includes("application/json") ? await response.json() : null;
      throw new Error(details?.error || `The local PDF helper returned HTTP ${response.status}.`);
    }
    finalUrl = response.headers.get("X-Book-Final-URL") || url.href;
  }
  if (!response.ok) throw new Error(`The link returned HTTP ${response.status}.`);
  const type = (response.headers.get("content-type") ?? "").split(";")[0].toLowerCase();
  const blob = await response.blob();
  if (blob.size > 100_000_000) throw new Error("Book files must be 100 MB or smaller.");
  const name = decodeURIComponent(new URL(finalUrl).pathname.split("/").pop() || url.hostname);
  if (type === "application/pdf" || /\.pdf$/i.test(name)) {
    await importBookFile(new File([blob], name, { type: "application/pdf" }), "pdf", url.href, signal);
  } else if (type === "application/epub+zip" || /\.epub$/i.test(name)) {
    await importBookFile(new File([blob], name, { type: "application/epub+zip" }), "epub", url.href, signal);
  } else if (type.startsWith("image/")) {
    await importBookFile(new File([blob], name, { type }), "image", url.href, signal);
  } else if (type === "text/html" || type === "application/xhtml+xml") {
    const html = new DOMParser().parseFromString(await waitForBookOperation(blob.text(), signal), "text/html");
    const title = html.querySelector('meta[property="og:title"]')?.content || html.title || url.hostname;
    const coverUrl = html.querySelector('meta[property="og:image"]')?.content;
    let cover = null;
    if (coverUrl) {
      const coverAddress = new URL(coverUrl, finalUrl);
      if (!["http:", "https:"].includes(coverAddress.protocol)) throw new Error("The page's cover image has an unsupported URL.");
      const coverResponse = await fetch(coverAddress.href, { signal });
      if (!coverResponse.ok) throw new Error(`The cover image returned HTTP ${coverResponse.status}.`);
      cover = await coverResponse.blob();
      await waitForBookOperation(validateBookImage(cover), signal);
    }
    const next = { ...bookDraft, name: title, link: url.href, type: "web", file: null, cover };
    await waitForBookOperation(showBookPreview(next), signal);
    bookDraft = next;
    bookNameInput.value = title;
    bookLinkInput.value = url.href;
    if (!cover) bookStatus.textContent = "This page has no cover image. You can upload one.";
  } else {
    throw new Error("This link is not a PDF, EPUB, image, or HTML page.");
  }
}

async function runBookImport(action, isLink = false) {
  if (bookBusy || bookStorageError) return;
  const controller = isLink ? new AbortController() : null;
  const previewVersion = bookPreviewVersion;
  bookLinkController = controller;
  bookLinkLoading.hidden = !isLink;
  bookCancelLoad.disabled = false;
  setBookBusy(true);
  bookStatus.textContent = "";
  try {
    await action(controller?.signal);
  } catch (error) {
    if (controller?.signal.aborted) {
      bookLinkInput.value = bookDraft.link;
      if (previewVersion !== bookPreviewVersion) {
        clearBookPreview();
        try {
          await showBookPreview(bookDraft);
        } catch (previewError) {
          bookStatus.textContent = `Loading cancelled, but the previous preview could not be restored: ${previewError.message}`;
        }
      }
      if (!bookStatus.textContent) bookStatus.textContent = "Book link loading cancelled.";
    } else {
      bookStatus.textContent = `Could not load book: ${error.message}`;
    }
  } finally {
    bookLinkController = null;
    bookLinkLoading.hidden = true;
    setBookBusy(false);
  }
}

document.querySelector("#book-pdf").addEventListener("change", (event) => {
  const file = event.target.files[0];
  event.target.value = "";
  void runBookImport(() => importBookFile(file, "pdf"));
});
document.querySelector("#book-epub").addEventListener("change", (event) => {
  const file = event.target.files[0];
  event.target.value = "";
  void runBookImport(() => importBookFile(file, "epub"));
});
document.querySelector("#book-cover-upload").addEventListener("change", (event) => {
  const file = event.target.files[0];
  event.target.value = "";
  if (!file) return;
  void runBookImport(async () => {
    if (file.size > 100_000_000) throw new Error("Cover images must be 100 MB or smaller.");
    await validateBookImage(file);
    const next = { ...bookDraft, cover: file };
    await showBookPreview(next);
    bookDraft = next;
  });
});
bookLoadLink.addEventListener("click", () => { void runBookImport(loadBookLink, true); });
bookCancelLoad.addEventListener("click", () => {
  if (!bookLinkController) return;
  bookCancelLoad.disabled = true;
  bookLinkController.abort();
});
bookRead.addEventListener("click", () => {
  if (bookBusy) return;
  const link = bookLinkInput.value.trim();
  let target;
  let fileUrl;
  if (bookDraft.file && (!link || link === bookDraft.link)) {
    const file = bookDraft.type === "pdf"
      ? new Blob([bookDraft.file], { type: "application/pdf" })
      : bookDraft.file;
    fileUrl = URL.createObjectURL(file);
    target = bookDraft.type === "epub"
      ? `book-reader.html#${encodeURIComponent(fileUrl)}`
      : fileUrl;
  } else if (link) {
    try {
      const url = new URL(link);
      if (!["http:", "https:"].includes(url.protocol)) throw new Error("Unsupported protocol");
      target = url.href;
    } catch {
      bookStatus.textContent = "Enter a valid HTTP or HTTPS book link.";
      return;
    }
  } else {
    bookStatus.textContent = "Add a book file or link to read it.";
    return;
  }
  const reader = window.open("about:blank", "_blank");
  if (!reader) {
    if (fileUrl) URL.revokeObjectURL(fileUrl);
    bookStatus.textContent = "The browser blocked the new tab. Allow pop-ups and try again.";
    return;
  }
  reader.opener = null;
  reader.location.replace(target);
  bookStatus.textContent = "";
});
bookRemove.addEventListener("click", () => {
  if (bookBusy || bookStorageError || !bookEntries[selectedBookIndex]) return;
  bookRemoveStatus.textContent = "";
  bookRemoveConfirm.showModal();
  bookCancelRemove.focus();
});
bookCancelRemove.addEventListener("click", () => {
  bookRemoveConfirm.close();
});
bookRemoveConfirm.addEventListener("cancel", (event) => { if (bookBusy) event.preventDefault(); });
bookConfirmRemove.addEventListener("click", () => {
  if (bookBusy || bookStorageError || !bookEntries[selectedBookIndex]) return;
  const next = [...bookEntries];
  next[selectedBookIndex] = null;
  setBookBusy(true);
  bookRemoveStatus.textContent = "";
  void saveBooks(next).then(() => {
    bookEntries = next;
    renderBookStep(selectedBookIndex);
    bookRemoveConfirm.close();
    bookDialog.close();
  }).catch((error) => {
    bookRemoveStatus.textContent = `Could not remove book: ${error.message}`;
  }).finally(() => setBookBusy(false));
});
bookClose.addEventListener("click", () => bookDialog.close());
bookDialog.addEventListener("cancel", (event) => { if (bookBusy) event.preventDefault(); });
bookDialog.addEventListener("close", () => {
  if (!bookDialog.open) clearBookPreview();
});
bookForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (bookBusy || bookStorageError) return;
  const link = bookLinkInput.value.trim();
  if (link) {
    try {
      if (!["http:", "https:"].includes(new URL(link).protocol)) throw new Error("Unsupported protocol");
    } catch {
      bookStatus.textContent = "Enter a valid HTTP or HTTPS book link.";
      return;
    }
  }
  const linkChanged = link !== bookDraft.link;
  const next = [...bookEntries];
  next[selectedBookIndex] = {
    ...bookDraft,
    name: bookNameInput.value.trim(),
    link,
    type: linkChanged && link ? "web" : bookDraft.type,
    file: linkChanged && link ? null : bookDraft.file,
    color: bookForm.elements["book-color"].value,
  };
  setBookBusy(true);
  bookStatus.textContent = "";
  void saveBooks(next).then(() => {
    bookEntries = next;
    renderBookStep(selectedBookIndex);
    bookDialog.close();
  }).catch((error) => {
    bookStatus.textContent = `Could not save book: ${error.message}`;
  }).finally(() => setBookBusy(false));
});

const booksReady = loadBooks().then((books) => {
  bookEntries = books;
  bookSteps.forEach((_, index) => renderBookStep(index));
}).catch((error) => {
  bookStorageError = error.message;
  console.error("Could not load books:", error);
});
