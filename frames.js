const roomFrames = [...document.querySelectorAll(".room-frame")];
const frameDialog = document.querySelector("#frame-dialog");
const frameTitle = document.querySelector("#frame-dialog-title");
const frameClose = document.querySelector("#frame-close");
const frameUpload = document.querySelector("#frame-upload");
const frameRemove = document.querySelector("#frame-remove");
const frameStatus = document.querySelector("#frame-status");
const framePreviewImage = document.querySelector("#frame-preview-image");
const framePlaceholder = document.querySelector("#frame-placeholder");
const frameUrls = Array(roomFrames.length).fill("");
let frameEntries = Array(roomFrames.length).fill(null);
let selectedFrameIndex = -1;
let frameStorageError = "";
let frameBusy = false;

function validateFrames(record) {
  if (!record) return Array(roomFrames.length).fill(null);
  if (record.mode !== frameStoreKey || !Array.isArray(record.images)
    || record.images.length !== roomFrames.length
    || record.images.some((image) => image !== null && (!(image instanceof Blob) || !image.type.startsWith("image/")))) {
    throw new Error("Saved picture frame data has an invalid format.");
  }
  return record.images;
}

function loadFrames() {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readonly");
    const request = transaction.objectStore("images").get(frameStoreKey);
    request.onsuccess = () => {
      try { resolve(validateFrames(request.result)); } catch (error) { reject(error); }
    };
    request.onerror = () => reject(request.error);
    transaction.onabort = () => reject(transaction.error ?? new Error("Picture frame loading was cancelled."));
  }));
}

function updateFrame(index, image) {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    const store = transaction.objectStore("images");
    const request = store.get(frameStoreKey);
    let updated;
    let failure;
    request.onsuccess = () => {
      try {
        updated = [...validateFrames(request.result)];
        updated[index] = image;
        store.put({ mode: frameStoreKey, images: updated });
      } catch (error) {
        failure = error;
        transaction.abort();
      }
    };
    request.onerror = () => { failure = request.error; transaction.abort(); };
    transaction.oncomplete = () => resolve(updated);
    transaction.onerror = () => reject(failure ?? transaction.error);
    transaction.onabort = () => reject(failure ?? transaction.error ?? new Error("Picture frame save was cancelled."));
  }));
}

function renderFrames() {
  roomFrames.forEach((frame, index) => {
    if (frameUrls[index]) URL.revokeObjectURL(frameUrls[index]);
    frameUrls[index] = frameEntries[index] ? URL.createObjectURL(frameEntries[index]) : "";
    const photo = frame.querySelector(".room-frame-photo");
    if (frameUrls[index]) photo.setAttribute("href", frameUrls[index]);
    else photo.removeAttribute("href");
  });
  if (frameDialog.open) {
    const url = frameUrls[selectedFrameIndex];
    if (url) framePreviewImage.src = url;
    else framePreviewImage.removeAttribute("src");
    framePreviewImage.hidden = !url;
    framePlaceholder.hidden = Boolean(url);
  }
}

function setFrameBusy(busy) {
  frameBusy = busy;
  frameUpload.disabled = busy || Boolean(frameStorageError);
  frameRemove.disabled = busy || Boolean(frameStorageError) || !frameEntries[selectedFrameIndex];
  frameClose.disabled = busy;
}

function canvasBlob(canvas, type, quality) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((blob) => {
      if (blob) resolve(blob);
      else reject(new Error("The browser could not compress this image."));
    }, type, quality);
  });
}

async function compressFrameImage(file, frame) {
  if (!file.type.startsWith("image/")) throw new Error("Choose a supported image file.");
  if (file.size > 100 * 1024 * 1024) throw new Error("Choose an image smaller than 100 MB.");
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const aspect = Number(frame.dataset.imageWidth) / Number(frame.dataset.imageHeight);
    const cropWidth = Math.min(image.naturalWidth, image.naturalHeight * aspect);
    const cropHeight = cropWidth / aspect;
    if (!cropWidth || !cropHeight) throw new Error("The image has no visible pixels.");
    const scale = Math.min(1, Number(frame.dataset.imageWidth) * 4 / cropWidth);
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(cropWidth * scale));
    canvas.height = Math.max(1, Math.round(cropHeight * scale));
    const context = canvas.getContext("2d");
    if (!context) throw new Error("Image processing is unavailable in this browser.");
    context.imageSmoothingQuality = "high";
    context.drawImage(image, (image.naturalWidth - cropWidth) / 2, (image.naturalHeight - cropHeight) / 2,
      cropWidth, cropHeight, 0, 0, canvas.width, canvas.height);
    const [png, webp] = await Promise.all([canvasBlob(canvas, "image/png"), canvasBlob(canvas, "image/webp", 0.96)]);
    return webp.size < png.size ? webp : png;
  } finally {
    URL.revokeObjectURL(url);
  }
}

const framesReady = loadFrames().then((images) => {
  frameEntries = images;
  renderFrames();
}).catch((error) => {
  frameStorageError = error.message;
  console.error("Could not load picture frames:", error);
});

roomFrames.forEach((frame, index) => {
  frame.addEventListener("click", () => {
    void framesReady.then(() => {
      if (frameDialog.open) return;
      selectedFrameIndex = index;
      frameTitle.textContent = `PICTURE FRAME ${index + 1}`;
      frameStatus.textContent = frameStorageError ? `Unable to load frames: ${frameStorageError}` : "";
      frameDialog.showModal();
      renderFrames();
      setFrameBusy(false);
    });
  });
});

frameUpload.addEventListener("change", () => {
  const file = frameUpload.files[0];
  frameUpload.value = "";
  if (!file || frameBusy || frameStorageError) return;
  const index = selectedFrameIndex;
  setFrameBusy(true);
  frameStatus.textContent = "Processing image...";
  void compressFrameImage(file, roomFrames[index]).then((image) => updateFrame(index, image)).then((images) => {
    frameEntries = images;
    renderFrames();
    frameStatus.textContent = "Image saved.";
  }).catch((error) => {
    frameStatus.textContent = `Could not save image: ${error.message}`;
  }).finally(() => setFrameBusy(false));
});

frameRemove.addEventListener("click", () => {
  if (frameBusy || frameStorageError || !frameEntries[selectedFrameIndex]) return;
  setFrameBusy(true);
  frameStatus.textContent = "";
  void updateFrame(selectedFrameIndex, null).then((images) => {
    frameEntries = images;
    renderFrames();
    frameStatus.textContent = "Image removed.";
  }).catch((error) => {
    frameStatus.textContent = `Could not remove image: ${error.message}`;
  }).finally(() => setFrameBusy(false));
});

frameClose.addEventListener("click", () => frameDialog.close());
frameDialog.addEventListener("cancel", (event) => { if (frameBusy) event.preventDefault(); });