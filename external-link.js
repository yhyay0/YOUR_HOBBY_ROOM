const roomLink = document.querySelector("#room-link");
const roomLinkMessage = document.querySelector("#room-link-message");
const roomLinkDialog = document.querySelector("#room-link-dialog");
const roomLinkForm = document.querySelector("#room-link-form");
const roomLinkUrl = document.querySelector("#room-link-url");
const roomLinkError = document.querySelector("#room-link-error");
const roomLinkClose = document.querySelector("#room-link-close");
let roomLinkEntry = null;
let roomLinkStorageError = "";
let roomLinkBusy = false;
let roomLinkClickTimer = null;

function isRoomLinkUrl(value) {
  try {
    const url = new URL(value);
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function validateRoomLink(record) {
  if (!record) return null;
  const link = record.link;
  if (record.mode !== externalLinkStoreKey || !link || typeof link !== "object"
    || typeof link.url !== "string" || (link.url && !isRoomLinkUrl(link.url))
    || (link.name !== undefined && typeof link.name !== "string")
    || (link.cover != null && (!(link.cover instanceof Blob) || !link.cover.type.startsWith("image/")))
    || (link.file != null && (!(link.file instanceof Blob) || link.file.type !== "application/epub+zip"))) {
    throw new Error("Saved link data has an invalid format.");
  }
  return link;
}

function showRoomLinkMessage(message) {
  roomLinkMessage.textContent = message;
  roomLinkMessage.hidden = !message;
}

const roomLinkReady = imageDatabase.then((database) => new Promise((resolve, reject) => {
  const transaction = database.transaction("images", "readonly");
  const request = transaction.objectStore("images").get(externalLinkStoreKey);
  request.onsuccess = () => {
    try { resolve(validateRoomLink(request.result)); } catch (error) { reject(error); }
  };
  request.onerror = () => reject(request.error);
  transaction.onabort = () => reject(transaction.error ?? new Error("Link loading was cancelled."));
})).then((entry) => {
  roomLinkEntry = entry;
}).catch((error) => {
  roomLinkStorageError = error.message;
  showRoomLinkMessage(`Could not load link: ${error.message}`);
  console.error("Could not load link:", error);
});

function openRoomLink() {
  if (roomLinkStorageError) {
    showRoomLinkMessage(`Could not load link: ${roomLinkStorageError}`);
    return;
  }
  if (!roomLinkEntry?.url) {
    showRoomLinkMessage("");
    return;
  }
  const tab = window.open("about:blank", "_blank");
  if (!tab) {
    showRoomLinkMessage("Could not open link. Allow pop-ups and try again.");
    return;
  }
  tab.opener = null;
  tab.location.replace(roomLinkEntry.url);
  showRoomLinkMessage("");
}

async function editRoomLink() {
  window.clearTimeout(roomLinkClickTimer);
  roomLinkClickTimer = null;
  await roomLinkReady;
  if (roomLinkDialog.open) return;
  roomLinkUrl.value = roomLinkEntry?.url ?? "";
  roomLinkError.textContent = roomLinkStorageError ? `Could not load link: ${roomLinkStorageError}` : "";
  roomLinkForm.querySelector('button[type="submit"]').disabled = Boolean(roomLinkStorageError);
  showRoomLinkMessage("");
  roomLinkDialog.showModal();
  roomLinkUrl.focus();
}

roomLink.addEventListener("click", (event) => {
  if (event.detail === 0) {
    void roomLinkReady.then(openRoomLink);
  } else if (event.detail === 1) {
    window.clearTimeout(roomLinkClickTimer);
    roomLinkClickTimer = window.setTimeout(() => {
      roomLinkClickTimer = null;
      void roomLinkReady.then(openRoomLink);
    }, 500);
  }
});
roomLink.addEventListener("dblclick", () => { void editRoomLink(); });
roomLink.addEventListener("keydown", (event) => {
  if (event.key === "F2") {
    event.preventDefault();
    void editRoomLink();
  }
});
roomLinkClose.addEventListener("click", () => roomLinkDialog.close());
roomLinkDialog.addEventListener("cancel", (event) => { if (roomLinkBusy) event.preventDefault(); });
roomLinkForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (roomLinkBusy || roomLinkStorageError) return;
  const value = roomLinkUrl.value.trim();
  if (value && !isRoomLinkUrl(value)) {
    roomLinkError.textContent = "Enter a valid HTTP or HTTPS link without credentials.";
    return;
  }
  const url = value ? new URL(value).href : "";
  roomLinkBusy = true;
  roomLinkClose.disabled = true;
  roomLinkForm.querySelector('button[type="submit"]').disabled = true;
  roomLinkError.textContent = "";
  try {
    const database = await imageDatabase;
    const entry = await new Promise((resolve, reject) => {
      const transaction = database.transaction("images", "readwrite");
      const store = transaction.objectStore("images");
      const request = store.get(externalLinkStoreKey);
      let updated;
      let failure;
      request.onsuccess = () => {
        try {
          const previous = validateRoomLink(request.result);
          updated = { ...(previous ?? { name: "External link", cover: null, file: null }), url };
          if (previous && previous.url !== url) {
            updated.cover = null;
            updated.file = null;
          }
          store.put({ mode: externalLinkStoreKey, link: updated });
        } catch (error) {
          failure = error;
          transaction.abort();
        }
      };
      request.onerror = () => { failure = request.error; transaction.abort(); };
      transaction.oncomplete = () => resolve(updated);
      transaction.onerror = () => reject(failure ?? transaction.error);
      transaction.onabort = () => reject(failure ?? transaction.error ?? new Error("Link save was cancelled."));
    });
    roomLinkEntry = entry;
    roomLinkDialog.close();
  } catch (error) {
    roomLinkError.textContent = `Could not save link: ${error.message}`;
  } finally {
    roomLinkBusy = false;
    roomLinkClose.disabled = false;
    roomLinkForm.querySelector('button[type="submit"]').disabled = false;
  }
});