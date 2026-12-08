const readerView = document.querySelector("#reader-view");
const readerTitle = document.querySelector("#reader-title");
const readerStatus = document.querySelector("#reader-status");
const readerPrevious = document.querySelector("#reader-previous");
const readerNext = document.querySelector("#reader-next");
let readerRendition;
let readerBusy = true;

async function turnReaderPage(direction) {
  if (readerBusy || !readerRendition) return;
  readerBusy = true;
  readerPrevious.disabled = true;
  readerNext.disabled = true;
  try {
    await readerRendition[direction]();
    readerStatus.textContent = "";
  } catch (error) {
    readerStatus.textContent = `Could not change page: ${error.message}`;
  } finally {
    readerBusy = false;
    readerPrevious.disabled = false;
    readerNext.disabled = false;
  }
}

readerPrevious.addEventListener("click", () => { void turnReaderPage("prev"); });
readerNext.addEventListener("click", () => { void turnReaderPage("next"); });

async function openReaderBook() {
  try {
    const url = new URL(decodeURIComponent(location.hash.slice(1)));
    if (url.protocol !== "blob:" || url.origin !== location.origin) {
      throw new Error("Open an EPUB from Book Details.");
    }
    if (typeof ePub !== "function" || typeof JSZip !== "function") {
      throw new Error("EPUB reader libraries could not load.");
    }
    const response = await fetch(url.href);
    if (!response.ok) throw new Error(`Could not read the file (HTTP ${response.status}).`);
    const book = ePub(await response.arrayBuffer());
    await book.ready;
    const metadata = await book.loaded.metadata;
    if (metadata.title) {
      readerTitle.textContent = metadata.title;
      document.title = `${metadata.title} - Your Hobby Room`;
    }
    readerRendition = book.renderTo(readerView, {
      width: "100%", height: "100%", spread: "none", allowScriptedContent: false,
    });
    await readerRendition.display();
    readerStatus.textContent = "";
    readerBusy = false;
    readerPrevious.disabled = false;
    readerNext.disabled = false;
  } catch (error) {
    readerStatus.textContent = `Could not open EPUB: ${error.message}`;
    console.error("Could not open EPUB:", error);
  }
}

void openReaderBook();
