const jumpPlatforms = [
  { left: 0, right: 0.15, top: 0.34 },
  { left: 0, right: 0.18, top: 0.675 },
  { left: 0.695, right: 0.86, top: 0.305 },
  { left: 0.675, right: 0.84, top: 0.51 },
  { left: 0.33, right: 0.67, top: 0.675 },
];

const settings = {
  walk: { speed: 8 },
  jump: { speed: 8 },
  sleep: { speed: 8 },
};

const desktop = document.querySelector(".desktop");
const petContainer = document.querySelector("#pet-container");
const floor = document.querySelector(".floor");
const canCount = document.querySelector("#can-count");
const canError = document.querySelector("#can-error");
const gachaOpen = document.querySelector("#gacha-open");
const gachaDialog = document.querySelector("#gacha-dialog");
const gachaClose = document.querySelector("#gacha-close");
const gachaDraw = document.querySelector("#gacha-draw");
const gachaEdit = document.querySelector("#gacha-edit");
const gachaAnimation = document.querySelector("#gacha-animation");
const gachaResult = document.querySelector("#gacha-result");
const gachaCanvas = document.querySelector("#gacha-cat-canvas");
const gachaCatName = document.querySelector("#gacha-cat-name");
const gachaNameForm = document.querySelector("#gacha-name-form");
const gachaStatus = document.querySelector("#gacha-status");
const focusDeviceButton = document.querySelector("#focus-device-button");
const focusDialog = document.querySelector("#focus-dialog");
const focusDialogCloseButton = document.querySelector("#focus-dialog-close");
const focusCatPrevious = document.querySelector("#focus-cat-previous");
const focusCatNext = document.querySelector("#focus-cat-next");
const focusCatCanvas = document.querySelector("#focus-cat-canvas");
const focusCatName = document.querySelector("#focus-cat-name");
const focusCatStatus = document.querySelector("#focus-cat-status");
const focusTimer = document.querySelector("#focus-timer");
const focusToggle = document.querySelector("#focus-toggle");
const focusDescription = document.querySelector("#focus-description");
const focusRewardTime = document.querySelector("#focus-reward-time");
const focusError = document.querySelector("#focus-error");
const adminSettingsOpen = document.querySelector("#admin-settings-open");
const adminSettingsDialog = document.querySelector("#admin-settings-dialog");
const resetDataButton = document.querySelector("#reset-data-button");
const exportDataButton = document.querySelector("#export-data-button");
const loadDataButton = document.querySelector("#load-data-button");
const loadBackupInput = document.querySelector("#load-backup-file");
const adminDataStatus = document.querySelector("#admin-data-status");
const resetConfirmDialog = document.querySelector("#reset-confirm-dialog");
const resetBackButton = document.querySelector("#reset-back-button");
const resetConfirmButton = document.querySelector("#reset-confirm-button");
const archiveInput = document.querySelector("#upload-archive");
const archiveList = document.querySelector("#saved-archives");
const uploadError = document.querySelector("#upload-error");
const petInfoDialog = document.querySelector("#pet-info-dialog");
const petProfileForm = document.querySelector("#pet-profile-form");
const petProfileError = document.querySelector("#pet-profile-error");
const petInfoTitle = document.querySelector("#pet-info-title");
const petAge = document.querySelector("#pet-age");
const petRelationship = document.querySelector("#pet-relationship");
const petRelationshipValue = document.querySelector("#pet-relationship-value");
const petRelationshipNotes = document.querySelector("#pet-relationship-notes");
const petTemperament = document.querySelector("#pet-temperament");
const petTemperamentValue = document.querySelector("#pet-temperament-value");
const petTemperamentNotes = document.querySelector("#pet-temperament-notes");
const profileTagContainers = [...petProfileForm.querySelectorAll("[data-profile-tags]")];
const profileEditFields = [...petProfileForm.querySelectorAll("[data-profile-edit]")];
const profileFieldDisabledStates = new WeakMap();
const welcomeTagContainers = [...document.querySelectorAll("#welcome-wizard [data-profile-tags]")];
const welcomeAge = document.querySelector("#welcome-age");
const welcomeRelationship = document.querySelector("#welcome-relationship");
const welcomeRelationshipValue = document.querySelector("#welcome-relationship-value");
const welcomeRelationshipNotes = document.querySelector("#welcome-relationship-notes");
const welcomeTemperament = document.querySelector("#welcome-temperament");
const welcomeTemperamentValue = document.querySelector("#welcome-temperament-value");
const welcomeTemperamentNotes = document.querySelector("#welcome-temperament-notes");
const petLiveCanvas = document.querySelector("#pet-live-canvas");
const petLiveAction = document.querySelector("#pet-live-action");
const welcomeDialog = document.querySelector("#welcome-dialog");
const welcomeWizard = document.querySelector("#welcome-wizard");
const welcomePages = [...document.querySelectorAll("[data-welcome-page]")];
const welcomePageCount = document.querySelector("#welcome-page-count");
const welcomeCatCanvas = document.querySelector("#welcome-cat-canvas");
const welcomeCatName = document.querySelector("#welcome-cat-name");
const welcomeCatPrevious = document.querySelector("#welcome-cat-previous");
const welcomeCatNext = document.querySelector("#welcome-cat-next");
const welcomeLoadDataButton = document.querySelector("#welcome-load-data");
const welcomeLoadBackupInput = document.querySelector("#welcome-load-backup-file");
const welcomeError = document.querySelector("#welcome-error");
const welcomeBackButton = document.querySelector("#welcome-back");
const welcomeNextButton = document.querySelector("#welcome-next");
const welcomeSaveButton = document.querySelector("#welcome-save");
const welcomeReviewCanvas = document.querySelector("#welcome-review-canvas");
const welcomeReviewName = document.querySelector("#welcome-review-name");
const welcomeGiftDialog = document.querySelector("#welcome-gift-dialog");
const welcomeGiftClose = document.querySelector("#welcome-gift-close");
const welcomeGiftError = document.querySelector("#welcome-gift-error");
const lofiPlayer = document.querySelector(".lofi-player");
const lofiHideButton = document.querySelector("#lofi-hide-player");
const lofiShowButton = document.querySelector("#lofi-show-player");
const lofiAudio = document.querySelector("#lofi-audio");
const lofiStationName = document.querySelector("#lofi-station-name");
const lofiStationHomepage = document.querySelector("#lofi-station-homepage");
const lofiStatus = document.querySelector("#lofi-status");
const lofiStationToggle = document.querySelector("#lofi-station-toggle");
const lofiStationList = document.querySelector("#lofi-station-list");
const lofiStationStorageError = document.querySelector("#lofi-station-storage-error");
const lofiStationOptions = document.querySelector("#lofi-station-options");
const lofiControls = document.querySelector(".lofi-controls");
const lofiPlayButton = document.querySelector("#lofi-play");
const lofiVolume = document.querySelector("#lofi-volume");
const lofiTransparency = document.querySelector("#lofi-transparency");
const lofiAddStationButton = document.querySelector("#lofi-add-station-open");
const lofiAddStationCancel = document.querySelector("#lofi-add-station-cancel");
const lofiCustomStationForm = document.querySelector("#lofi-custom-station-form");
const lofiCustomStationError = document.querySelector("#lofi-custom-station-error");
const savedArchives = [];
const pets = [];
const bundledCatArchiveNames = [
  "yellow-cat.zip",
  "black-cat.zip",
  "white-cat.zip",
  "grey-cat.zip",
  "orange-cat.zip",
];
const welcomeDraftProfiles = new Map();
const welcomePreviewRequests = new WeakMap();
const failedLofiStreams = new Set();
const touchedLofiStations = new Set();
const lofiPreferencesKey = "pixel-pet-radio-stations-v1";
const welcomeStorageKey = "pixel-pet-welcome-v1";
const persistentAppStorageKeys = [lofiPreferencesKey, welcomeStorageKey];
const defaultLofiStations = [
  {
    stationId: "4e681355-3ebb-4b6c-a79a-d7cc81a0afd5",
    name: "REYFM -#LOFI",
    streamUrl: "https://listen.reyfm.de/lofi_320kbps.mp3",
    homepage: "http://reyfm.de/",
  },
  {
    stationId: "c1484aa5-b758-47a1-b098-69db58d6fb78",
    name: "I Love Music - I Love Chillhop",
    streamUrl: "https://streams.ilovemusic.de/iloveradio17.mp3",
    homepage: "https://www.ilovemusic.de/ilovechillhop/",
  },
  {
    stationId: "02338a64-da59-4db6-a1c1-639fdc74d65b",
    name: "REYFM - #lofi",
    streamUrl: "https://listen.reyfm.de/lofi_128kbps.mp3",
    homepage: "https://www.reyfm.de/",
  },
  {
    stationId: "default-lofi-24-7",
    name: "Lofi 24/7",
    streamUrl: "https://usa9.fastcast4u.com/proxy/jamz?mp=/1",
    homepage: "",
  },
];
const resetDefaultLofiPreferences = {
  version: 1,
  customStations: [],
  removedApiStations: [],
};
let selectedPet = null;
let profilePet = null;
let profileSaveInProgress = false;
let welcomePageIndex = 0;
let welcomeSelectedArchiveId = "";
let focusSelectedPetId = "";
let focusTimerInterval = 0;
let focusSession = null;
let focusSaveInProgress = false;
let gachaState = null;
let gachaBusy = false;
let gachaResultPet = null;
let gachaProfilePetId = null;
let canEditValue = "";
let canEditBalance = 0;
let animationLoopRunning = false;
let lofiStations = [];
let currentLofiStationIndex = -1;
let activeLofiStreamUrl = "";
let lofiPreferences = { customStations: [], removedApiStations: [] };
let lofiPreferencesLoadError = "";
let lofiDragPointerId = null;
let lofiDragStart = null;
let lofiDragMoved = false;
let lofiAutoplayPending = false;
let lofiPlayAttempt = 0;

const actionLabels = {
  hanging: "HANGING",
  walk: "WALKING",
  jump: "JUMPING",
  sleep: "SLEEPING",
};

const imageDatabase = new Promise((resolve, reject) => {
  if (!("indexedDB" in window)) {
    reject(new Error("此瀏覽器不支援圖片永久儲存。"));
    return;
  }

  const request = indexedDB.open("pixel-pet-assets", 1);
  request.onupgradeneeded = () => {
    request.result.createObjectStore("images", { keyPath: "mode" });
  };
  request.onsuccess = () => resolve(request.result);
  request.onerror = () => reject(request.error);
});



function randomBetween(min, max) {
  return min + Math.random() * (max - min);
}

function getStageWalkBounds(pet) {
  const width = desktop.clientWidth;
  const halfWidth = pet.stage.getBoundingClientRect().width / 2;
  return halfWidth * 2 >= width
    ? { left: 0, right: width }
    : { left: halfWidth, right: width - halfWidth };
}

function updateStagePosition(pet) {
  const bounds = getStageWalkBounds(pet);
  pet.movement.x = Math.max(bounds.left, Math.min(bounds.right, pet.movement.x));
  pet.stage.style.left = `${pet.movement.x}px`;
  if (pet.movement.verticalPosition === null) {
    pet.stage.style.top = "";
    pet.stage.style.bottom = "";
  } else {
    pet.stage.style.top = `${pet.movement.verticalPosition}px`;
    pet.stage.style.bottom = "auto";
  }
  pet.canvas.style.transform = pet.movement.direction < 0 ? "scaleX(-1)" : "scaleX(1)";
  if (!pet.hoverCard.hidden) positionPetHoverCard(pet);
}

function positionPetHoverCard(pet) {
  const stage = pet.stage.getBoundingClientRect();
  const desktopBounds = desktop.getBoundingClientRect();
  const card = pet.hoverCard.getBoundingClientRect();
  const leftEdge = Math.max(0, desktopBounds.left) + 4;
  const rightEdge = Math.min(window.innerWidth, desktopBounds.right) - 4;
  const topEdge = Math.max(0, desktopBounds.top) + 4;
  const bottomEdge = Math.min(window.innerHeight, desktopBounds.bottom) - 4;
  const left = Math.max(leftEdge, Math.min(stage.left + (stage.width - card.width) / 2, rightEdge - card.width));
  const timerSpace = pet.focusTimerTag.hidden ? 8 : pet.focusTimerTag.offsetHeight + 14;
  const above = stage.top + pet.labelOffset - card.height - timerSpace;
  const preferredTop = above >= topEdge ? above : stage.bottom + 8;
  const top = Math.max(topEdge, Math.min(preferredTop, bottomEdge - card.height));
  pet.hoverCard.style.left = `${left - stage.left}px`;
  pet.hoverCard.style.top = `${top - stage.top}px`;
}

function getGroundStageTop(pet) {
  const desktopRect = desktop.getBoundingClientRect();
  const stageRect = pet.stage.getBoundingClientRect();
  const petRect = pet.wrap.getBoundingClientRect();
  const floorRect = floor.getBoundingClientRect();
  const petBottomOffset = petRect.bottom - stageRect.top;
  return Math.max(0, floorRect.top - desktopRect.top - petBottomOffset);
}

function detectHorizontalFrameCount(image) {
  if (image.naturalWidth * image.naturalHeight > 20_000_000) return null;

  const probeCanvas = document.createElement("canvas");
  probeCanvas.width = image.naturalWidth;
  probeCanvas.height = image.naturalHeight;
  const probeContext = probeCanvas.getContext("2d", { willReadFrequently: true });
  probeContext.drawImage(image, 0, 0);

  const pixels = probeContext.getImageData(0, 0, probeCanvas.width, probeCanvas.height).data;
  let frameCount = 0;
  let insideFrame = false;

  for (let x = 0; x < probeCanvas.width; x += 1) {
    let occupied = false;
    for (let y = 0; y < probeCanvas.height; y += 1) {
      if (pixels[(y * probeCanvas.width + x) * 4 + 3] > 16) {
        occupied = true;
        break;
      }
    }

    if (occupied && !insideFrame) frameCount += 1;
    insideFrame = occupied;
  }

  return frameCount > 1 ? frameCount : null;
}

function getFrameBounds(image, frameCount) {
  if (!Number.isInteger(frameCount) || frameCount < 1
    || image.naturalWidth * image.naturalHeight > 20_000_000) return null;

  const probeCanvas = document.createElement("canvas");
  probeCanvas.width = image.naturalWidth;
  probeCanvas.height = image.naturalHeight;
  const probeContext = probeCanvas.getContext("2d", { willReadFrequently: true });
  probeContext.drawImage(image, 0, 0);
  const pixels = probeContext.getImageData(0, 0, probeCanvas.width, probeCanvas.height).data;
  const frameWidth = image.naturalWidth / frameCount;
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -1;
  let maxY = -1;

  for (let frame = 0; frame < frameCount; frame += 1) {
    const frameStart = Math.floor(frame * frameWidth);
    const frameEnd = Math.floor((frame + 1) * frameWidth);
    for (let y = 0; y < image.naturalHeight; y += 1) {
      for (let x = frameStart; x < frameEnd; x += 1) {
        if (pixels[(y * probeCanvas.width + x) * 4 + 3] <= 16) continue;
        const localX = x - frameStart;
        minX = Math.min(minX, localX);
        minY = Math.min(minY, y);
        maxX = Math.max(maxX, localX);
        maxY = Math.max(maxY, y);
      }
    }
  }

  if (maxX < minX || maxY < minY) return null;
  const left = Math.max(0, minX - 2);
  const top = Math.max(0, minY - 2);
  const right = Math.min(Math.ceil(frameWidth), maxX + 3);
  const bottom = Math.min(image.naturalHeight, maxY + 3);
  return { x: left, y: top, width: right - left, height: bottom - top };
}

function getSourceFrameCount(pet, mode) {
  return pet.assets[mode].sourceFrames ?? settings[mode].speed;
}

function showError(mode, message = "") {
  if (mode === "archive") uploadError.textContent = message;
}

function setLofiStatus(message) {
  lofiStatus.textContent = message;
}

function updateLofiControls() {
  const isPlaying = Boolean(activeLofiStreamUrl && !lofiAudio.paused);
  lofiPlayButton.textContent = isPlaying ? "Ⅱ" : "▶";
  lofiPlayButton.setAttribute("aria-label", isPlaying ? "Pause radio" : "Play radio");
  lofiPlayer.classList.toggle("is-playing", isPlaying);
  lofiPlayButton.disabled = lofiStations.length === 0;
}

function releaseLofiStream() {
  lofiPlayAttempt += 1;
  activeLofiStreamUrl = "";
  lofiAudio.pause();
  lofiAudio.removeAttribute("src");
  lofiAudio.load();
  updateLofiControls();
}

function getSafeHomepage(value) {
  if (typeof value !== "string" || !value) return "";
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "";
  } catch {
    return "";
  }
}

function setLofiStationListOpen(isOpen) {
  if (isOpen) {
    const playerRect = lofiPlayer.getBoundingClientRect();
    const availableAbove = Math.max(0, playerRect.top - 16);
    const availableBelow = Math.max(0, window.innerHeight - playerRect.bottom - 16);
    const opensAbove = availableAbove > availableBelow;
    const availableSpace = opensAbove ? availableAbove : availableBelow;
    const maxHeight = Math.max(0, Math.min(420, window.innerHeight * 0.65, availableSpace - 8));
    lofiStationList.style.setProperty("--lofi-station-list-max-height", `${maxHeight}px`);
    lofiStationList.classList.toggle("opens-above", opensAbove);
  } else {
    lofiStationList.classList.remove("opens-above");
  }

  lofiStationList.classList.toggle("is-expanded", isOpen);
  lofiStationToggle.setAttribute("aria-expanded", String(isOpen));
  lofiStationList.setAttribute("aria-hidden", String(!isOpen));
  lofiStationList.inert = !isOpen;
}

function normalizeLofiStreamUrl(value) {
  const url = new URL(value);
  if (url.protocol !== "https:") throw new Error("Radio streams must use HTTPS.");
  if (url.pathname.toLowerCase().endsWith(".m3u8")) {
    throw new Error("HLS .m3u8 playlists are not supported.");
  }
  return url.href;
}

function readLofiPreferences() {
  const saved = localStorage.getItem(lofiPreferencesKey);
  if (!saved) return { customStations: [], removedApiStations: [] };

  const parsed = JSON.parse(saved);
  if (
    parsed?.version !== 1
    || !Array.isArray(parsed.customStations)
    || !Array.isArray(parsed.removedApiStations)
  ) {
    throw new Error("Saved radio settings have an unsupported format.");
  }

  const customStations = parsed.customStations.map((station) => {
    if (!station || typeof station.name !== "string" || !station.name.trim()) {
      throw new Error("A saved custom station has an invalid name.");
    }
    return {
      name: station.name.trim(),
      streamUrl: normalizeLofiStreamUrl(station.streamUrl),
      homepage: getSafeHomepage(station.homepage),
      isCustom: true,
    };
  });
  const removedApiStations = parsed.removedApiStations.map((stationId) => {
    if (typeof stationId !== "string" || !stationId) {
      throw new Error("A saved removed station identifier is invalid.");
    }
    return stationId;
  });
  return { customStations, removedApiStations };
}

function saveLofiPreferences(preferences) {
  if (lofiPreferencesLoadError) {
    throw new Error("Cannot update saved stations because existing radio settings could not be read.");
  }

  localStorage.setItem(lofiPreferencesKey, JSON.stringify({
    version: 1,
    customStations: preferences.customStations.map(({ name, streamUrl, homepage }) => ({
      name,
      streamUrl,
      homepage,
    })),
    removedApiStations: preferences.removedApiStations,
  }));
  lofiPreferences = preferences;
}

function renderLofiStationList() {
  lofiStationOptions.replaceChildren();
  lofiStations.forEach((station, index) => {
    const row = document.createElement("div");
    row.className = "lofi-station-row";
    row.setAttribute("role", "listitem");
    row.classList.toggle("is-touch-revealed", touchedLofiStations.has(station.streamUrl));

    const selectButton = document.createElement("button");
    selectButton.className = "lofi-station-option";
    selectButton.type = "button";
    selectButton.setAttribute("aria-pressed", String(index === currentLofiStationIndex));

    selectButton.addEventListener("pointerdown", (event) => {
      if (event.pointerType !== "touch") return;
      touchedLofiStations.add(station.streamUrl);
      row.classList.add("is-touch-revealed");
    });

    const name = document.createElement("span");
    name.className = "lofi-station-option-name";
    name.textContent = station.name || "Untitled station";
    selectButton.append(name);

    if (station.homepage) {
      const homepage = document.createElement("span");
      homepage.className = "lofi-station-option-homepage";
      homepage.textContent = station.homepage;
      selectButton.append(homepage);
    }

    selectButton.addEventListener("click", () => {
      currentLofiStationIndex = index;
      failedLofiStreams.delete(station.streamUrl);
      renderLofiStation();
      setLofiStationListOpen(false);
      playCurrentLofiStation();
    });

    const removeButton = document.createElement("button");
    removeButton.className = "lofi-remove-station";
    removeButton.type = "button";
    removeButton.textContent = "×";
    removeButton.setAttribute("aria-label", `Remove ${station.name || "station"}`);
    removeButton.addEventListener("click", () => removeLofiStation(index));

    row.append(selectButton, removeButton);
    lofiStationOptions.append(row);
  });
  lofiStationStorageError.textContent = lofiPreferencesLoadError;
  lofiStationStorageError.hidden = !lofiPreferencesLoadError;
}

function removeLofiStation(index) {
  const station = lofiStations[index];
  if (!station) return;

  const removesCurrent = index === currentLofiStationIndex;
  const wasPlaying = removesCurrent && Boolean(activeLofiStreamUrl && !lofiAudio.paused);
  const preferences = {
    customStations: lofiPreferences.customStations.filter(
      (savedStation) => savedStation.streamUrl !== station.streamUrl,
    ),
    removedApiStations: station.isCustom
      ? lofiPreferences.removedApiStations
      : [...new Set([...lofiPreferences.removedApiStations, station.stationId || station.streamUrl])],
  };

  try {
    saveLofiPreferences(preferences);
  } catch (error) {
    setLofiStatus(`Could not remove station: ${error.message}`);
    return;
  }

  failedLofiStreams.delete(station.streamUrl);
  touchedLofiStations.delete(station.streamUrl);
  lofiStations.splice(index, 1);
  if (removesCurrent) {
    releaseLofiStream();
    currentLofiStationIndex = lofiStations.length
      ? Math.min(index, lofiStations.length - 1)
      : -1;
  } else if (index < currentLofiStationIndex) {
    currentLofiStationIndex -= 1;
  }

  renderLofiStation();
  if (removesCurrent && wasPlaying && currentLofiStationIndex >= 0) {
    playCurrentLofiStation();
  } else {
    setLofiStatus(lofiStations.length ? `Removed ${station.name || "station"}` : "No stations available");
  }
}

function addLofiStation(event) {
  event.preventDefault();
  lofiCustomStationError.textContent = "";

  const formData = new FormData(lofiCustomStationForm);
  const name = String(formData.get("name") ?? "").trim();
  const streamUrlInput = String(formData.get("streamUrl") ?? "").trim();
  const homepageInput = String(formData.get("homepage") ?? "").trim();
  if (!name) {
    lofiCustomStationError.textContent = "Enter a station name.";
    return;
  }

  let streamUrl;
  try {
    streamUrl = normalizeLofiStreamUrl(streamUrlInput);
  } catch (error) {
    lofiCustomStationError.textContent = error.message;
    return;
  }

  const homepage = getSafeHomepage(homepageInput);
  if (homepageInput && !homepage) {
    lofiCustomStationError.textContent = "Homepage must use HTTP or HTTPS.";
    return;
  }
  if (lofiStations.some((station) => station.streamUrl === streamUrl)) {
    lofiCustomStationError.textContent = "That station is already in the list.";
    return;
  }

  const station = { name, streamUrl, homepage, isCustom: true };
  const preferences = {
    customStations: [...lofiPreferences.customStations, station],
    removedApiStations: lofiPreferences.removedApiStations,
  };
  try {
    saveLofiPreferences(preferences);
  } catch (error) {
    lofiCustomStationError.textContent = `Could not save station: ${error.message}`;
    return;
  }

  lofiStations.push(station);
  currentLofiStationIndex = lofiStations.length - 1;
  renderLofiStation();
  lofiCustomStationForm.reset();
  lofiCustomStationForm.hidden = true;
  setLofiStationListOpen(false);
  playCurrentLofiStation();
}

function openLofiStationForm() {
  lofiCustomStationError.textContent = "";
  lofiCustomStationForm.hidden = false;
  lofiCustomStationForm.querySelector('[name="name"]').focus();
}

function closeLofiStationForm() {
  lofiCustomStationForm.hidden = true;
  lofiCustomStationForm.reset();
  lofiCustomStationError.textContent = "";
}

function renderLofiStation() {
  const station = lofiStations[currentLofiStationIndex];
  if (!station) {
    lofiStationName.textContent = "No compatible stations found";
    lofiStationHomepage.hidden = true;
    lofiStationHomepage.removeAttribute("href");
    lofiStationToggle.setAttribute("aria-label", "Show radio stations");
    renderLofiStationList();
    updateLofiControls();
    return;
  }

  lofiStationName.textContent = station.name || "Untitled station";
  lofiStationToggle.setAttribute("aria-label", `Show radio stations. Current station: ${station.name || "Untitled station"}`);
  lofiStationHomepage.href = station.homepage;
  lofiStationHomepage.hidden = !station.homepage;
  lofiStationHomepage.setAttribute("aria-label", `Visit ${station.name || "station"} homepage`);
  renderLofiStationList();
  updateLofiControls();
}

function getNextLofiStationIndex(fromIndex) {
  for (let offset = 1; offset <= lofiStations.length; offset += 1) {
    const index = (fromIndex + offset + lofiStations.length) % lofiStations.length;
    if (!failedLofiStreams.has(lofiStations[index].streamUrl)) return index;
  }
  return -1;
}

function playCurrentLofiStation(retryOnGesture = false) {
  const station = lofiStations[currentLofiStationIndex];
  if (!station) return;

  lofiAutoplayPending = retryOnGesture;
  failedLofiStreams.delete(station.streamUrl);
  releaseLofiStream();
  const attempt = lofiPlayAttempt;
  activeLofiStreamUrl = station.streamUrl;
  lofiAudio.src = station.streamUrl;
  lofiAudio.volume = Number(lofiVolume.value);
  setLofiStatus(`Connecting to ${station.name || "station"}…`);
  lofiAudio.load();
  updateLofiControls();

  lofiAudio.play().then(() => {
    if (attempt === lofiPlayAttempt && activeLofiStreamUrl === station.streamUrl) {
      lofiAutoplayPending = false;
      setLofiStatus(`Playing ${station.name || "station"}`);
      updateLofiControls();
    }
  }).catch((error) => {
    if (attempt !== lofiPlayAttempt || activeLofiStreamUrl !== station.streamUrl || error.name === "AbortError") return;
    releaseLofiStream();
    lofiAutoplayPending = retryOnGesture && error.name === "NotAllowedError";
    setLofiStatus(error.name === "NotAllowedError"
      ? retryOnGesture ? "Radio will start when you interact with the page." : "Playback was blocked. Press Play to try again."
      : "Could not start playback. Try another station.");
  });
}

function moveToNextLofiStation({ autoplay = false } = {}) {
  if (lofiStations.length === 0) return;

  releaseLofiStream();
  const nextIndex = getNextLofiStationIndex(currentLofiStationIndex);
  if (nextIndex < 0) {
    renderLofiStation();
    setLofiStatus("No working streams left. Choose a station to retry.");
    return;
  }

  currentLofiStationIndex = nextIndex;
  renderLofiStation();
  setLofiStatus("Ready to play");
  if (autoplay) playCurrentLofiStation(lofiAutoplayPending);
}

async function loadLofiStations() {
  try {
    try {
      lofiPreferences = readLofiPreferences();
    } catch (error) {
      lofiPreferences = { customStations: [], removedApiStations: [] };
      lofiPreferencesLoadError = error.message;
    }

    const removedApiStations = new Set(lofiPreferences.removedApiStations);
    const defaultStations = defaultLofiStations
      .filter((station) => !removedApiStations.has(station.stationId)
        && !removedApiStations.has(station.streamUrl))
      .map((station) => ({ ...station, isCustom: false }));
    const defaultStreamUrls = new Set(defaultStations.map((station) => station.streamUrl));
    const customStations = lofiPreferences.customStations.filter(
      (station) => !defaultStreamUrls.has(station.streamUrl),
    );
    lofiStations = [...defaultStations, ...customStations];

    if (lofiStations.length === 0) {
      setLofiStatus("No HTTPS direct streams are currently available.");
      renderLofiStation();
      return;
    }

    currentLofiStationIndex = Math.floor(Math.random() * lofiStations.length);
    renderLofiStation();
    setLofiStatus(`Connecting to a random station (${lofiStations.length} available)…`);
    playCurrentLofiStation(true);
  } catch (error) {
    lofiStationName.textContent = "Radio unavailable";
    lofiStationHomepage.hidden = true;
    setLofiStatus(`Could not load stations: ${error.message}`);
    updateLofiControls();
  }
}

function positionLofiPlayer(centerX, top, element) {
  const halfWidth = element.offsetWidth / 2;
  const minCenterX = halfWidth + 8;
  const maxCenterX = Math.max(minCenterX, window.innerWidth - halfWidth - 8);
  const maxTop = Math.max(8, window.innerHeight - element.offsetHeight - 8);
  const x = Math.max(minCenterX, Math.min(maxCenterX, centerX));
  const y = Math.max(8, Math.min(maxTop, top));
  [lofiPlayer, lofiShowButton].forEach((item) => {
    item.style.setProperty("--lofi-center-x", `${x}px`);
    item.style.setProperty("--lofi-top", `${y}px`);
  });
}

function hideLofiPlayer() {
  if (
    lofiPlayer.hidden
    || lofiPlayer.classList.contains("is-minimizing")
    || lofiPlayer.classList.contains("is-restoring")
  ) {
    return;
  }

  setLofiStationListOpen(false);
  const playerRect = lofiPlayer.getBoundingClientRect();
  positionLofiPlayer(playerRect.left + playerRect.width / 2, playerRect.top, lofiPlayer);
  lofiShowButton.hidden = false;
  lofiShowButton.classList.remove("is-visible");
  lofiPlayer.classList.add("is-minimizing");
  const transitionDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 240;

  if (transitionDuration === 0) {
    lofiPlayer.hidden = true;
    lofiPlayer.classList.remove("is-minimizing");
    lofiShowButton.classList.add("is-visible");
    lofiShowButton.focus();
    return;
  }

  requestAnimationFrame(() => lofiShowButton.classList.add("is-visible"));
  window.setTimeout(() => {
    lofiPlayer.hidden = true;
    lofiPlayer.classList.remove("is-minimizing");
  }, transitionDuration);
  lofiShowButton.focus();
}

function showLofiPlayer() {
  if (!lofiPlayer.hidden) return;

  const buttonRect = lofiShowButton.getBoundingClientRect();
  lofiPlayer.hidden = false;
  lofiPlayer.classList.add("is-restoring");
  positionLofiPlayer(buttonRect.left + buttonRect.width / 2, buttonRect.top, lofiPlayer);
  lofiShowButton.classList.remove("is-visible");
  const transitionDuration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 240;

  if (transitionDuration === 0) {
    lofiPlayer.classList.remove("is-restoring");
    lofiShowButton.hidden = true;
    lofiStationToggle.focus();
    return;
  }

  requestAnimationFrame(() => lofiPlayer.classList.remove("is-restoring"));
  window.setTimeout(() => {
    lofiShowButton.hidden = true;
  }, transitionDuration);
  lofiStationToggle.focus();
}

function startLofiDrag(event) {
  const target = event.target;
  const element = event.currentTarget;
  if (
    event.button !== 0
    || lofiDragPointerId !== null
    || !(target instanceof Element)
    || (element === lofiPlayer
      && target.closest(".lofi-controls, .lofi-station-list, #lofi-station-homepage, #lofi-hide-player"))
  ) {
    return;
  }

  const playerRect = element.getBoundingClientRect();
  lofiDragPointerId = event.pointerId;
  lofiDragStart = {
    x: event.clientX,
    y: event.clientY,
    centerX: playerRect.left + playerRect.width / 2,
    top: playerRect.top,
  };
  lofiDragMoved = false;
  element.setPointerCapture(event.pointerId);
}

function moveLofiDrag(event) {
  if (event.pointerId !== lofiDragPointerId || !lofiDragStart) return;

  const deltaX = event.clientX - lofiDragStart.x;
  const deltaY = event.clientY - lofiDragStart.y;
  if (!lofiDragMoved && Math.hypot(deltaX, deltaY) < 5) return;

  if (!lofiDragMoved) {
    lofiDragMoved = true;
    event.currentTarget.classList.add("is-dragging");
    setLofiStationListOpen(false);
  }

  positionLofiPlayer(lofiDragStart.centerX + deltaX, lofiDragStart.top + deltaY, event.currentTarget);
}

function finishLofiDrag(event) {
  if (event.pointerId !== lofiDragPointerId) return;

  const wasDragged = lofiDragMoved;
  lofiDragPointerId = null;
  lofiDragStart = null;
  event.currentTarget.classList.remove("is-dragging");

  if (wasDragged) {
    window.setTimeout(() => {
      lofiDragMoved = false;
    }, 0);
  }
}

[lofiPlayer, lofiShowButton].forEach((element) => {
  element.addEventListener("pointerdown", startLofiDrag);
  element.addEventListener("pointermove", moveLofiDrag);
  element.addEventListener("pointerup", finishLofiDrag);
  element.addEventListener("pointercancel", (event) => {
    finishLofiDrag(event);
    lofiDragMoved = false;
  });
});

window.addEventListener("resize", () => {
  const centerX = Number.parseFloat(lofiPlayer.style.getPropertyValue("--lofi-center-x"));
  const top = Number.parseFloat(lofiPlayer.style.getPropertyValue("--lofi-top"));
  if (!Number.isFinite(centerX) || !Number.isFinite(top)) return;
  const element = lofiPlayer.hidden ? lofiShowButton : lofiPlayer;
  if (!element.hidden) positionLofiPlayer(centerX, top, element);
});

lofiPlayer.addEventListener("click", (event) => {
  if (lofiDragMoved) {
    event.preventDefault();
    event.stopPropagation();
    lofiDragMoved = false;
    return;
  }

  const path = event.composedPath();
  if ([lofiStationList, lofiStationHomepage, lofiControls, lofiHideButton].some((element) => path.includes(element))) return;
  setLofiStationListOpen(!lofiStationList.classList.contains("is-expanded"));
});

lofiHideButton.addEventListener("click", hideLofiPlayer);
lofiShowButton.addEventListener("click", (event) => {
  if (lofiDragMoved) {
    event.preventDefault();
    lofiDragMoved = false;
    return;
  }
  showLofiPlayer();
});

document.addEventListener("pointerdown", (event) => {
  if (lofiStationList.classList.contains("is-expanded") && !lofiPlayer.contains(event.target)) {
    setLofiStationListOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && lofiStationList.classList.contains("is-expanded")) {
    if (!lofiCustomStationForm.hidden) {
      closeLofiStationForm();
      lofiAddStationButton.focus();
    } else {
      setLofiStationListOpen(false);
      lofiStationToggle.focus();
    }
  }
});

lofiAddStationButton.addEventListener("click", openLofiStationForm);
lofiAddStationCancel.addEventListener("click", closeLofiStationForm);
lofiCustomStationForm.addEventListener("submit", addLofiStation);

function retryLofiAutoplay(event) {
  if (!event.isTrusted || !lofiAutoplayPending || lofiPlayer.contains(event.target) || lofiShowButton.contains(event.target)) return;
  if (event.type === "keydown" && ["Tab", "Escape", "Shift", "Control", "Alt", "Meta"].includes(event.key)) return;
  lofiAutoplayPending = false;
  if (activeLofiStreamUrl && !lofiAudio.paused) return;
  playCurrentLofiStation();
}

document.addEventListener("pointerdown", retryLofiAutoplay, true);
document.addEventListener("keydown", retryLofiAutoplay, true);

lofiPlayButton.addEventListener("click", () => {
  lofiAutoplayPending = false;
  if (activeLofiStreamUrl && !lofiAudio.paused) {
    releaseLofiStream();
    setLofiStatus("Playback paused");
  } else {
    playCurrentLofiStation();
  }
});

lofiVolume.addEventListener("input", () => {
  lofiAudio.volume = Number(lofiVolume.value);
});

function updateLofiTransparency() {
  const opacity = (1 - Number(lofiTransparency.value)).toFixed(2);
  lofiPlayer.style.setProperty("--lofi-glass-opacity", String(opacity));
  lofiShowButton.style.setProperty("--lofi-glass-opacity", String(opacity));
}

lofiTransparency.addEventListener("input", updateLofiTransparency);
updateLofiTransparency();

lofiAudio.addEventListener("play", updateLofiControls);
lofiAudio.addEventListener("pause", updateLofiControls);
lofiAudio.addEventListener("error", () => {
  const failedStreamUrl = activeLofiStreamUrl;
  if (!failedStreamUrl || lofiAudio.error?.code === 1) return;

  failedLofiStreams.add(failedStreamUrl);
  releaseLofiStream();
  setLofiStatus("Stream unavailable. Skipping to the next station…");
  moveToNextLofiStation({ autoplay: true });
});

const archiveStoreKey = "__animation_archives__";
const gachaStoreKey = "__hobby_gacha__";
const bookStoreKey = "__room_books__";
const frameStoreKey = "__room_frames__";
const externalLinkStoreKey = "__external_link__";

function validateGachaState(record) {
  if (!record) return { mode: gachaStoreKey, cans: 0, cats: [] };
  if (record.mode !== gachaStoreKey || !Number.isSafeInteger(record.cans) || record.cans < 0
    || (record.welcomeGiftClaimed !== undefined && typeof record.welcomeGiftClaimed !== "boolean")
    || (record.welcomeGiftPending !== undefined && typeof record.welcomeGiftPending !== "boolean")
    || (record.welcomeGiftPending && !record.welcomeGiftClaimed)
    || !Array.isArray(record.cats)
    || record.cats.some((cat) => !cat || typeof cat.id !== "string" || typeof cat.name !== "string"
      || !cat.animations || typeof cat.animations !== "object")) {
    throw new Error("Saved gacha data has an invalid format.");
  }
  return record;
}

function readGachaState() {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readonly");
    const request = transaction.objectStore("images").get(gachaStoreKey);
    request.onsuccess = () => {
      try {
        resolve(validateGachaState(request.result));
      } catch (error) {
        reject(error);
      }
    };
    request.onerror = () => reject(request.error);
    transaction.onerror = () => reject(transaction.error);
  }));
}

function updateGachaState(update) {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    const store = transaction.objectStore("images");
    const request = store.get(gachaStoreKey);
    let updated;
    let failure;
    request.onsuccess = () => {
      try {
        updated = update(validateGachaState(request.result));
        store.put(updated);
      } catch (error) {
        failure = error;
        transaction.abort();
      }
    };
    request.onerror = () => { failure = request.error; transaction.abort(); };
    transaction.oncomplete = () => resolve(updated);
    transaction.onerror = () => reject(failure ?? transaction.error);
    transaction.onabort = () => reject(failure ?? transaction.error ?? new Error("Gacha update was cancelled."));
  }));
}

async function awardWelcomeGift() {
  gachaState = await updateGachaState((state) => {
    if (state.welcomeGiftClaimed) return state;
    const cans = state.cans + 5;
    if (!Number.isSafeInteger(cans)) throw new Error("The can balance is too large to add the gift.");
    return { ...state, cans, welcomeGiftClaimed: true, welcomeGiftPending: true };
  });
  renderCanCount();
}

function showWelcomeGift() {
  if (!gachaState?.welcomeGiftPending || welcomeGiftDialog.open) return;
  welcomeGiftError.textContent = "";
  welcomeGiftDialog.showModal();
  welcomeGiftClose.focus();
}

welcomeGiftClose.addEventListener("click", async () => {
  welcomeGiftClose.disabled = true;
  welcomeGiftError.textContent = "";
  try {
    gachaState = await updateGachaState((state) => ({ ...state, welcomeGiftPending: false }));
    renderCanCount();
    welcomeGiftDialog.close();
  } catch (error) {
    welcomeGiftError.textContent = `Could not save gift confirmation: ${error.message}`;
  } finally {
    welcomeGiftClose.disabled = false;
  }
});
welcomeGiftDialog.addEventListener("cancel", (event) => event.preventDefault());

function getAllStoredRecords() {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readonly");
    const request = transaction.objectStore("images").getAll();
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
    transaction.onerror = () => reject(transaction.error);
  }));
}

function replaceStoredRecords(records) {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    const store = transaction.objectStore("images");
    let failure;
    try {
      store.clear();
      records.forEach((record) => store.put(record));
    } catch (error) {
      failure = error;
      transaction.abort();
    }
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(failure ?? transaction.error ?? new Error("Browser data update was cancelled."));
  }));
}

function getPersistentAppStorage() {
  return Object.fromEntries(persistentAppStorageKeys
    .map((key) => [key, localStorage.getItem(key)])
    .filter(([, value]) => value !== null));
}

function setPersistentAppStorage(values) {
  persistentAppStorageKeys.forEach((key) => localStorage.removeItem(key));
  Object.entries(values).forEach(([key, value]) => localStorage.setItem(key, value));
}

function resetSavedCatProfiles(records) {
  return records.filter((record) => record.mode !== gachaStoreKey && record.mode !== bookStoreKey && record.mode !== frameStoreKey && record.mode !== externalLinkStoreKey).map((record) => {
    if (record.mode !== archiveStoreKey) return record;
    if (!Array.isArray(record.archives)) {
      throw new Error("Saved cat ZIP data has an invalid format.");
    }

    return {
      ...record,
      archives: record.archives.map((archive) => {
        if (!archive || typeof archive.name !== "string") {
          throw new Error("A saved cat archive has an invalid format.");
        }
        return {
          ...archive,
          profile: getPetProfile({}, archive.name.replace(/\.zip$/i, "")),
        };
      }),
    };
  });
}

async function resetPersistentAppData() {
  const previousRecords = await getAllStoredRecords();
  const resetRecords = resetSavedCatProfiles(previousRecords);
  const previousStorage = getPersistentAppStorage();
  try {
    setPersistentAppStorage({
      [lofiPreferencesKey]: JSON.stringify(resetDefaultLofiPreferences),
    });
    await replaceStoredRecords(resetRecords);
  } catch (error) {
    try {
      await replaceStoredRecords(previousRecords);
      setPersistentAppStorage(previousStorage);
    } catch (restoreError) {
      throw new Error(`${error.message} Browser data rollback also failed: ${restoreError.message}`);
    }
    throw error;
  }
}

async function restorePersistentAppData(records, storage) {
  const previousRecords = await getAllStoredRecords();
  const previousStorage = getPersistentAppStorage();
  try {
    await replaceStoredRecords(records);
    setPersistentAppStorage(storage);
  } catch (error) {
    try {
      await replaceStoredRecords(previousRecords);
      setPersistentAppStorage(previousStorage);
    } catch (restoreError) {
      throw new Error(`${error.message} Browser data rollback also failed: ${restoreError.message}`);
    }
    throw error;
  }
}

function getArchiveRecord() {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readonly");
    const request = transaction.objectStore("images").get(archiveStoreKey);
    request.onsuccess = () => resolve(request.result ?? null);
    request.onerror = () => reject(request.error);
    transaction.onerror = () => reject(transaction.error);
  }));
}

function getSavedArchives() {
  return getArchiveRecord().then((record) => {
    if (!record) return [];
    if (!Array.isArray(record.archives)) {
      throw new Error("Saved cat ZIP data has an invalid format.");
    }
    return record.archives;
  });
}

function saveArchives(archives) {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    const store = transaction.objectStore("images");
    const request = store.get(archiveStoreKey);
    let failure;
    request.onsuccess = () => {
      const record = request.result;
      if (record && !Array.isArray(record.archives)) {
        failure = new Error("Saved cat ZIP data has an invalid format.");
        transaction.abort();
        return;
      }

      store.put({
        ...record,
        mode: archiveStoreKey,
        catalogInitialized: true,
        archives: [...(record?.archives ?? []), ...archives],
      });
    };
    request.onerror = () => {
      failure = request.error;
      transaction.abort();
    };
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(failure ?? transaction.error ?? new Error("ZIP save was cancelled."));
  }));
}

function saveArchive(archive) {
  return saveArchives([archive]);
}

async function loadInitialArchives() {
  const record = await getArchiveRecord();
  if (record && !Array.isArray(record.archives)) {
    throw new Error("Saved cat ZIP data has an invalid format.");
  }

  const existing = record?.archives ?? [];
  const createdAt = Date.now();
  const missing = bundledCatArchiveNames.filter((name) => !existing.some((archive) => archive.bundledName === name));
  const bundled = await Promise.all(missing.map(async (name) => {
    const response = await fetch(new URL(`images/${name}`, document.baseURI));
    if (!response.ok) throw new Error(`Could not load the bundled cat ${name} (HTTP ${response.status}).`);

    const file = new File([await response.blob()], name, { type: "application/zip" });
    const bytes = new Uint8Array(await file.arrayBuffer());
    let existingId;
    for (const archive of existing) {
      if (archive.name !== name || archive.bundledName || !(archive.blob instanceof Blob)
        || archive.blob.size !== file.size) continue;
      const savedBytes = new Uint8Array(await archive.blob.arrayBuffer());
      if (bytes.every((byte, index) => byte === savedBytes[index])) {
        existingId = archive.id;
        break;
      }
    }

    const animations = await extractAnimationBundle(file);
    return { name, existingId, archive: {
      id: crypto.randomUUID(), name, blob: file, animations, bundledName: name,
      profile: getPetProfile({}, name.replace(/\.zip$/i, "")),
      createdAt: createdAt + bundledCatArchiveNames.indexOf(name),
    } };
  }));
  if (!bundled.length) return existing;

  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    const store = transaction.objectStore("images");
    const request = store.get(archiveStoreKey);
    let failure;
    let archives;
    request.onsuccess = () => {
      const current = request.result;
      if (current && !Array.isArray(current.archives)) {
        failure = new Error("Saved cat ZIP data has an invalid format.");
        transaction.abort();
        return;
      }
      archives = [...(current?.archives ?? [])];
      bundled.forEach(({ name, existingId, archive }) => {
        if (archives.some((saved) => saved.bundledName === name)) return;
        const match = archives.find((saved) => saved.id === existingId);
        if (match) match.bundledName = name;
        else if (archive) archives.push(archive);
      });
      store.put({ ...current, mode: archiveStoreKey, catalogInitialized: true, archives });
    };
    request.onerror = () => { failure = request.error; transaction.abort(); };
    transaction.oncomplete = () => resolve(archives);
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(failure ?? transaction.error ?? new Error("Bundled cats could not be saved."));
  }));
}

function savePetProfile(id, profile) {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    const store = transaction.objectStore("images");
    const request = store.get(archiveStoreKey);
    let failure;
    request.onsuccess = () => {
      const record = request.result;
      const archives = Array.isArray(record?.archives) ? record.archives : [];
      const archive = archives.find((savedArchive) => savedArchive.id === id);
      if (!archive) {
        const gachaRequest = store.get(gachaStoreKey);
        gachaRequest.onsuccess = () => {
          try {
            const state = validateGachaState(gachaRequest.result);
            const cat = state.cats.find((savedCat) => savedCat.id === id);
            if (!cat) throw new Error("The saved cat no longer exists.");
            cat.profile = profile;
            store.put(state);
          } catch (error) {
            failure = error;
            transaction.abort();
          }
        };
        gachaRequest.onerror = () => { failure = gachaRequest.error; transaction.abort(); };
        return;
      }

      archive.profile = profile;
      store.put(record);
    };
    request.onerror = () => reject(request.error);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(failure ?? transaction.error ?? new Error("Profile save was cancelled."));
  }));
}

function deleteArchive(id) {
  return imageDatabase.then((database) => new Promise((resolve, reject) => {
    const transaction = database.transaction("images", "readwrite");
    const store = transaction.objectStore("images");
    const request = store.get(archiveStoreKey);
    let failure;
    request.onsuccess = () => {
      const record = request.result;
      const archives = record?.archives ?? [];
      if (archives.find((archive) => archive.id === id)?.bundledName) {
        failure = new Error("Built-in cat ZIPs cannot be removed.");
        transaction.abort();
        return;
      }
      store.put({
        ...record,
        mode: archiveStoreKey,
        catalogInitialized: true,
        archives: archives.filter((archive) => archive.id !== id),
      });
    };
    request.onerror = () => reject(request.error);
    transaction.oncomplete = resolve;
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(failure ?? transaction.error ?? new Error("ZIP removal was cancelled."));
  }));
}

function renderSavedArchives() {
  if (!archiveList) return;
  archiveList.replaceChildren();
  if (savedArchives.length === 0) {
    const emptyMessage = document.createElement("p");
    emptyMessage.className = "empty-image-list";
    emptyMessage.textContent = "尚未儲存 ZIP 檔案";
    emptyMessage.setAttribute("role", "listitem");
    archiveList.append(emptyMessage);
    return;
  }

  savedArchives.forEach((archive) => {
    const row = document.createElement("div");
    row.className = "saved-image";
    row.setAttribute("role", "listitem");

    const fileName = document.createElement("p");
    fileName.className = "file-name";
    fileName.textContent = archive.name;

    row.append(fileName);
    if (archive.bundledName) {
      const badge = document.createElement("span");
      badge.className = "bundled-cat-label";
      badge.textContent = "BUILT-IN";
      row.append(badge);
    } else {
      const removeButton = document.createElement("button");
      removeButton.className = "remove-image-button";
      removeButton.type = "button";
      removeButton.textContent = "×";
      removeButton.setAttribute("aria-label", `移除 ZIP 檔案 ${archive.name}`);
      removeButton.addEventListener("click", () => removeArchive(archive.id));
      row.append(removeButton);
    }
    archiveList.append(row);
  });
}

function getWelcomeState() {
  const saved = localStorage.getItem(welcomeStorageKey);
  if (!saved) return null;

  const state = JSON.parse(saved);
  if (state?.version !== 1 || state.completed !== true
    || (state.archiveId !== null && typeof state.archiveId !== "string")) {
    throw new Error("Saved welcome setup has an unsupported format.");
  }
  return state;
}

function getSelectedWelcomeArchive() {
  return savedArchives.find((archive) => archive.id === welcomeSelectedArchiveId) ?? null;
}

function getArchiveDefaultName(archive) {
  return archive.profile?.name || archive.name.replace(/\.zip$/i, "");
}

function readWelcomeProfile() {
  const archive = getSelectedWelcomeArchive();
  const fallbackName = archive ? getArchiveDefaultName(archive) : "";
  const values = Object.fromEntries(new FormData(welcomeWizard));
  const savedProfile = archive && (welcomeDraftProfiles.get(archive.id) ?? archive.profile);
  values.name = welcomeWizard.elements.name.value;
  values.age = welcomeWizard.elements.age.value;
  values.temperamentBalance = Number(welcomeTemperament.value);
  values.relationshipPercent = Number(welcomeRelationship.value);
  values.tags = { ...getPetProfile(savedProfile ?? {}).tags, ...welcomeTagEditor.values() };
  profileTagFields.forEach((field) => { values[field] = values.tags[field].join(", "); });
  const profile = getPetProfile(values, fallbackName);
  profile.age = values.age;
  profile.name = profile.name.trim() || fallbackName;
  return profile;
}

function setWelcomeProfileFields(profile) {
  welcomeWizard.querySelectorAll("[name]").forEach((field) => {
    if (field instanceof HTMLInputElement || field instanceof HTMLTextAreaElement) {
      field.value = profile[field.name] ?? "";
    }
  });
  renderSpentTimeControl(welcomeAge);
  welcomeTagEditor.render(profile);
  updateRelationshipValue(welcomeRelationship, welcomeRelationshipValue);
  updateTemperamentValue(welcomeTemperament, welcomeTemperamentValue);
  welcomeRelationshipNotes.textContent = profile.tags.relationship.length
    ? `Previous notes: ${profile.tags.relationship.join(", ")}`
    : "";
  welcomeRelationshipNotes.hidden = !profile.tags.relationship.length;
  welcomeTemperamentNotes.textContent = profile.tags.temperament.length
    ? `Previous notes: ${profile.tags.temperament.join(", ")}`
    : "";
  welcomeTemperamentNotes.hidden = !profile.tags.temperament.length;
}

function clearWelcomePreview(canvas) {
  const context = canvas.getContext("2d");
  context.clearRect(0, 0, canvas.width, canvas.height);
}

async function drawWelcomePreview(canvas, archive) {
  const requestId = (welcomePreviewRequests.get(canvas) ?? 0) + 1;
  welcomePreviewRequests.set(canvas, requestId);
  clearWelcomePreview(canvas);
  if (!archive) return;

  const walkBlob = archive.animations?.walk?.blob;
  if (!(walkBlob instanceof Blob)) {
    welcomeError.textContent = `The walk image for ${archive.name} is missing.`;
    return;
  }

  let decoded;
  try {
    decoded = await decodeImage(walkBlob);
    if (welcomePreviewRequests.get(canvas) !== requestId) return;

    const image = decoded.image;
    const frameCount = detectHorizontalFrameCount(image) ?? settings.walk.speed;
    const frameWidth = image.naturalWidth / frameCount;
    const bounds = getFrameBounds(image, frameCount);
    const sourceX = bounds?.x ?? 0;
    const sourceY = bounds?.y ?? 0;
    const sourceWidth = Math.min(bounds?.width ?? frameWidth, frameWidth);
    const sourceHeight = bounds?.height ?? image.naturalHeight;
    const scale = Math.min((canvas.width - 24) / sourceWidth, (canvas.height - 24) / sourceHeight);
    const drawWidth = sourceWidth * scale;
    const drawHeight = sourceHeight * scale;
    const context = canvas.getContext("2d");
    context.imageSmoothingEnabled = false;
    context.drawImage(
      image,
      sourceX,
      sourceY,
      sourceWidth,
      sourceHeight,
      (canvas.width - drawWidth) / 2,
      (canvas.height - drawHeight) / 2,
      drawWidth,
      drawHeight,
    );
  } catch (error) {
    if (welcomePreviewRequests.get(canvas) === requestId) {
      welcomeError.textContent = `Could not preview ${archive.name}: ${error.message}`;
    }
  } finally {
    if (decoded?.objectUrl) URL.revokeObjectURL(decoded.objectUrl);
  }
}

function renderWelcomeCatSelection(direction = 0) {
  const archive = getSelectedWelcomeArchive();
  const archiveIndex = savedArchives.findIndex((savedArchive) => savedArchive.id === welcomeSelectedArchiveId);
  welcomeCatPrevious.disabled = savedArchives.length < 2;
  welcomeCatNext.disabled = savedArchives.length < 2;

  if (!archive) {
    welcomeCatName.textContent = "No cats saved yet";
    clearWelcomePreview(welcomeCatCanvas);
    welcomeNextButton.disabled = true;
    return;
  }

  const profile = welcomeDraftProfiles.get(archive.id) ?? archive.profile;
  welcomeCatName.textContent = `${profile?.name || getArchiveDefaultName(archive)} · ${archiveIndex + 1} / ${savedArchives.length}`;
  welcomeNextButton.disabled = false;
  const preview = drawWelcomePreview(welcomeCatCanvas, archive);
  const requestId = welcomePreviewRequests.get(welcomeCatCanvas);
  void preview.then(() => {
    if (!direction || getSelectedWelcomeArchive()?.id !== archive.id
      || welcomePreviewRequests.get(welcomeCatCanvas) !== requestId
      || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    welcomeCatCanvas.getAnimations().forEach((animation) => animation.cancel());
    welcomeCatCanvas.animate([
      { transform: `translateX(${direction * 32}px)`, opacity: 0 },
      { transform: "translateX(0)", opacity: 1 },
    ], { duration: 240, easing: "steps(4, end)" });
  });
}

function selectWelcomeArchive(archive, direction = 0) {
  const previousArchive = getSelectedWelcomeArchive();
  if (previousArchive) welcomeDraftProfiles.set(previousArchive.id, readWelcomeProfile());

  welcomeSelectedArchiveId = archive.id;
  const draft = welcomeDraftProfiles.get(archive.id) ?? getPetProfile(archive.profile, getArchiveDefaultName(archive));
  setWelcomeProfileFields(draft);
  welcomeError.textContent = "";
  renderWelcomeCatSelection(direction);
}

function changeWelcomeArchive(direction) {
  if (savedArchives.length < 2) return;
  const currentIndex = savedArchives.findIndex((archive) => archive.id === welcomeSelectedArchiveId);
  const nextIndex = (currentIndex + direction + savedArchives.length) % savedArchives.length;
  selectWelcomeArchive(savedArchives[nextIndex], direction);
}

function updateWelcomeReview() {
  const archive = getSelectedWelcomeArchive();
  if (!archive) {
    welcomeReviewName.textContent = "No cat selected";
    clearWelcomePreview(welcomeReviewCanvas);
    return;
  }

  const profile = readWelcomeProfile();
  welcomeReviewName.textContent = profile.name;
  const reviewFields = {
    age: "#welcome-review-age",
    characteristics: "#welcome-review-characteristics",
    favourites: "#welcome-review-favourites",
  };
  Object.entries(reviewFields).forEach(([key, selector]) => {
    document.querySelector(selector).textContent = profile[key] || "—";
  });
  document.querySelector("#welcome-review-relationship").textContent = `${profile.relationshipPercent}%`;
  document.querySelector("#welcome-review-temperament").textContent =
    `${100 - profile.temperamentBalance}% E · ${profile.temperamentBalance}% I`;
  void drawWelcomePreview(welcomeReviewCanvas, archive);
}

function showWelcomePage(pageIndex) {
  if (pageIndex !== welcomePageIndex && !welcomeTagEditor.finish()) {
    welcomeTagEditor.focus();
    return;
  }
  if (welcomePageIndex === 2 && pageIndex > welcomePageIndex
    && parseSpentTime(welcomeWizard.elements.age.value) === null) {
    welcomeError.textContent = "Enter spent time as days, hours, minutes and seconds, for example: 1 days, 2h, 3m, 4s.";
    welcomeAge.querySelector("button:not(:disabled)")?.focus();
    return;
  }
  if (welcomePageIndex === 2 && pageIndex > welcomePageIndex) welcomeError.textContent = "";
  welcomePageIndex = Math.max(0, Math.min(pageIndex, welcomePages.length - 1));
  welcomePages.forEach((page, index) => {
    page.hidden = index !== welcomePageIndex;
  });
  welcomePageCount.textContent = `PAGE ${welcomePageIndex + 1} / ${welcomePages.length}`;
  welcomeBackButton.hidden = welcomePageIndex === 0;
  welcomeNextButton.hidden = welcomePageIndex === welcomePages.length - 1;
  welcomeSaveButton.hidden = welcomePageIndex !== welcomePages.length - 1;
  welcomeNextButton.disabled = welcomePageIndex === 0 && !getSelectedWelcomeArchive();

  if (welcomePageIndex === 0) {
    renderWelcomeCatSelection();
  } else if (welcomePageIndex === welcomePages.length - 1) {
    updateWelcomeReview();
  } else {
    welcomePages[welcomePageIndex].querySelector('input:not([type="hidden"]):not(:disabled), textarea:not(:disabled), button:not(:disabled)')?.focus();
  }
}

function openWelcomeWizard(message = "") {
  welcomeError.textContent = message;
  welcomeDraftProfiles.clear();
  const archive = savedArchives[0] ?? null;
  welcomeSelectedArchiveId = archive?.id ?? "";
  if (archive) {
    setWelcomeProfileFields(getPetProfile(archive.profile, getArchiveDefaultName(archive)));
  } else {
    setWelcomeProfileFields(getPetProfile());
  }
  showWelcomePage(0);
  if (!welcomeDialog.open) welcomeDialog.showModal();
}

function refreshWelcomeArchiveList(archive) {
  if (!getSelectedWelcomeArchive()) {
    const firstAvailable = archive && savedArchives.some((savedArchive) => savedArchive.id === archive.id)
      ? archive
      : savedArchives[0];
    welcomeSelectedArchiveId = firstAvailable?.id ?? "";
    setWelcomeProfileFields(firstAvailable
      ? getPetProfile(firstAvailable.profile, getArchiveDefaultName(firstAvailable))
      : getPetProfile());
  }
  if (welcomePageIndex === 0) renderWelcomeCatSelection();
  welcomeNextButton.disabled = welcomePageIndex === 0 && !getSelectedWelcomeArchive();
}

async function saveWelcomeAndStart() {
  if (!welcomeTagEditor.finish()) {
    welcomeTagEditor.focus();
    return;
  }
  const archive = getSelectedWelcomeArchive();
  if (!archive) {
    welcomeError.textContent = "Choose or add a cat before starting your Hobby Room.";
    return;
  }

  const profile = readWelcomeProfile();
  const ageSeconds = parseSpentTime(profile.age);
  if (ageSeconds === null) {
    welcomeError.textContent = "Enter spent time as days, hours, minutes and seconds, for example: 1 days, 2h, 3m, 4s.";
    showWelcomePage(2);
    welcomeError.textContent = "Enter spent time as days, hours, minutes and seconds, for example: 1 days, 2h, 3m, 4s.";
    return;
  }
  profile.age = formatSpentTime(ageSeconds);
  welcomeSaveButton.disabled = true;
  welcomeSaveButton.textContent = "SAVING…";
  welcomeError.textContent = "";
  try {
    await savePetProfile(archive.id, profile);
    archive.profile = profile;
    await awardWelcomeGift();
    localStorage.setItem(welcomeStorageKey, JSON.stringify({
      version: 1,
      completed: true,
      archiveId: archive.id,
    }));

    const pet = await activateArchive(archive, true);
    if (!pet) {
      localStorage.removeItem(welcomeStorageKey);
      throw new Error("The selected cat could not be started.");
    }

    welcomeDialog.close();
    startPetAnimationLoop();
    showWelcomeGift();
  } catch (error) {
    welcomeError.textContent = `Could not save and start your kitty: ${error.message}`;
  } finally {
    welcomeSaveButton.disabled = false;
    welcomeSaveButton.textContent = "Save & Start";
  }
}

function initializeWelcomeWizard() {
  welcomeWizard.addEventListener("submit", (event) => {
    event.preventDefault();
    welcomeNextButton.focus();
  });
  welcomeCatPrevious.addEventListener("click", () => changeWelcomeArchive(-1));
  welcomeCatNext.addEventListener("click", () => changeWelcomeArchive(1));
  welcomeLoadDataButton.addEventListener("click", () => {
    welcomeError.textContent = "";
    welcomeLoadBackupInput.value = "";
    welcomeLoadBackupInput.click();
  });
  welcomeBackButton.addEventListener("click", () => showWelcomePage(welcomePageIndex - 1));
  welcomeNextButton.addEventListener("click", () => showWelcomePage(welcomePageIndex + 1));
  welcomeSaveButton.addEventListener("click", () => {
    void saveWelcomeAndStart();
  });
  welcomeDialog.addEventListener("cancel", (event) => event.preventDefault());
}

const backupFormat = "pixel-pet-studio-backup";
const backupBlobMarker = "__pixelPetBackupBlob";
const backupCrcTable = (() => {
  const table = new Uint32Array(256);
  for (let index = 0; index < table.length; index += 1) {
    let value = index;
    for (let bit = 0; bit < 8; bit += 1) {
      value = (value & 1) ? 0xedb88320 ^ (value >>> 1) : value >>> 1;
    }
    table[index] = value >>> 0;
  }
  return table;
})();

function updateBackupCrc(checksum, bytes) {
  let value = checksum;
  for (const byte of bytes) value = backupCrcTable[(value ^ byte) & 0xff] ^ (value >>> 8);
  return value >>> 0;
}

function finishBackupCrc(checksum) {
  return (checksum ^ 0xffffffff) >>> 0;
}

function getBackupCrc(bytes) {
  return finishBackupCrc(updateBackupCrc(0xffffffff, bytes));
}

async function getBlobBackupCrc(blob) {
  if (typeof blob.stream !== "function") {
    return getBackupCrc(new Uint8Array(await blob.arrayBuffer()));
  }
  let checksum = 0xffffffff;
  const reader = blob.stream().getReader();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      checksum = updateBackupCrc(checksum, value);
    }
  } finally {
    reader.releaseLock();
  }
  return finishBackupCrc(checksum);
}

function serializeBackupValue(value, blobEntries, ancestors = new WeakSet()) {
  if (value instanceof Blob) {
    const path = `blobs/${String(blobEntries.length).padStart(6, "0")}.bin`;
    const isFile = typeof File !== "undefined" && value instanceof File;
    blobEntries.push({ name: path, blob: value });
    return {
      [backupBlobMarker]: path,
      type: value.type,
      kind: isFile ? "file" : "blob",
      ...(isFile ? { fileName: value.name } : {}),
    };
  }
  if (value === null || typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
    return value;
  }
  if (Array.isArray(value)) {
    if (ancestors.has(value)) throw new Error("Saved browser data contains a circular value.");
    ancestors.add(value);
    const result = value.map((item) => serializeBackupValue(item, blobEntries, ancestors));
    ancestors.delete(value);
    return result;
  }
  if (typeof value !== "object" || ancestors.has(value)) {
    throw new Error("Saved browser data contains an unsupported value.");
  }
  const prototype = Object.getPrototypeOf(value);
  if (prototype !== Object.prototype && prototype !== null) {
    throw new Error("Saved browser data contains an unsupported object.");
  }
  ancestors.add(value);
  const result = Object.fromEntries(Object.entries(value)
    .map(([key, item]) => [key, serializeBackupValue(item, blobEntries, ancestors)]));
  ancestors.delete(value);
  return result;
}

function createStoredBackupZip(entries) {
  if (entries.length > 0xffff) throw new Error("There are too many files to export in one ZIP.");
  const localParts = [];
  const centralParts = [];
  let localOffset = 0;
  let centralSize = 0;

  entries.forEach((entry) => {
    const nameBytes = new TextEncoder().encode(entry.name);
    const size = entry.blob.size;
    if (nameBytes.length > 0xffff || size > 0xffffffff || localOffset > 0xffffffff) {
      throw new Error("The backup is too large for the ZIP format supported by this browser.");
    }

    const localHeader = new Uint8Array(30);
    const localView = new DataView(localHeader.buffer);
    localView.setUint32(0, 0x04034b50, true);
    localView.setUint16(4, 20, true);
    localView.setUint16(6, 0x0800, true);
    localView.setUint16(8, 0, true);
    localView.setUint16(10, 0, true);
    localView.setUint16(12, 0x0021, true);
    localView.setUint32(14, entry.crc, true);
    localView.setUint32(18, size, true);
    localView.setUint32(22, size, true);
    localView.setUint16(26, nameBytes.length, true);
    localView.setUint16(28, 0, true);
    localParts.push(localHeader, nameBytes, entry.blob);

    const centralHeader = new Uint8Array(46);
    const centralView = new DataView(centralHeader.buffer);
    centralView.setUint32(0, 0x02014b50, true);
    centralView.setUint16(4, 0x0314, true);
    centralView.setUint16(6, 20, true);
    centralView.setUint16(8, 0x0800, true);
    centralView.setUint16(10, 0, true);
    centralView.setUint16(12, 0, true);
    centralView.setUint16(14, 0x0021, true);
    centralView.setUint32(16, entry.crc, true);
    centralView.setUint32(20, size, true);
    centralView.setUint32(24, size, true);
    centralView.setUint16(28, nameBytes.length, true);
    centralView.setUint16(30, 0, true);
    centralView.setUint16(32, 0, true);
    centralView.setUint16(34, 0, true);
    centralView.setUint16(36, 0, true);
    centralView.setUint32(38, 0, true);
    centralView.setUint32(42, localOffset, true);
    centralParts.push(centralHeader, nameBytes);

    localOffset += localHeader.length + nameBytes.length + size;
    centralSize += centralHeader.length + nameBytes.length;
  });

  if (localOffset > 0xffffffff || centralSize > 0xffffffff || localOffset + centralSize > 0xffffffff) {
    throw new Error("The backup is too large for the ZIP format supported by this browser.");
  }
  const endRecord = new Uint8Array(22);
  const endView = new DataView(endRecord.buffer);
  endView.setUint32(0, 0x06054b50, true);
  endView.setUint16(4, 0, true);
  endView.setUint16(6, 0, true);
  endView.setUint16(8, entries.length, true);
  endView.setUint16(10, entries.length, true);
  endView.setUint32(12, centralSize, true);
  endView.setUint32(16, localOffset, true);
  endView.setUint16(20, 0, true);
  return new Blob([...localParts, ...centralParts, endRecord], { type: "application/zip" });
}

async function createBackupZip() {
  const blobEntries = [];
  const records = (await getAllStoredRecords())
    .map((record) => serializeBackupValue(record, blobEntries));
  const manifest = {
    format: backupFormat,
    version: 1,
    records,
    localStorage: getPersistentAppStorage(),
  };
  const entries = [
    { name: "manifest.json", blob: new Blob([JSON.stringify(manifest)], { type: "application/json" }) },
    ...blobEntries,
  ];
  for (const entry of entries) entry.crc = await getBlobBackupCrc(entry.blob);
  return createStoredBackupZip(entries);
}

function findBackupZipEntries(bytes) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const minimumSearchOffset = Math.max(0, bytes.length - 65_557);
  let endOffset = -1;
  for (let offset = bytes.length - 22; offset >= minimumSearchOffset; offset -= 1) {
    if (view.getUint32(offset, true) === 0x06054b50) {
      endOffset = offset;
      break;
    }
  }
  if (endOffset < 0) throw new Error("This is not a valid backup ZIP.");

  const diskNumber = view.getUint16(endOffset + 4, true);
  const directoryDisk = view.getUint16(endOffset + 6, true);
  const entriesOnDisk = view.getUint16(endOffset + 8, true);
  const entryCount = view.getUint16(endOffset + 10, true);
  const directorySize = view.getUint32(endOffset + 12, true);
  const directoryOffset = view.getUint32(endOffset + 16, true);
  const commentLength = view.getUint16(endOffset + 20, true);
  if (diskNumber || directoryDisk || entriesOnDisk !== entryCount
    || entryCount === 0xffff || directorySize === 0xffffffff || directoryOffset === 0xffffffff
    || endOffset + 22 + commentLength !== bytes.length
    || directoryOffset + directorySize !== endOffset) {
    throw new Error("This backup uses an unsupported ZIP layout.");
  }

  const decoder = new TextDecoder();
  const entries = new Map();
  let cursor = directoryOffset;
  for (let index = 0; index < entryCount; index += 1) {
    if (cursor + 46 > bytes.length || view.getUint32(cursor, true) !== 0x02014b50) {
      throw new Error("The backup ZIP directory is invalid.");
    }
    const flags = view.getUint16(cursor + 8, true);
    const method = view.getUint16(cursor + 10, true);
    const expectedCrc = view.getUint32(cursor + 16, true);
    const compressedSize = view.getUint32(cursor + 20, true);
    const uncompressedSize = view.getUint32(cursor + 24, true);
    const nameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentSize = view.getUint16(cursor + 32, true);
    const startDisk = view.getUint16(cursor + 34, true);
    const localOffset = view.getUint32(cursor + 42, true);
    const nameStart = cursor + 46;
    const nextCursor = nameStart + nameLength + extraLength + commentSize;
    if (nextCursor > directoryOffset + directorySize || !nameLength || startDisk
      || compressedSize === 0xffffffff || uncompressedSize === 0xffffffff || localOffset === 0xffffffff
      || compressedSize !== uncompressedSize || method !== 0 || (flags & 0x0009) !== 0) {
      throw new Error("The backup contains an unsupported ZIP entry.");
    }

    const nameBytes = bytes.subarray(nameStart, nameStart + nameLength);
    const name = decoder.decode(nameBytes);
    if ((name !== "manifest.json" && !/^blobs\/\d{6}\.bin$/.test(name)) || entries.has(name)) {
      throw new Error("The backup ZIP contains an unexpected or duplicate file.");
    }
    if (localOffset + 30 > directoryOffset || view.getUint32(localOffset, true) !== 0x04034b50) {
      throw new Error("The backup contains an invalid file header.");
    }
    const localFlags = view.getUint16(localOffset + 6, true);
    const localMethod = view.getUint16(localOffset + 8, true);
    const localCrc = view.getUint32(localOffset + 14, true);
    const localCompressedSize = view.getUint32(localOffset + 18, true);
    const localUncompressedSize = view.getUint32(localOffset + 22, true);
    const localNameLength = view.getUint16(localOffset + 26, true);
    const localExtraLength = view.getUint16(localOffset + 28, true);
    const localNameStart = localOffset + 30;
    const dataStart = localNameStart + localNameLength + localExtraLength;
    const dataEnd = dataStart + compressedSize;
    const localName = decoder.decode(bytes.subarray(localNameStart, localNameStart + localNameLength));
    const data = bytes.subarray(dataStart, dataEnd);
    if (localName !== name || localFlags !== flags || localMethod !== method
      || localCrc !== expectedCrc || localCompressedSize !== compressedSize
      || localUncompressedSize !== uncompressedSize || dataEnd > directoryOffset
      || getBackupCrc(data) !== expectedCrc) {
      throw new Error(`The backup ZIP entry "${name}" failed validation.`);
    }
    entries.set(name, data);
    cursor = nextCursor;
  }
  if (cursor !== directoryOffset + directorySize) throw new Error("The backup ZIP directory size is invalid.");
  return entries;
}

function deserializeBackupValue(value, entries, referencedBlobs) {
  if (Array.isArray(value)) return value.map((item) => deserializeBackupValue(item, entries, referencedBlobs));
  if (!value || typeof value !== "object") return value;
  if (Object.hasOwn(value, backupBlobMarker)) {
    const { [backupBlobMarker]: path, kind, type, fileName } = value;
    const bytes = entries.get(path);
    if (typeof path !== "string" || !(bytes instanceof Uint8Array) || typeof type !== "string"
      || (kind !== "blob" && kind !== "file") || (kind === "file" && typeof fileName !== "string")) {
      throw new Error("The backup references a missing or invalid file.");
    }
    referencedBlobs.add(path);
    const blob = new Blob([bytes], { type });
    return kind === "file" ? new File([blob], fileName, { type }) : blob;
  }
  return Object.fromEntries(Object.entries(value)
    .map(([key, item]) => [key, deserializeBackupValue(item, entries, referencedBlobs)]));
}

async function readBackupFile(file) {
  if (!file || !file.name.toLowerCase().endsWith(".zip")) {
    throw new Error("Choose a Pixel Pet backup .zip file.");
  }
  const entries = findBackupZipEntries(new Uint8Array(await file.arrayBuffer()));
  const manifestBytes = entries.get("manifest.json");
  if (!manifestBytes) throw new Error("The ZIP does not contain a Pixel Pet backup manifest.");

  let manifest;
  try {
    manifest = JSON.parse(new TextDecoder().decode(manifestBytes));
  } catch {
    throw new Error("The backup manifest is not valid JSON.");
  }
  if (manifest?.format !== backupFormat || manifest.version !== 1 || !Array.isArray(manifest.records)
    || !manifest.localStorage || typeof manifest.localStorage !== "object" || Array.isArray(manifest.localStorage)) {
    throw new Error("This is not a supported Pixel Pet backup.");
  }

  const storage = {};
  Object.entries(manifest.localStorage).forEach(([key, value]) => {
    if (!persistentAppStorageKeys.includes(key) || typeof value !== "string") {
      throw new Error("The backup contains invalid browser settings.");
    }
    storage[key] = value;
  });
  const referencedBlobs = new Set();
  const records = manifest.records.map((record) => deserializeBackupValue(record, entries, referencedBlobs));
  const recordKeys = new Set();
  records.forEach((record) => {
    if (!record || typeof record !== "object" || Array.isArray(record)
      || typeof record.mode !== "string" || recordKeys.has(record.mode)) {
      throw new Error("The backup contains invalid or duplicate saved records.");
    }
    recordKeys.add(record.mode);
    if (record.mode === archiveStoreKey && !Array.isArray(record.archives)) {
      throw new Error("The backup's saved cat list is invalid.");
    }
    if (record.mode === gachaStoreKey) validateGachaState(record);
    if (record.mode === bookStoreKey) validateBooks(record);
    if (record.mode === frameStoreKey) validateFrames(record);
    if (record.mode === externalLinkStoreKey) validateRoomLink(record);
  });
  if ([...entries.keys()].some((path) => path !== "manifest.json" && !referencedBlobs.has(path))) {
    throw new Error("The backup contains unreferenced files.");
  }
  return { records, storage };
}

function prepareRecoveredWelcomeState(records, storage) {
  const archiveRecord = records.find((record) => record.mode === archiveStoreKey);
  const archives = archiveRecord?.archives;
  if (!Array.isArray(archives) || archives.length === 0) {
    throw new Error("This backup contains no cat ZIP files to start.");
  }

  let selectedArchive = null;
  const savedWelcomeState = storage[welcomeStorageKey];
  if (savedWelcomeState) {
    try {
      const state = JSON.parse(savedWelcomeState);
      if (state?.version === 1 && state.completed === true && state.archiveId === null) return;
      if (state?.version === 1 && state.completed === true && typeof state.archiveId === "string") {
        selectedArchive = archives.find((archive) => archive.id === state.archiveId) ?? null;
      }
    } catch (error) {
      if (!(error instanceof SyntaxError)) throw error;
    }
  }
  selectedArchive ??= archives.find((archive) => typeof archive?.id === "string" && archive.id) ?? null;
  if (!selectedArchive) throw new Error("This backup contains no usable cat ZIP files.");

  storage[welcomeStorageKey] = JSON.stringify({
    version: 1,
    completed: true,
    archiveId: selectedArchive.id,
  });
}

function parseZipEntries(buffer) {
  const view = new DataView(buffer);
  const bytes = new Uint8Array(buffer);
  const minimumSearchOffset = Math.max(0, bytes.length - 65_557);
  let endOffset = -1;

  for (let offset = bytes.length - 22; offset >= minimumSearchOffset; offset -= 1) {
    if (view.getUint32(offset, true) === 0x06054b50) {
      endOffset = offset;
      break;
    }
  }
  if (endOffset < 0) throw new Error("不是有效的 ZIP 檔案。");

  const entryCount = view.getUint16(endOffset + 10, true);
  let cursor = view.getUint32(endOffset + 16, true);
  const decoder = new TextDecoder();
  const expectedFiles = {
    "hang.png": "hanging",
    "walk.png": "walk",
    "jump.png": "jump",
    "sleep.png": "sleep",
  };
  const matched = new Map();

  for (let entry = 0; entry < entryCount; entry += 1) {
    if (view.getUint32(cursor, true) !== 0x02014b50) {
      throw new Error("ZIP 中央目錄格式無效。");
    }

    const flags = view.getUint16(cursor + 8, true);
    const method = view.getUint16(cursor + 10, true);
    const compressedSize = view.getUint32(cursor + 20, true);
    const uncompressedSize = view.getUint32(cursor + 24, true);
    const nameLength = view.getUint16(cursor + 28, true);
    const extraLength = view.getUint16(cursor + 30, true);
    const commentLength = view.getUint16(cursor + 32, true);
    const localHeaderOffset = view.getUint32(cursor + 42, true);
    const nameBytes = bytes.subarray(cursor + 46, cursor + 46 + nameLength);
    const path = decoder.decode(nameBytes).replaceAll("\\", "/");
    const baseName = path.split("/").pop().toLowerCase();
    const mode = expectedFiles[baseName];

    if (mode) {
      if (matched.has(mode)) throw new Error(`ZIP 內含有多個 ${baseName}，請只保留一個。`);
      if ((flags & 1) !== 0) throw new Error(`${baseName} 使用密碼保護，無法讀取。`);
      if (compressedSize === 0xffffffff || uncompressedSize === 0xffffffff) {
        throw new Error("目前不支援 ZIP64 格式。");
      }
      if (uncompressedSize > 50_000_000) throw new Error(`${baseName} 解壓後太大。`);
      if (view.getUint32(localHeaderOffset, true) !== 0x04034b50) {
        throw new Error(`${baseName} 的 ZIP 檔案標頭無效。`);
      }

      const localNameLength = view.getUint16(localHeaderOffset + 26, true);
      const localExtraLength = view.getUint16(localHeaderOffset + 28, true);
      const dataOffset = localHeaderOffset + 30 + localNameLength + localExtraLength;
      const compressedData = bytes.subarray(dataOffset, dataOffset + compressedSize);
      matched.set(mode, { baseName, method, compressedData, uncompressedSize });
    }

    cursor += 46 + nameLength + extraLength + commentLength;
  }

  const missingFiles = Object.keys(expectedFiles).filter((name) => !matched.has(expectedFiles[name]));
  if (missingFiles.length > 0) {
    throw new Error(`ZIP 缺少必要圖片：${missingFiles.join(", ")}。`);
  }
  return matched;
}

async function extractAnimationBundle(file) {
  if (!file.name.toLowerCase().endsWith(".zip")) {
    throw new Error("請選擇 .zip 檔案。");
  }
  if (file.size > 100_000_000) throw new Error("ZIP 檔案不可超過 100 MB。");

  const entries = parseZipEntries(await file.arrayBuffer());
  const animations = {};
  for (const [mode, entry] of entries) {
    let data;
    if (entry.method === 0) {
      data = entry.compressedData;
    } else if (entry.method === 8) {
      if (!("DecompressionStream" in window)) {
        throw new Error("此瀏覽器不支援 ZIP 解壓，請改用較新版本的瀏覽器。");
      }
      try {
        const stream = new Blob([entry.compressedData])
          .stream()
          .pipeThrough(new DecompressionStream("deflate-raw"));
        data = new Uint8Array(await new Response(stream).arrayBuffer());
      } catch {
        throw new Error(`無法解壓 ${entry.baseName}，請確認 ZIP 格式正確。`);
      }
    } else {
      throw new Error(`${entry.baseName} 使用不支援的 ZIP 壓縮方式。`);
    }

    if (data.length !== entry.uncompressedSize) {
      throw new Error(`${entry.baseName} 解壓後大小不符，ZIP 可能已損壞。`);
    }
    if (data.length < 8 || data[0] !== 0x89 || data[1] !== 0x50
      || data[2] !== 0x4e || data[3] !== 0x47) {
      throw new Error(`${entry.baseName} 不是有效的 PNG 圖片。`);
    }
    animations[mode] = { name: entry.baseName, blob: new Blob([data], { type: "image/png" }) };
  }
  return animations;
}

function decodeImage(blob) {
  const objectUrl = URL.createObjectURL(blob);
  const image = new Image();
  return new Promise((resolve, reject) => {
    image.onload = () => resolve({ image, objectUrl });
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error("ZIP 內的 PNG 無法解碼。"));
    };
    image.src = objectUrl;
  });
}

function parseSpentTime(value) {
  const text = String(value ?? "").trim();
  if (!text) return 0;
  const match = /^(\d+)\s*days?\s*,\s*(\d+)\s*h\s*,\s*(\d+)\s*m\s*,\s*(\d+)\s*s$/i.exec(text);
  if (!match) return null;
  const [, days, hours, minutes, seconds] = match.map(Number);
  if (hours >= 24 || minutes >= 60 || seconds >= 60) return null;
  const total = days * 86400 + hours * 3600 + minutes * 60 + seconds;
  return Number.isSafeInteger(total) ? total : null;
}

function formatSpentTime(totalSeconds) {
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor(totalSeconds % 86400 / 3600);
  const minutes = Math.floor(totalSeconds % 3600 / 60);
  const seconds = totalSeconds % 60;
  return `${days} days, ${hours}h, ${minutes}m, ${seconds}s`;
}

const spentTimeUnits = [
  { name: "days", seconds: 86400 },
  { name: "hours", seconds: 3600 },
  { name: "minutes", seconds: 60 },
  { name: "seconds", seconds: 1 },
];

function renderSpentTimeControl(control) {
  const total = parseSpentTime(control.querySelector('input[name="age"]').value);
  if (total === null) throw new Error("Spent time control contains an invalid value.");
  const values = [Math.floor(total / 86400), Math.floor(total % 86400 / 3600),
    Math.floor(total % 3600 / 60), total % 60];
  control.querySelectorAll(".spent-time-unit").forEach((unit, index) => {
    unit.querySelector("output").textContent = values[index];
    unit.querySelector('[data-direction="decrease"]').disabled = total === 0;
    unit.querySelector('[data-direction="increase"]').disabled = !Number.isSafeInteger(total + spentTimeUnits[index].seconds);
  });
}

function initializeSpentTimeControl(control) {
  const input = control.querySelector('input[name="age"]');
  input.value = formatSpentTime(0);
  spentTimeUnits.forEach(({ name, seconds }) => {
    const unit = document.createElement("div");
    unit.className = "spent-time-unit";
    const increase = document.createElement("button");
    increase.type = "button";
    increase.textContent = "▲";
    increase.dataset.direction = "increase";
    increase.setAttribute("aria-label", `Increase ${name}`);
    const value = document.createElement("output");
    value.setAttribute("aria-label", name);
    const label = document.createElement("span");
    label.textContent = name;
    const decrease = document.createElement("button");
    decrease.type = "button";
    decrease.textContent = "▼";
    decrease.dataset.direction = "decrease";
    decrease.setAttribute("aria-label", `Decrease ${name}`);
    increase.addEventListener("click", () => {
      input.value = formatSpentTime(parseSpentTime(input.value) + seconds);
      renderSpentTimeControl(control);
    });
    decrease.addEventListener("click", () => {
      input.value = formatSpentTime(Math.max(0, parseSpentTime(input.value) - seconds));
      renderSpentTimeControl(control);
    });
    unit.append(increase, value, label, decrease);
    control.append(unit);
  });
  renderSpentTimeControl(control);
}

const profileTagFields = ["relationship", "characteristics", "temperament", "favourites"];

function getPetProfile(profile = {}, defaultName = "") {
  if (profile.tags !== undefined
    && (!profile.tags || typeof profile.tags !== "object" || Array.isArray(profile.tags))) {
    throw new Error("Saved profile tags have an invalid format.");
  }
  const tags = Object.fromEntries(profileTagFields.map((field) => {
    const saved = profile.tags?.[field];
    if (saved !== undefined && (!Array.isArray(saved) || saved.some((tag) => typeof tag !== "string"))) {
      throw new Error(`Saved ${field} tags have an invalid format.`);
    }
    const legacy = String(profile[field] ?? "");
    return [field, saved ? [...saved] : legacy ? [legacy] : []];
  }));
  const temperamentBalance = profile.temperamentBalance ?? 50;
  if (!Number.isInteger(temperamentBalance) || temperamentBalance < 0 || temperamentBalance > 100) {
    throw new Error("Saved extrovert / introvert slider value is invalid.");
  }
  const relationshipPercent = profile.relationshipPercent ?? 0;
  if (!Number.isInteger(relationshipPercent) || relationshipPercent < 0 || relationshipPercent > 100) {
    throw new Error("Saved relationship percentage is invalid.");
  }
  return {
    name: String(profile.name ?? defaultName),
    age: formatSpentTime(parseSpentTime(profile.age) ?? 0),
    relationship: String(profile.relationship ?? ""),
    relationshipPercent,
    characteristics: String(profile.characteristics ?? ""),
    temperament: String(profile.temperament ?? ""),
    temperamentBalance,
    favourites: String(profile.favourites ?? ""),
    tags,
  };
}

function createPetStage(profile) {
  const stage = document.createElement("section");
  stage.className = "pet-stage";
  stage.setAttribute("aria-label", `寵物動畫：${profile.name}`);

  const nameTag = document.createElement("span");
  nameTag.className = "pet-name-tag";
  nameTag.textContent = profile.name;

  const shadow = document.createElement("div");
  shadow.className = "pet-shadow";
  shadow.setAttribute("aria-hidden", "true");

  const wrap = document.createElement("div");
  wrap.className = "pet-wrap";

  const canvas = document.createElement("canvas");
  canvas.className = "pet-canvas";
  canvas.setAttribute("aria-label", profile.name);
  canvas.setAttribute("role", "img");
  wrap.append(canvas);

  const focusTimerTag = document.createElement("output");
  focusTimerTag.className = "pet-focus-timer";
  focusTimerTag.setAttribute("aria-label", "Current hobby focus time");
  focusTimerTag.setAttribute("aria-live", "off");
  focusTimerTag.hidden = true;

  const hoverCard = document.createElement("div");
  hoverCard.className = "pet-hover-card";
  hoverCard.hidden = true;
  const hoverAge = document.createElement("strong");
  hoverAge.className = "pet-hover-age";
  const instructions = document.createElement("div");
  instructions.textContent = "Hold: pick-up";
  const infoInstruction = document.createElement("div");
  infoInstruction.textContent = "Double-click: show info";
  hoverCard.append(hoverAge, instructions, infoInstruction);

  stage.append(nameTag, shadow, wrap, focusTimerTag, hoverCard);
  petContainer.append(stage);
  return { stage, nameTag, wrap, canvas, focusTimerTag, hoverCard, hoverAge };
}

function updatePetHoverAge(pet) {
  const seconds = parseSpentTime(pet.profile.age);
  if (seconds === null) throw new Error("Pet profile contains invalid spent time.");
  const days = Math.floor(seconds / 86400);
  const hours = Math.floor(seconds % 86400 / 3600);
  pet.hoverAge.textContent = `${days} ${days === 1 ? "day" : "days"}, ${hours} ${hours === 1 ? "hour" : "hours"} old`;
}

function drawPetLivePreview(pet, canvas, statusElement) {
  const previewWidth = 220;
  const previewHeight = 180;
  if (canvas.width !== previewWidth || canvas.height !== previewHeight) {
    canvas.width = previewWidth;
    canvas.height = previewHeight;
  }
  const context = canvas.getContext("2d");
  context.imageSmoothingEnabled = false;
  context.clearRect(0, 0, canvas.width, canvas.height);
  const asset = pet.assets[pet.activeMode];
  const bounds = ["walk", "sleep"].includes(pet.activeMode) && asset.frameBounds
    ? null
    : asset.previewBounds;
  const sourceX = bounds?.x ?? 0;
  const sourceY = bounds?.y ?? 0;
  const sourceWidth = bounds?.width ?? pet.canvas.width;
  const sourceHeight = bounds?.height ?? pet.canvas.height;
  const scale = Math.min(200 / sourceWidth, 156 / sourceHeight);
  const drawWidth = sourceWidth * scale;
  const drawHeight = sourceHeight * scale;
  context.drawImage(
    pet.canvas,
    sourceX,
    sourceY,
    sourceWidth,
    sourceHeight,
    (previewWidth - drawWidth) / 2,
    (previewHeight - drawHeight) / 2,
    drawWidth,
    drawHeight,
  );
  canvas.style.transform = pet.movement.direction < 0 ? "scaleX(-1)" : "scaleX(1)";
  if (statusElement) statusElement.textContent = `STATUS: ${actionLabels[pet.activeMode]}`;
}

function syncPetLivePreview(pet) {
  if (petInfoDialog.open && profilePet === pet) {
    drawPetLivePreview(pet, petLiveCanvas, petLiveAction);
  }
  if (focusDialog.open && focusSelectedPetId === pet.id) {
    drawPetLivePreview(pet, focusCatCanvas, focusCatStatus);
  }
  if (gachaDialog.open && !gachaResult.hidden && gachaResultPet === pet) {
    drawPetLivePreview(pet, gachaCanvas, null);
  }
}

function clearFocusPetPreview() {
  const context = focusCatCanvas.getContext("2d");
  context.clearRect(0, 0, focusCatCanvas.width, focusCatCanvas.height);
  focusCatStatus.textContent = "";
}

function getFocusElapsedMilliseconds() {
  if (!focusSession || focusSession.petId !== focusSelectedPetId) return 0;
  return focusSession.elapsedMilliseconds
    + (focusSession.isRunning ? Date.now() - focusSession.startedAt : 0);
}

function formatFocusTime(milliseconds) {
  const totalSeconds = Math.floor(milliseconds / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds].map((value) => String(value).padStart(2, "0")).join(":");
}

function updateFocusTimerDisplay() {
  const elapsedMilliseconds = getFocusElapsedMilliseconds();
  const elapsed = formatFocusTime(elapsedMilliseconds);
  focusTimer.textContent = elapsed;
  const progress = focusSession?.isRunning ? elapsedMilliseconds % 3_600_000 : 0;
  const remaining = Math.ceil((3_600_000 - progress) / 1000) * 1000;
  focusRewardTime.textContent = formatFocusTime(remaining);
  pets.forEach((pet) => {
    const isFocused = Boolean(focusSession?.isRunning && focusSession.petId === pet.id);
    pet.focusTimerTag.hidden = !isFocused;
    if (isFocused) pet.focusTimerTag.textContent = elapsed;
  });
}

async function awardFocusHours(session, elapsedMilliseconds) {
  if (session.rewardPromise) await session.rewardPromise;
  const earnedHours = Math.floor(elapsedMilliseconds / 3_600_000);
  const pending = earnedHours - session.awardedHours;
  if (pending <= 0) return;

  const rewardPromise = updateGachaState((state) => {
    const cans = state.cans + pending;
    if (!Number.isSafeInteger(cans)) throw new Error("The can balance is too large.");
    return { ...state, cans };
  }).then((state) => {
    session.awardedHours = earnedHours;
    gachaState = state;
    if (focusError.textContent === session.rewardError) focusError.textContent = "";
    if (canError.textContent === session.rewardError) canError.textContent = "";
    session.rewardError = "";
    session.nextRewardRetryAt = 0;
    renderCanCount();
  });
  session.rewardPromise = rewardPromise;
  try {
    await rewardPromise;
  } finally {
    if (session.rewardPromise === rewardPromise) session.rewardPromise = null;
  }
}

function refreshFocusTimer() {
  updateFocusTimerDisplay();
  const session = focusSession;
  if (!session?.isRunning || focusSaveInProgress || session.rewardPromise
    || Date.now() < session.nextRewardRetryAt
    || Math.floor(getFocusElapsedMilliseconds() / 3_600_000) <= session.awardedHours) return;
  void awardFocusHours(session, getFocusElapsedMilliseconds()).catch((error) => {
    session.rewardError = `Could not award focus cans: ${error.message}. Recording continues; retrying automatically.`;
    session.nextRewardRetryAt = Date.now() + 30_000;
    focusError.textContent = session.rewardError;
    canError.textContent = session.rewardError;
  });
}

function getSelectedFocusPet() {
  return pets.find((pet) => pet.id === focusSelectedPetId) ?? null;
}

function renderFocusSelection() {
  const pet = getSelectedFocusPet();
  const petIndex = pets.findIndex((savedPet) => savedPet.id === focusSelectedPetId);
  const isRunning = Boolean(focusSession?.isRunning && focusSession.petId === focusSelectedPetId);
  focusCatPrevious.disabled = pets.length < 2 || isRunning;
  focusCatNext.disabled = pets.length < 2 || isRunning;

  if (!pet) {
    focusCatName.textContent = "No cats in the room";
    focusToggle.disabled = true;
    focusToggle.textContent = "FOCUS!";
    focusToggle.setAttribute("aria-label", "Focus unavailable");
    focusDescription.textContent = "There are no cats visible in the room. Activate a cat before starting a focus session.";
    focusTimer.textContent = "00:00:00";
    clearFocusPetPreview();
    return;
  }

  focusCatName.textContent = `${pet.profile.name} · ${petIndex + 1} / ${pets.length}`;
  focusToggle.disabled = false;
  focusToggle.textContent = isRunning ? "STOP" : "FOCUS!";
  focusToggle.setAttribute("aria-label", isRunning ? "Stop focus session" : "Start focus session");
  focusDescription.textContent = isRunning
    ? `Recording focus time with ${pet.profile.name}. Click STOP to end this session.`
    : focusSession?.petId === pet.id && focusSession.elapsedMilliseconds > 0
      ? `Session recorded: ${formatFocusTime(focusSession.elapsedMilliseconds)}. Click FOCUS! to start another.`
      : "Click FOCUS! to start recording hobby spent time and let your hobby grow!";
  updateFocusTimerDisplay();
  syncPetLivePreview(pet);
}

function selectFocusPet(pet) {
  if (focusSession?.isRunning) return;
  focusSession = null;
  focusSelectedPetId = pet.id;
  renderFocusSelection();
}

function changeFocusPet(direction) {
  if (pets.length < 2 || focusSession?.isRunning) return;
  const currentIndex = pets.findIndex((pet) => pet.id === focusSelectedPetId);
  const nextIndex = (currentIndex + direction + pets.length) % pets.length;
  selectFocusPet(pets[nextIndex]);
}

function openFocusDialog() {
  const runningPet = focusSession?.isRunning
    ? pets.find((pet) => pet.id === focusSession.petId)
    : null;
  const preferredPet = runningPet
    ?? pets.find((pet) => pet.id === focusSelectedPetId)
    ?? selectedPet
    ?? pets[0];
  focusSelectedPetId = preferredPet?.id ?? "";
  if (!focusDialog.open) focusDialog.showModal();
  renderFocusSelection();
}

async function toggleFocusTimer() {
  const pet = getSelectedFocusPet();
  if (!pet || focusSaveInProgress) return;

  if (focusSession?.isRunning) {
    const elapsed = getFocusElapsedMilliseconds();
    const total = parseSpentTime(pet.profile.age) + Math.floor(elapsed / 1000);
    if (!Number.isSafeInteger(total)) {
      focusError.textContent = "The total spent time is too large to save.";
      return;
    }
    const profile = { ...pet.profile, age: formatSpentTime(total) };
    focusSaveInProgress = true;
    focusToggle.disabled = true;
    focusDialogCloseButton.disabled = true;
    focusError.textContent = "";
    let savingReward = true;
    try {
      await awardFocusHours(focusSession, elapsed);
      savingReward = false;
      await savePetProfile(pet.id, profile);
      pet.profile = profile;
      const archive = savedArchives.find((savedArchive) => savedArchive.id === pet.id);
      if (archive) archive.profile = profile;
      const gachaCat = gachaState?.cats.find((cat) => cat.id === pet.id);
      if (gachaCat) gachaCat.profile = profile;
      focusSession.elapsedMilliseconds = elapsed;
      focusSession.isRunning = false;
      clearInterval(focusTimerInterval);
      focusTimerInterval = 0;
      updatePetGrowth(pet);
      renderFocusSelection();
    } catch (error) {
      focusError.textContent = `Could not ${savingReward ? "award focus cans" : "save focus time"}: ${error.message}. Recording continues; try STOP again.`;
      if (savingReward) {
        focusSession.rewardError = focusError.textContent;
        focusSession.nextRewardRetryAt = Date.now() + 30_000;
        canError.textContent = focusError.textContent;
      }
    } finally {
      focusSaveInProgress = false;
      focusToggle.disabled = false;
      focusDialogCloseButton.disabled = false;
    }
    return;
  }

  if (!gachaState) {
    focusError.textContent = "The can balance is not ready. Try again after the room finishes loading.";
    return;
  }
  focusError.textContent = "";
  focusSession = {
    petId: pet.id,
    startedAt: Date.now(),
    elapsedMilliseconds: 0,
    isRunning: true,
    awardedHours: 0,
    rewardPromise: null,
    rewardError: "",
    nextRewardRetryAt: 0,
  };
  updateFocusTimerDisplay();
  renderFocusSelection();
  clearInterval(focusTimerInterval);
  focusTimerInterval = window.setInterval(refreshFocusTimer, 1000);
}

function openPetProfile(pet) {
  profileEditFields.forEach((field) => unlockProfileField(field, false));
  document.querySelector("#pet-remove").hidden = true;
  profilePet = pet;
  const isGachaProfile = gachaProfilePetId === pet.id;
  petInfoTitle.textContent = pet.profile.name;
  petInfoTitle.contentEditable = String(isGachaProfile);
  petInfoTitle.classList.remove("is-editing");
  petInfoTitle.title = isGachaProfile ? "Edit the cat's name" : "Double-click or press Enter to edit the cat's name";
  petInfoTitle.setAttribute("aria-label", isGachaProfile ? "Cat name" : `Cat name: ${pet.profile.name}. Double-click to edit.`);
  petProfileError.textContent = "";
  petProfileForm.querySelectorAll("[name]").forEach((input) => {
    input.value = pet.profile[input.name] ?? "";
  });
  const profile = getPetProfile(pet.profile);
  petRelationship.value = String(profile.relationshipPercent);
  updateRelationshipValue(petRelationship, petRelationshipValue);
  petRelationshipNotes.textContent = profile.tags.relationship.length
    ? `Previous notes: ${profile.tags.relationship.join(", ")}`
    : "";
  petRelationshipNotes.hidden = !profile.tags.relationship.length;
  petTemperament.value = String(profile.temperamentBalance);
  updateTemperamentValue(petTemperament, petTemperamentValue);
  petTemperamentNotes.textContent = profile.tags.temperament.length
    ? `Previous notes: ${profile.tags.temperament.join(", ")}`
    : "";
  petTemperamentNotes.hidden = !profile.tags.temperament.length;
  petTagEditor.render(profile);
  renderSpentTimeControl(petAge);
  if (!isGachaProfile) profileEditFields.forEach(lockProfileField);
  if (!petInfoDialog.open) petInfoDialog.showModal();
  syncPetLivePreview(pet);
  petInfoTitle.focus();
}

function lockProfileField(field) {
  field.querySelectorAll('button, input:not([type="hidden"]), textarea').forEach((control) => {
    profileFieldDisabledStates.set(control, control.disabled);
    control.disabled = true;
  });
  field.classList.add("is-locked");
  field.tabIndex = 0;
  field.title = "Double-click or press Enter to edit";
  field.setAttribute("aria-description", "Double-click or press Enter to edit.");
}

function unlockProfileField(field, focusControl = true) {
  if (!field.classList.contains("is-locked")) return;
  field.classList.remove("is-locked");
  field.tabIndex = -1;
  field.title = "";
  field.removeAttribute("aria-description");
  field.querySelectorAll('button, input:not([type="hidden"]), textarea').forEach((control) => {
    control.disabled = profileFieldDisabledStates.get(control) ?? false;
    profileFieldDisabledStates.delete(control);
  });
  if (focusControl) field.querySelector('input:not([type="hidden"]):not(:disabled), button:not(:disabled), textarea:not(:disabled)')?.focus();
}

profileEditFields.forEach((field) => {
  field.setAttribute("role", "group");
  field.setAttribute("aria-labelledby", field.querySelector(":scope > span").id);
  field.addEventListener("dblclick", () => unlockProfileField(field));
  field.addEventListener("keydown", (event) => {
    if (event.target === field && ["Enter", " "].includes(event.key)) {
      event.preventDefault();
      unlockProfileField(field);
    }
  });
});

function updateRelationshipValue(input, output) {
  const value = Number(input.value);
  output.textContent = `${value}%`;
  input.style.setProperty("--progress", `${value}%`);
  input.setAttribute("aria-valuetext", `${value}%`);
}

petRelationship.addEventListener("input", () => updateRelationshipValue(petRelationship, petRelationshipValue));
welcomeRelationship.addEventListener("input", () => updateRelationshipValue(welcomeRelationship, welcomeRelationshipValue));

function updateTemperamentValue(input, output) {
  const introvert = Number(input.value);
  const text = `${100 - introvert}% E · ${introvert}% I`;
  output.textContent = text;
  input.style.setProperty("--progress", `${introvert}%`);
  input.setAttribute("aria-valuetext", `${100 - introvert}% extrovert, ${introvert}% introvert`);
}

petTemperament.addEventListener("input", () => updateTemperamentValue(petTemperament, petTemperamentValue));
welcomeTemperament.addEventListener("input", () => updateTemperamentValue(welcomeTemperament, welcomeTemperamentValue));

function createTagEditor(containers, errorElement) {
  let profileTagDraft = {};
  let activeProfileTagEdit = null;

  function finishProfileTagEdit(cancel = false) {
    const edit = activeProfileTagEdit;
    if (!edit) return true;

    const value = edit.input.value;
    if (!cancel && !value.trim() && !edit.isNew) {
      edit.input.setAttribute("aria-invalid", "true");
      errorElement.textContent = "Enter a tag value or press Escape to cancel editing.";
      return false;
    }

    activeProfileTagEdit = null;
    if (edit.isNew && (cancel || !value.trim())) {
      profileTagDraft[edit.field] = profileTagDraft[edit.field].filter((tag) => tag !== edit.tag);
      edit.wrapper.remove();
    } else {
      if (!cancel) edit.tag.value = value;
      edit.button.textContent = edit.tag.value;
      edit.button.setAttribute("aria-label", `Edit ${edit.label} tag: ${edit.tag.value}`);
      edit.input.replaceWith(edit.button);
    }
    if (errorElement.textContent === "Enter a tag value or press Escape to cancel editing.") {
      errorElement.textContent = "";
    }
    return true;
  }

  function beginProfileTagEdit(field, tag, wrapper, button, label, isNew = false) {
    if (activeProfileTagEdit && !finishProfileTagEdit()) {
      activeProfileTagEdit.input.focus();
      return false;
    }
    const input = document.createElement("textarea");
    input.className = "profile-tag-input";
    input.rows = 1;
    input.value = tag.value;
    input.setAttribute("aria-label", `${isNew ? "Add" : "Edit"} ${label} tag`);
    input.title = "Enter to save, Shift+Enter for a new line, Escape to cancel";
    input.placeholder = "Enter a tag";
    button.replaceWith(input);
    activeProfileTagEdit = { field, tag, wrapper, button, input, label, isNew };
    input.addEventListener("input", () => input.removeAttribute("aria-invalid"));
    input.addEventListener("blur", () => {
      if (activeProfileTagEdit?.input === input) finishProfileTagEdit();
    });
    input.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        event.stopPropagation();
        finishProfileTagEdit(true);
        if (!isNew) button.focus();
      } else if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        if (finishProfileTagEdit()) button.focus();
      }
    });
    input.focus();
    return true;
  }

  function createProfileTag(field, tag, container, addButton, isNew = false) {
    const label = document.getElementById(container.getAttribute("aria-labelledby")).textContent.replace(/:$/, "");
    const wrapper = document.createElement("span");
    wrapper.className = "profile-tag";
    const button = document.createElement("button");
    button.type = "button";
    button.className = "profile-tag-value";
    button.title = "Click to edit";
    button.textContent = tag.value;
    button.setAttribute("aria-label", `Edit ${label} tag: ${tag.value}`);
    button.addEventListener("click", () => beginProfileTagEdit(field, tag, wrapper, button, label));

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "profile-tag-remove";
    remove.textContent = "×";
    remove.setAttribute("aria-label", `Remove ${label} tag`);
    remove.addEventListener("click", () => {
      if (activeProfileTagEdit?.tag === tag) activeProfileTagEdit = null;
      profileTagDraft[field] = profileTagDraft[field].filter((item) => item !== tag);
      wrapper.remove();
      if (!activeProfileTagEdit && errorElement.textContent === "Enter a tag value or press Escape to cancel editing.") {
        errorElement.textContent = "";
      }
      addButton.focus();
    });
    wrapper.append(button, remove);
    container.insertBefore(wrapper, addButton);
    if (isNew && !beginProfileTagEdit(field, tag, wrapper, button, label, true)) {
      profileTagDraft[field] = profileTagDraft[field].filter((item) => item !== tag);
      wrapper.remove();
    }
  }

  function renderProfileTags(profile) {
    activeProfileTagEdit = null;
    profileTagDraft = {};
    containers.forEach((container) => {
      const field = container.dataset.profileTags;
      profileTagDraft[field] = profile.tags[field].map((value) => ({ value }));
      container.replaceChildren();
      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.className = "profile-tag-add";
      addButton.textContent = "+ Add";
      addButton.setAttribute("aria-label", `Add ${document.getElementById(container.getAttribute("aria-labelledby")).textContent.replace(/:$/, "")} tag`);
      addButton.addEventListener("click", () => {
        const tag = { value: "" };
        profileTagDraft[field].push(tag);
        createProfileTag(field, tag, container, addButton, true);
      });
      container.append(addButton);
      profileTagDraft[field].forEach((tag) => createProfileTag(field, tag, container, addButton));
    });
  }

  return {
    render: renderProfileTags,
    finish: finishProfileTagEdit,
    focus: () => activeProfileTagEdit?.input.focus(),
    values: () => Object.fromEntries(containers.map((container) => [
      container.dataset.profileTags, (profileTagDraft[container.dataset.profileTags] ?? []).map((tag) => tag.value),
    ])),
  };
}

const petTagEditor = createTagEditor(profileTagContainers, petProfileError);
const welcomeTagEditor = createTagEditor(welcomeTagContainers, welcomeError);

function beginPetNameEdit() {
  if (!profilePet || petInfoTitle.isContentEditable) return;

  petInfoTitle.contentEditable = "true";
  petInfoTitle.classList.add("is-editing");
  petInfoTitle.focus();
  const selection = window.getSelection();
  if (selection) {
    const range = document.createRange();
    range.selectNodeContents(petInfoTitle);
    selection.removeAllRanges();
    selection.addRange(range);
  }
}

function finishPetNameEdit() {
  if (!petInfoTitle.isContentEditable) return;

  const fallbackName = profilePet?.profile.name ?? petInfoTitle.textContent;
  petInfoTitle.contentEditable = String(Boolean(profilePet && gachaProfilePetId === profilePet.id));
  petInfoTitle.classList.remove("is-editing");
  petInfoTitle.textContent = petInfoTitle.textContent.trim() || fallbackName;
}

function selectPet(pet) {
  selectedPet = pet;
  pets.forEach((savedPet) => savedPet.stage.classList.toggle("is-selected", savedPet === pet));
  updateActiveState();
  renderSavedArchives();
}

async function activateArchive(archive, select = true, preloadedAssets = null) {
  const existingPet = pets.find((pet) => pet.id === archive.id);
  if (existingPet) {
    if (select) selectPet(existingPet);
    return existingPet;
  }

  const loadedAssets = preloadedAssets ?? {};
  if (!preloadedAssets) {
    try {
      await decodeArchiveAssets(archive, loadedAssets);
    } catch (error) {
      Object.values(loadedAssets).forEach((asset) => URL.revokeObjectURL(asset.objectUrl));
      showError("archive", `無法載入 ZIP 動畫素材：${error.message}`);
      return null;
    }
  }

  const profile = getPetProfile(archive.profile, archive.name.replace(/\.zip$/i, ""));
  const elements = createPetStage(profile);
  const startPositions = [0.32, 0.68, 0.5, 0.18, 0.82];
  const pet = {
    id: archive.id,
    name: archive.name,
    profile,
    assets: loadedAssets,
    ...elements,
    context: elements.canvas.getContext("2d"),
    activeMode: "walk",
    animationFrame: 0,
    renderedFrame: 0,
    labelOffset: 0,
    lastFrameTime: 0,
    jumpSequence: null,
    sleepSequence: null,
    dragReturnState: null,
    movement: {
      x: desktop.clientWidth * startPositions[pets.length % startPositions.length],
      direction: 1,
      behavior: "idle",
      speed: 86,
      nextBehaviorAt: 0,
      behaviorEndsAt: 0,
      lastTimestamp: 0,
      verticalPosition: null,
      verticalVelocity: 0,
      jumpTravel: null,
      platform: null,
      dragOffsetX: 0,
      dragOffsetY: 0,
      pointerId: null,
    },
  };
  pets.push(pet);
  pet.canvas.addEventListener("pointerenter", (event) => {
    if (event.pointerType !== "mouse" || pet.movement.behavior === "dragging") return;
    updatePetHoverAge(pet);
    pet.hoverCard.hidden = false;
    positionPetHoverCard(pet);
  });
  pet.canvas.addEventListener("pointerleave", (event) => {
    if (event.pointerType === "mouse") pet.hoverCard.hidden = true;
  });
  pet.canvas.addEventListener("pointerdown", (event) => beginDrag(pet, event));
  pet.canvas.addEventListener("pointermove", (event) => moveDraggedPet(pet, event));
  pet.canvas.addEventListener("pointerup", (event) => endDrag(pet, event));
  pet.canvas.addEventListener("pointercancel", (event) => endDrag(pet, event));
  pet.stage.addEventListener("dblclick", () => openPetProfile(pet));
  pet.stage.addEventListener("click", () => {
    if (selectedPet !== pet) selectPet(pet);
  });
  startAutomaticMode(pet, performance.now(), "walk");
  updateStagePosition(pet);
  if (select || !selectedPet) selectPet(pet);
  else renderSavedArchives();
  showError("archive");
  return pet;
}

async function decodeArchiveAssets(archive, loadedAssets) {
  for (const mode of ["hanging", "walk", "jump", "sleep"]) {
    const animation = archive.animations[mode];
    if (!animation?.blob) throw new Error(`動畫素材缺少 ${mode} 圖片。`);
    const decoded = await decodeImage(animation.blob);
    loadedAssets[mode] = { ...decoded };
    const sourceFrames = mode === "hanging" ? 1 : detectHorizontalFrameCount(decoded.image);
    const previewBounds = getFrameBounds(decoded.image, sourceFrames ?? settings[mode].speed);
    Object.assign(loadedAssets[mode], {
      recordId: archive.id,
      sourceFrames,
      frameBounds: ["walk", "sleep"].includes(mode) ? previewBounds : null,
      previewBounds,
    });
  }
}

async function removeArchive(id) {
  if (savedArchives.find((archive) => archive.id === id)?.bundledName) {
    showError("archive", "Built-in cat ZIPs cannot be removed.");
    return;
  }
  if (focusSession?.isRunning && focusSession.petId === id) {
    showError("archive", "Stop the focus session before removing this cat.");
    return;
  }
  try {
    await deleteArchive(id);
  } catch (error) {
    showError("archive", `ZIP 無法移除：${error.message}`);
    return;
  }

  const petIndex = pets.findIndex((pet) => pet.id === id);
  if (petIndex >= 0) {
    const [pet] = pets.splice(petIndex, 1);
    Object.values(pet.assets).forEach((asset) => {
      if (asset.objectUrl) URL.revokeObjectURL(asset.objectUrl);
    });
    pet.stage.remove();
    if (selectedPet === pet) selectedPet = pets[0] ?? null;
  }
  const index = savedArchives.findIndex((archive) => archive.id === id);
  if (index >= 0) savedArchives.splice(index, 1);
  let removedWelcomeCat = false;
  let welcomeStateError = "";
  try {
    removedWelcomeCat = getWelcomeState()?.archiveId === id;
    if (removedWelcomeCat) localStorage.removeItem(welcomeStorageKey);
  } catch (error) {
    welcomeStateError = `Could not update the saved welcome setup: ${error.message}`;
  }
  pets.forEach((pet) => pet.stage.classList.toggle("is-selected", pet === selectedPet));
  updateActiveState();
  renderSavedArchives();
  welcomeDraftProfiles.delete(id);
  if (welcomeDialog.open) {
    refreshWelcomeArchiveList();
  } else if (removedWelcomeCat) {
    openWelcomeWizard("Your selected cat was removed. Choose another cat to continue.");
  }
  showError("archive", welcomeStateError);
}

function updateCanvasSize(pet) {
  const asset = pet.assets[pet.activeMode];
  if (!asset.image) {
    pet.context.clearRect(0, 0, pet.canvas.width, pet.canvas.height);
    pet.canvas.width = 1;
    pet.canvas.height = 1;
    pet.canvas.style.width = "0px";
    pet.canvas.style.height = "0px";
    updateStagePosition(pet);
    return;
  }

  const sourceFrameCount = pet.activeMode === "hanging"
    ? 1
    : getSourceFrameCount(pet, pet.activeMode);
  const frameWidth = asset.image.naturalWidth / sourceFrameCount;
  if (frameWidth < 1) {
    pet.context.clearRect(0, 0, pet.canvas.width, pet.canvas.height);
    pet.canvas.style.width = "0px";
    pet.canvas.style.height = "0px";
    updateStagePosition(pet);
    return;
  }

  const frameBounds = ["walk", "sleep"].includes(pet.activeMode) ? asset.frameBounds : null;
  pet.canvas.width = Math.max(1, Math.round(frameBounds?.width ?? frameWidth));
  pet.canvas.height = Math.max(1, Math.round(frameBounds?.height ?? asset.image.naturalHeight));
  resizePetCanvas(pet);
  drawFrame(pet, 0);
  updateStagePosition(pet);
}

function resizePetCanvas(pet) {
  const scale = 2.88 * (1 + 0.07 * parseSpentTime(pet.profile.age) / 86400);
  pet.canvas.style.width = `${pet.canvas.width * scale}px`;
  pet.canvas.style.height = `${pet.canvas.height * scale}px`;
}

function updatePetGrowth(pet) {
  updatePetHoverAge(pet);
  if (!pet.assets[pet.activeMode].image) return;
  resizePetCanvas(pet);
  updatePetLabelOffset(pet, pet.renderedFrame);
  updateStagePosition(pet);
  if (pet.movement.platform && !["jumping", "falling", "dragging"].includes(pet.movement.behavior)) {
    pet.movement.verticalPosition = getPlatformStageTop(pet, pet.movement.platform);
    updateStagePosition(pet);
  }
}

function updatePetLabelOffset(pet, frame) {
  let offset = 0;
  if (pet.activeMode === "sleep") {
    const asset = pet.assets.sleep;
    // Keep the canvas stable while following each sleeping frame's visible top edge.
    asset.labelTops ??= new Map();
    if (!asset.labelTops.has(frame)) {
      const { width, height } = pet.canvas;
      const pixels = pet.context.getImageData(0, 0, width, height).data;
      let top = null;
      for (let y = 0; y < height && top === null; y += 1) {
        for (let x = 0; x < width; x += 1) {
          if (pixels[(y * width + x) * 4 + 3] > 16) {
            top = y;
            break;
          }
        }
      }
      asset.labelTops.set(frame, top);
    }
    const top = asset.labelTops.get(frame);
    if (top !== null) {
      const scale = pet.canvas.getBoundingClientRect().height / pet.canvas.height;
      const emptyWrapHeight = Math.max(0, pet.wrap.clientHeight - pet.canvas.clientHeight);
      offset = emptyWrapHeight + Math.max(0, top - 2) * scale;
    }
  }
  pet.labelOffset = offset;
  pet.stage.style.setProperty("--pet-label-offset", `${offset}px`);
}

function drawFrame(pet, frameIndex) {
  const asset = pet.assets[pet.activeMode];
  if (!asset.image) {
    pet.context.clearRect(0, 0, pet.canvas.width, pet.canvas.height);
    return;
  }

  const sourceFrameCount = pet.activeMode === "hanging"
    ? 1
    : getSourceFrameCount(pet, pet.activeMode);
  const frameCount = pet.activeMode === "hanging" ? 1 : settings[pet.activeMode].speed;
  const frameWidth = asset.image.naturalWidth / sourceFrameCount;
  const frame = Math.floor((frameIndex % frameCount) * sourceFrameCount / frameCount);
  pet.renderedFrame = frame;
  pet.context.clearRect(0, 0, pet.canvas.width, pet.canvas.height);
  pet.context.imageSmoothingEnabled = false;
  if (["walk", "sleep"].includes(pet.activeMode) && asset.frameBounds) {
    const bounds = asset.frameBounds;
    const sourceFrameX = Math.floor(frame * frameWidth);
    pet.context.drawImage(
      asset.image,
      sourceFrameX + bounds.x,
      bounds.y,
      bounds.width,
      bounds.height,
      0,
      0,
      pet.canvas.width,
      pet.canvas.height,
    );
    updatePetLabelOffset(pet, frame);
    return;
  }
  pet.context.drawImage(
    asset.image,
    frame * frameWidth,
    0,
    frameWidth,
    asset.image.naturalHeight,
    0,
    0,
    pet.canvas.width,
    pet.canvas.height,
  );
  updatePetLabelOffset(pet, frame);
}

function advanceSleepSequence(pet, timestamp) {
  if (!pet.sleepSequence || !pet.assets.sleep.image) return;

  const frameCount = settings.sleep.speed;
  const frameDuration = 1000 / frameCount;
  if (pet.sleepSequence.phase === "forward") {
    if (timestamp - pet.sleepSequence.lastFrameAt < frameDuration) return;

    if (pet.sleepSequence.frame < frameCount - 1) {
      pet.sleepSequence.frame += 1;
      drawFrame(pet, pet.sleepSequence.frame);
      pet.sleepSequence.lastFrameAt = timestamp;
      if (pet.sleepSequence.frame === frameCount - 1) {
        pet.sleepSequence.phase = "pause";
        pet.sleepSequence.pauseUntil = timestamp + randomBetween(10000, 30000);
      }
    } else {
      pet.sleepSequence.phase = "pause";
      pet.sleepSequence.pauseUntil = timestamp + randomBetween(10000, 30000);
    }
    return;
  }

  if (pet.sleepSequence.phase === "pause") {
    if (timestamp >= pet.sleepSequence.pauseUntil) {
      pet.sleepSequence.phase = "reverse";
      pet.sleepSequence.lastFrameAt = timestamp;
    }
    return;
  }

  if (timestamp - pet.sleepSequence.lastFrameAt < frameDuration) return;
  if (pet.sleepSequence.frame > 0) {
    pet.sleepSequence.frame -= 1;
    drawFrame(pet, pet.sleepSequence.frame);
    pet.sleepSequence.lastFrameAt = timestamp;
    return;
  }

  pet.sleepSequence = null;
  if (pet.movement.behavior === "rest") startAutomaticMode(pet, timestamp);
}

function advanceJumpSequence(pet, timestamp) {
  if (!pet.jumpSequence || !pet.assets.jump.image) return;

  const frameCount = settings.jump.speed;
  const frameDuration = 1000 / frameCount;
  if (timestamp - pet.jumpSequence.lastFrameAt < frameDuration) return;

  if (pet.jumpSequence.frame < frameCount - 1) {
    pet.jumpSequence.frame += 1;
    drawFrame(pet, pet.jumpSequence.frame);
    pet.jumpSequence.lastFrameAt = timestamp;
    return;
  }

  pet.jumpSequence = null;
  if (pet.movement.behavior === "rest") startAutomaticMode(pet, timestamp);
}

function updateActiveState() {
  if (selectedPet) updateCanvasSize(selectedPet);
}

function setActiveMode(pet, mode) {
  pet.activeMode = mode;
  pet.animationFrame = 0;
  pet.lastFrameTime = 0;
  pet.jumpSequence = mode === "jump"
    ? { frame: 0, lastFrameAt: performance.now() }
    : null;
  pet.sleepSequence = mode === "sleep"
    ? { phase: "forward", frame: 0, lastFrameAt: performance.now(), pauseUntil: 0 }
    : null;
  if (selectedPet === pet) updateActiveState();
  else updateCanvasSize(pet);
}

function startAutomaticMode(pet, timestamp = performance.now(), preferredMode = null) {
  const { movement } = pet;
  const availableModes = ["walk", "sleep"].filter((mode) => pet.assets[mode].image);
  let mode = preferredMode && pet.assets[preferredMode]?.image ? preferredMode : null;
  if (!mode && availableModes.length === 0) {
    movement.behavior = "idle";
    movement.nextBehaviorAt = 0;
    setActiveMode(pet, "walk");
    return;
  }

  if (!mode) {
    const alternatives = availableModes.filter((availableMode) => availableMode !== pet.activeMode);
    const candidates = alternatives.length > 0 ? alternatives : availableModes;
    mode = candidates[Math.floor(Math.random() * candidates.length)];
  }

  if (mode === "walk") {
    movement.behavior = movement.platform ? "platform-walk" : "walk";
    movement.nextBehaviorAt = movement.platform ? 0 : timestamp + randomBetween(4000, 7000);
    movement.behaviorEndsAt = movement.platform ? timestamp + randomBetween(3000, 5000) : 0;
  } else if (mode === "sleep") {
    movement.behavior = "rest";
    movement.behaviorEndsAt = 0;
    movement.nextBehaviorAt = 0;
  } else if (mode === "jump") {
    movement.behavior = "rest";
    movement.behaviorEndsAt = 0;
    movement.nextBehaviorAt = 0;
  } else {
    movement.behavior = "rest";
    movement.behaviorEndsAt = timestamp + randomBetween(1400, 2600);
    movement.nextBehaviorAt = 0;
  }
  setActiveMode(pet, mode);
}

function startRandomBehavior(pet, timestamp) {
  const canJump = Boolean(pet.assets.jump.image);
  const canSleep = Boolean(pet.assets.sleep.image);
  if (canJump && Math.random() < 0.4) {
    const target = pet.movement.platform ? null : getDirectionalJumpTarget(pet);
    startPlatformJump(pet, target, timestamp);
  } else if (canSleep && Math.random() < 0.45) {
    startAutomaticMode(pet, timestamp, "sleep");
  } else {
    pet.movement.nextBehaviorAt = timestamp + randomBetween(4000, 7000);
  }
}

function getPlatformStageTop(pet, platform) {
  const stageRect = pet.stage.getBoundingClientRect();
  const wrapRect = pet.wrap.getBoundingClientRect();
  const petBottomOffset = wrapRect.bottom - stageRect.top;
  return desktop.clientHeight * platform.top - petBottomOffset;
}

function getDropPlatform(pet, previousY, nextY) {
  const halfPetWidth = pet.canvas.getBoundingClientRect().width / 2;
  const platformUnderPet = jumpPlatforms
    .map((platform) => ({
      platform,
      top: getPlatformStageTop(pet, platform),
      left: desktop.clientWidth * platform.left,
      right: desktop.clientWidth * platform.right,
    }))
    .filter(({ top, left, right }) => (
      top >= previousY
      && top <= nextY
      && pet.movement.x + halfPetWidth > left
      && pet.movement.x - halfPetWidth < right
    ))
    .sort((left, right) => left.top - right.top);

  if (!platformUnderPet.length) return null;

  const { platform, top } = platformUnderPet[0];
  const bounds = getPlatformWalkBounds(pet, platform);
  const center = desktop.clientWidth * (platform.left + platform.right) / 2;
  const x = bounds.left > bounds.right
    ? center
    : Math.max(bounds.left, Math.min(bounds.right, pet.movement.x));
  return { platform, top, x };
}

function getDirectionalJumpTarget(pet) {
  const startX = pet.movement.x;
  const direction = pet.movement.direction < 0 ? -1 : 1;
  const candidates = jumpPlatforms.flatMap((platform) => {
    let { left, right } = getPlatformWalkBounds(pet, platform);
    if (left > right) {
      left = desktop.clientWidth * (platform.left + platform.right) / 2;
      right = left;
    }

    const targetLeft = direction > 0 ? Math.max(left, startX + 1) : left;
    const targetRight = direction < 0 ? Math.min(right, startX - 1) : right;
    return targetLeft <= targetRight ? [{ platform, targetLeft, targetRight }] : [];
  });

  if (candidates.length) {
    const candidate = candidates[Math.floor(Math.random() * candidates.length)];
    return {
      platform: candidate.platform,
      targetX: randomBetween(candidate.targetLeft, candidate.targetRight),
    };
  }

  const bounds = getStageWalkBounds(pet);
  const jumpDistance = Math.min(desktop.clientWidth * 0.18, 220);
  return {
    platform: null,
    targetX: Math.max(
      bounds.left,
      Math.min(bounds.right, startX + direction * jumpDistance),
    ),
  };
}

function getPlatformWalkBounds(pet, platform) {
  const halfPetWidth = pet.canvas.getBoundingClientRect().width / 2;
  const left = desktop.clientWidth * platform.left;
  const right = desktop.clientWidth * platform.right;
  if (platform.left === 0) {
    const stageBounds = getStageWalkBounds(pet);
    const safeLeft = Math.max(stageBounds.left, left + halfPetWidth);
    const safeRight = Math.min(stageBounds.right, right - halfPetWidth);
    if (safeRight > safeLeft) return { left: safeLeft, right: safeRight };
    return {
      left: stageBounds.left,
      right: Math.min(stageBounds.right, Math.max(right, stageBounds.left + desktop.clientWidth * 0.05)),
    };
  }
  if (halfPetWidth * 2 >= right - left) return { left, right };
  return {
    left: left + halfPetWidth,
    right: right - halfPetWidth,
  };
}

function startPlatformJump(pet, target, timestamp = performance.now()) {
  if (!pet.assets.jump.image || pet.movement.behavior === "dragging") return;

  const desktopRect = desktop.getBoundingClientRect();
  const stageRect = pet.stage.getBoundingClientRect();
  const bounds = getStageWalkBounds(pet);
  const startX = pet.movement.x;
  const startY = stageRect.top - desktopRect.top;
  const targetX = target
    ? target.targetX
    : Math.max(
      bounds.left,
      Math.min(bounds.right, startX),
    );
  const targetPlatform = target?.platform ?? null;
  const targetY = targetPlatform ? getPlatformStageTop(pet, targetPlatform) : getGroundStageTop(pet);

  pet.movement.jumpTravel = {
    startX,
    startY,
    targetX,
    targetY,
    startTime: timestamp,
    duration: randomBetween(1050, 1300),
    arcHeight: Math.min(95, Math.max(35, Math.abs(startY - targetY) * 0.18 + 35)),
    targetPlatform,
  };
  if (targetX !== startX) pet.movement.direction = Math.sign(targetX - startX);
  pet.movement.platform = null;
  pet.movement.behavior = "jumping";
  pet.movement.nextBehaviorAt = 0;
  setActiveMode(pet, "jump");
}

function advancePlatformJump(pet, timestamp) {
  const jump = pet.movement.jumpTravel;
  if (!jump) return;

  const progress = Math.min(1, (timestamp - jump.startTime) / jump.duration);
  const easedProgress = progress * progress * (3 - 2 * progress);
  pet.movement.x = jump.startX + (jump.targetX - jump.startX) * easedProgress;
  pet.movement.verticalPosition = jump.startY + (jump.targetY - jump.startY) * easedProgress
    - Math.sin(Math.PI * progress) * jump.arcHeight;

  if (progress < 1) return;

  pet.movement.x = jump.targetX;
  pet.movement.jumpTravel = null;
  if (jump.targetPlatform) {
    pet.movement.platform = jump.targetPlatform;
    pet.movement.verticalPosition = jump.targetY;
    pet.movement.behavior = "platform-walk";
    pet.movement.behaviorEndsAt = timestamp + randomBetween(3000, 5000);
    setActiveMode(pet, "walk");
  } else {
    pet.movement.platform = null;
    pet.movement.verticalPosition = null;
    pet.movement.behavior = "walk";
    pet.movement.nextBehaviorAt = timestamp + randomBetween(4000, 7000);
    setActiveMode(pet, "walk");
  }
}

function beginDrag(pet, event) {
  if (!event.isPrimary || event.button !== 0) return;

  event.preventDefault();
  playCatPickupSound();
  pet.hoverCard.hidden = true;
  const stageRect = pet.stage.getBoundingClientRect();
  const desktopRect = desktop.getBoundingClientRect();
  selectPet(pet);
  pet.dragReturnState = { behavior: pet.movement.behavior, mode: pet.activeMode };
  pet.movement.behavior = "dragging";
  pet.movement.nextBehaviorAt = 0;
  pet.movement.jumpTravel = null;
  pet.movement.verticalVelocity = 0;
  pet.movement.verticalPosition = stageRect.top - desktopRect.top;
  pet.movement.dragOffsetX = event.clientX - (stageRect.left + stageRect.width / 2);
  pet.movement.dragOffsetY = event.clientY - stageRect.top;
  updateStagePosition(pet);
  setActiveMode(pet, "hanging");
  pet.stage.classList.add("is-dragging");
  pet.canvas.setPointerCapture(event.pointerId);
  pet.movement.pointerId = event.pointerId;
}

function moveDraggedPet(pet, event) {
  const { movement } = pet;
  if (movement.behavior !== "dragging" || event.pointerId !== movement.pointerId) return;

  const desktopRect = desktop.getBoundingClientRect();
  movement.x = event.clientX - desktopRect.left - movement.dragOffsetX;
  movement.verticalPosition = event.clientY - desktopRect.top - movement.dragOffsetY;
  movement.verticalPosition = Math.max(0, Math.min(getGroundStageTop(pet), movement.verticalPosition));
  updateStagePosition(pet);
}

function endDrag(pet, event) {
  const { movement } = pet;
  if (movement.behavior !== "dragging" || event.pointerId !== movement.pointerId) return;

  movement.pointerId = null;
  movement.behavior = "falling";
  movement.verticalVelocity = 0;
  pet.stage.classList.remove("is-dragging");

  const returnMode = pet.dragReturnState?.mode;
  const fallbackMode = ["walk", "jump", "sleep"].find((mode) => pet.assets[mode].image) ?? "walk";
  setActiveMode(
    pet,
    returnMode && returnMode !== "hanging" && pet.assets[returnMode].image
      ? returnMode
      : fallbackMode,
  );
}

function finishFall(pet, timestamp, platform = null) {
  pet.movement.verticalVelocity = 0;
  pet.movement.platform = platform;
  const returnState = pet.dragReturnState;
  pet.dragReturnState = null;

  const preferredMode = ["walk", "rest"].includes(returnState?.behavior) ? returnState.mode : null;
  startAutomaticMode(pet, timestamp, preferredMode);
  if (platform) {
    const bounds = getPlatformWalkBounds(pet, platform);
    const center = desktop.clientWidth * (platform.left + platform.right) / 2;
    pet.movement.x = bounds.left > bounds.right
      ? center
      : Math.max(bounds.left, Math.min(bounds.right, pet.movement.x));
    pet.movement.verticalPosition = getPlatformStageTop(pet, platform);
  } else {
    pet.movement.verticalPosition = null;
  }
}

async function uploadArchive(file) {
  if (!file) return;
  showError("archive");
  const loadedAssets = {};

  try {
    const animations = await extractAnimationBundle(file);
    const archive = {
      id: crypto.randomUUID(),
      name: file.name,
      blob: file,
      animations,
      profile: getPetProfile({}, file.name.replace(/\.zip$/i, "")),
      createdAt: Date.now(),
    };
    for (const mode of ["hanging", "walk", "jump", "sleep"]) {
      const decoded = await decodeImage(animations[mode].blob);
      const sourceFrames = mode === "hanging" ? 1 : detectHorizontalFrameCount(decoded.image);
      const previewBounds = getFrameBounds(decoded.image, sourceFrames ?? settings[mode].speed);
      loadedAssets[mode] = {
        ...decoded,
        recordId: archive.id,
        sourceFrames,
        frameBounds: ["walk", "sleep"].includes(mode) ? previewBounds : null,
        previewBounds,
      };
    }

    await saveArchive(archive);
    Object.values(loadedAssets).forEach((asset) => URL.revokeObjectURL(asset.objectUrl));
    savedArchives.push(archive);
    renderSavedArchives();
    if (welcomeDialog.open) refreshWelcomeArchiveList(archive);
  } catch (error) {
    Object.values(loadedAssets).forEach((asset) => URL.revokeObjectURL(asset.objectUrl));
    showError("archive", `ZIP 無法載入：${error.message}`);
  }
}

adminSettingsOpen.addEventListener("click", () => {
  if (!adminSettingsDialog.open) adminSettingsDialog.showModal();
});

document.querySelector("#admin-settings-close").addEventListener("click", () => {
  adminSettingsDialog.close();
});

function setAdminDataControlsDisabled(disabled) {
  [resetDataButton, exportDataButton, loadDataButton].forEach((button) => {
    button.disabled = disabled;
  });
}

async function importBrowserBackup(file, input, skipWelcomeSetup) {
  const statusElement = skipWelcomeSetup ? welcomeError : adminDataStatus;
  if (skipWelcomeSetup) welcomeLoadDataButton.disabled = true;
  else setAdminDataControlsDisabled(true);
  statusElement.textContent = "Validating backup ZIP…";
  try {
    const { records, storage } = await readBackupFile(file);
    if (skipWelcomeSetup) prepareRecoveredWelcomeState(records, storage);
    await restorePersistentAppData(records, storage);
    releaseLofiStream();
    window.location.reload();
  } catch (error) {
    statusElement.textContent = `Could not load browser data: ${error.message}`;
  } finally {
    input.value = "";
    if (skipWelcomeSetup) welcomeLoadDataButton.disabled = false;
    else setAdminDataControlsDisabled(false);
  }
}

async function downloadBrowserBackup() {
  setAdminDataControlsDisabled(true);
  adminDataStatus.textContent = "Preparing browser data backup…";
  let objectUrl;
  try {
    const backup = await createBackupZip();
    objectUrl = URL.createObjectURL(backup);
    const downloadLink = document.createElement("a");
    downloadLink.href = objectUrl;
    downloadLink.download = `pixel-pet-studio-backup-${new Date().toISOString().slice(0, 10)}.zip`;
    downloadLink.click();
    adminDataStatus.textContent = "Backup ZIP downloaded.";
  } catch (error) {
    adminDataStatus.textContent = `Could not export browser data: ${error.message}`;
  } finally {
    if (objectUrl) window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    setAdminDataControlsDisabled(false);
  }
}

resetDataButton.addEventListener("click", () => {
  adminDataStatus.textContent = "";
  if (!resetConfirmDialog.open) resetConfirmDialog.showModal();
});

resetBackButton.addEventListener("click", () => resetConfirmDialog.close());

resetConfirmButton.addEventListener("click", async () => {
  setAdminDataControlsDisabled(true);
  resetConfirmButton.disabled = true;
  try {
    await resetPersistentAppData();
    releaseLofiStream();
    window.location.reload();
  } catch (error) {
    adminDataStatus.textContent = `Could not reset browser data: ${error.message}`;
    resetConfirmDialog.close();
  } finally {
    setAdminDataControlsDisabled(false);
    resetConfirmButton.disabled = false;
  }
});

exportDataButton.addEventListener("click", () => {
  void downloadBrowserBackup();
});

loadDataButton.addEventListener("click", () => {
  loadBackupInput.value = "";
  loadBackupInput.click();
});

loadBackupInput.addEventListener("change", () => {
  void importBrowserBackup(loadBackupInput.files?.[0], loadBackupInput, false);
});

welcomeLoadBackupInput.addEventListener("change", () => {
  void importBrowserBackup(welcomeLoadBackupInput.files?.[0], welcomeLoadBackupInput, true);
});

archiveInput.addEventListener("change", async (event) => {
  const files = Array.from(archiveInput.files ?? []);
  for (const file of files) {
    await uploadArchive(file);
  }
  event.target.value = "";
});

async function savePetProfileAndClose() {
  if (!profilePet || profileSaveInProgress) return;
  if (!petTagEditor.finish()) {
    petTagEditor.focus();
    return;
  }

  const pet = profilePet;
  const ageSeconds = parseSpentTime(petAge.querySelector('input[name="age"]').value);
  if (ageSeconds === null) {
    petProfileError.textContent = "Enter spent time as days, hours, minutes and seconds, for example: 1 days, 2h, 3m, 4s.";
    petAge.querySelector("button").focus();
    return;
  }
  const profileValues = Object.fromEntries(new FormData(petProfileForm));
  profileValues.name = petInfoTitle.textContent.trim() || pet.profile.name;
  profileValues.age = formatSpentTime(ageSeconds);
  profileValues.tags = { ...getPetProfile(pet.profile).tags, ...petTagEditor.values() };
  profileValues.temperamentBalance = Number(petTemperament.value);
  profileValues.relationshipPercent = Number(petRelationship.value);
  profileTagFields.forEach((field) => {
    profileValues[field] = profileValues.tags[field].join(", ");
  });
  const profile = getPetProfile(profileValues, pet.profile.name);
  const closeButton = document.querySelector("#pet-info-close");
  profileSaveInProgress = true;
  closeButton.disabled = true;
  petProfileError.textContent = "";
  try {
    await savePetProfile(pet.id, profile);
    pet.profile = profile;
    pet.nameTag.textContent = profile.name;
    pet.stage.setAttribute("aria-label", `寵物動畫：${profile.name}`);
    pet.canvas.setAttribute("aria-label", profile.name);
    petInfoTitle.textContent = profile.name;
    petInfoTitle.setAttribute("aria-label", `Cat name: ${profile.name}. Double-click to edit.`);
    const archive = savedArchives.find((savedArchive) => savedArchive.id === pet.id);
    if (archive) archive.profile = profile;
    const gachaCat = gachaState?.cats.find((cat) => cat.id === pet.id);
    if (gachaCat) gachaCat.profile = profile;
    updatePetGrowth(pet);
    petInfoDialog.close();
    if (gachaProfilePetId === pet.id) {
      gachaProfilePetId = null;
      gachaResult.hidden = true;
      gachaResultPet = null;
      gachaCatName.value = "";
      openGacha();
    }
  } catch (error) {
    petProfileError.textContent = `Unable to save profile: ${error.message}`;
  } finally {
    profileSaveInProgress = false;
    closeButton.disabled = false;
  }
}

petProfileForm.addEventListener("submit", (event) => {
  event.preventDefault();
});

const petRemoveReveal = document.querySelector("#pet-remove-reveal");
const petRemoveButton = document.querySelector("#pet-remove");
const petRemoveConfirm = document.querySelector("#pet-remove-confirm");
const petRemoveDescription = document.querySelector("#pet-remove-description");
const petRemoveError = document.querySelector("#pet-remove-error");
const petRemoveCancel = document.querySelector("#pet-remove-cancel");
const petRemoveConfirmButton = document.querySelector("#pet-remove-confirm-button");
let petRemoveBusy = false;

function revealPetRemove() {
  petRemoveButton.hidden = false;
  petRemoveButton.focus();
}

petRemoveReveal.addEventListener("dblclick", revealPetRemove);
petRemoveReveal.addEventListener("keydown", (event) => {
  if (["Enter", " "].includes(event.key)) {
    event.preventDefault();
    revealPetRemove();
  }
});
petRemoveButton.addEventListener("click", () => {
  if (!profilePet || profileSaveInProgress || petRemoveBusy) return;
  const isDrawn = gachaState?.cats.some((cat) => cat.id === profilePet.id);
  petRemoveDescription.textContent = isDrawn
    ? "This drawn cat and its saved information will be permanently removed. Its source ZIP stays in Admin Settings."
    : "This cat will leave the room. Its ZIP and saved profile stay in Admin Settings.";
  petRemoveError.textContent = "";
  petRemoveConfirm.showModal();
  petRemoveCancel.focus();
});
petRemoveCancel.addEventListener("click", () => petRemoveConfirm.close());
petRemoveConfirm.addEventListener("cancel", (event) => { if (petRemoveBusy) event.preventDefault(); });
petRemoveConfirmButton.addEventListener("click", async () => {
  const pet = profilePet;
  if (!pet || petRemoveBusy || profileSaveInProgress) return;
  if (focusSession?.petId === pet.id && (focusSession.isRunning || focusSaveInProgress || focusSession.rewardPromise)) {
    petRemoveError.textContent = "Stop the focus session and wait for it to save before removing this cat.";
    return;
  }
  petRemoveBusy = true;
  petRemoveConfirmButton.disabled = true;
  petRemoveCancel.disabled = true;
  petRemoveError.textContent = "";
  try {
    const welcomeState = getWelcomeState();
    if (welcomeState?.archiveId === pet.id) {
      localStorage.setItem(welcomeStorageKey, JSON.stringify({ ...welcomeState, archiveId: null }));
    } else {
      gachaState = await updateGachaState((state) => {
        if (!state.cats.some((cat) => cat.id === pet.id)) throw new Error("The saved cat no longer exists.");
        return { ...state, cats: state.cats.filter((cat) => cat.id !== pet.id) };
      });
      renderCanCount();
    }

    const index = pets.indexOf(pet);
    if (index >= 0) pets.splice(index, 1);
    Object.values(pet.assets).forEach((asset) => {
      if (asset.objectUrl) URL.revokeObjectURL(asset.objectUrl);
    });
    pet.stage.remove();
    if (focusSession?.petId === pet.id) focusSession = null;
    if (focusSelectedPetId === pet.id) focusSelectedPetId = "";
    if (selectedPet === pet) selectedPet = pets[0] ?? null;
    pets.forEach((remaining) => remaining.stage.classList.toggle("is-selected", remaining === selectedPet));
    updateActiveState();
    renderSavedArchives();
    const returnToGacha = gachaProfilePetId === pet.id;
    if (returnToGacha) {
      gachaProfilePetId = null;
      gachaResult.hidden = true;
      gachaResultPet = null;
      gachaCatName.value = "";
    }
    petRemoveConfirm.close();
    petInfoDialog.close();
    if (returnToGacha) openGacha();
  } catch (error) {
    petRemoveError.textContent = `Could not remove cat: ${error.message}`;
  } finally {
    petRemoveBusy = false;
    petRemoveConfirmButton.disabled = false;
    petRemoveCancel.disabled = false;
  }
});

petInfoTitle.addEventListener("dblclick", beginPetNameEdit);
petInfoTitle.addEventListener("keydown", (event) => {
  if (!petInfoTitle.isContentEditable && ["Enter", "F2"].includes(event.key)) {
    event.preventDefault();
    beginPetNameEdit();
  } else if (petInfoTitle.isContentEditable && event.key === "Enter") {
    event.preventDefault();
    petInfoTitle.blur();
  } else if (petInfoTitle.isContentEditable && event.key === "Escape") {
    petInfoTitle.blur();
  }
});
petInfoTitle.addEventListener("blur", finishPetNameEdit);
document.querySelector("#pet-info-close").addEventListener("click", () => {
  void savePetProfileAndClose();
});
petInfoDialog.addEventListener("cancel", (event) => {
  event.preventDefault();
  void savePetProfileAndClose();
});
petInfoDialog.addEventListener("close", () => {
  profilePet = null;
  const context = petLiveCanvas.getContext("2d");
  context.clearRect(0, 0, petLiveCanvas.width, petLiveCanvas.height);
});

function startPetAnimationLoop() {
  if (animationLoopRunning) return;
  animationLoopRunning = true;
  requestAnimationFrame(animate);
}

function animate(timestamp) {
  pets.forEach((pet) => {
    const { movement } = pet;
    const delta = movement.lastTimestamp
      ? Math.min((timestamp - movement.lastTimestamp) / 1000, 0.05)
      : 0;
    movement.lastTimestamp = timestamp;

    if (movement.behavior === "jumping") {
      advancePlatformJump(pet, timestamp);
    } else if (movement.behavior === "platform-walk") {
      if (timestamp >= movement.behaviorEndsAt) {
        startPlatformJump(pet, null, timestamp);
      } else {
        const bounds = getPlatformWalkBounds(pet, movement.platform);
        movement.x += movement.direction * movement.speed * delta;
        if (bounds.left > bounds.right) {
          movement.x = desktop.clientWidth * (movement.platform.left + movement.platform.right) / 2;
        } else if (movement.x <= bounds.left) {
          movement.x = bounds.left;
          movement.direction = 1;
        } else if (movement.x >= bounds.right) {
          movement.x = bounds.right;
          movement.direction = -1;
        }
      }
    } else if (movement.behavior === "walk" && pet.assets.walk.image) {
      if (timestamp >= movement.nextBehaviorAt) startRandomBehavior(pet, timestamp);
      if (movement.behavior === "walk") {
        movement.x += movement.direction * movement.speed * delta;
        const bounds = getStageWalkBounds(pet);
        if (movement.x <= bounds.left) {
          movement.x = bounds.left;
          movement.direction = 1;
        } else if (movement.x >= bounds.right) {
          movement.x = bounds.right;
          movement.direction = -1;
        }
      }
    } else if (
      movement.behavior === "rest"
      && pet.activeMode !== "sleep"
      && pet.activeMode !== "jump"
      && timestamp >= movement.behaviorEndsAt
    ) {
      startAutomaticMode(pet, timestamp);
    } else if (movement.behavior === "falling") {
      const previousY = movement.verticalPosition;
      movement.verticalVelocity += 1500 * delta;
      movement.verticalPosition += movement.verticalVelocity * delta;
      const groundTop = getGroundStageTop(pet);
      const dropPlatform = getDropPlatform(pet, previousY, movement.verticalPosition);
      if (dropPlatform) {
        movement.x = dropPlatform.x;
        movement.verticalPosition = dropPlatform.top;
        finishFall(pet, timestamp, dropPlatform.platform);
      } else if (movement.verticalPosition >= groundTop) {
        movement.verticalPosition = groundTop;
        finishFall(pet, timestamp);
      }
    }

    updateStagePosition(pet);

    if (pet.activeMode === "sleep" && pet.sleepSequence) {
      advanceSleepSequence(pet, timestamp);
    } else if (pet.activeMode === "jump" && pet.jumpSequence) {
      advanceJumpSequence(pet, timestamp);
    } else if (pet.assets[pet.activeMode].image && pet.activeMode !== "hanging") {
      const frameDuration = 1000 / settings[pet.activeMode].speed;
      if (timestamp - pet.lastFrameTime >= frameDuration) {
        pet.animationFrame = (pet.animationFrame + 1) % settings[pet.activeMode].speed;
        drawFrame(pet, pet.animationFrame);
        pet.lastFrameTime = timestamp;
      }
    }
    syncPetLivePreview(pet);
  });
  requestAnimationFrame(animate);
}

window.addEventListener("resize", () => {
  pets.forEach((pet) => updateStagePosition(pet));
});

function renderCanCount() {
  if (!canCount.isContentEditable) canCount.textContent = String(gachaState?.cans ?? 0);
  gachaDraw.disabled = !gachaState || gachaBusy;
}

function beginCanEdit() {
  if (!gachaState || gachaBusy || canCount.isContentEditable) return;
  canEditValue = canCount.textContent;
  canEditBalance = gachaState.cans;
  canError.textContent = "";
  canCount.contentEditable = "true";
  canCount.setAttribute("aria-readonly", "false");
  canCount.focus();
  const selection = window.getSelection();
  if (selection) {
    const range = document.createRange();
    range.selectNodeContents(canCount);
    selection.removeAllRanges();
    selection.addRange(range);
  }
}

async function finishCanEdit() {
  if (!canCount.isContentEditable) return;
  const text = canCount.textContent.trim();
  canCount.contentEditable = "false";
  canCount.setAttribute("aria-readonly", "true");
  const count = Number(text);
  if (!/^\d+$/.test(text) || !Number.isSafeInteger(count)) {
    canError.textContent = "Enter a non-negative whole number.";
    renderCanCount();
    return;
  }
  gachaBusy = true;
  renderCanCount();
  try {
    gachaState = await updateGachaState((state) => {
      if (state.cans !== canEditBalance) {
        throw new Error("The balance changed while editing. Please try again.");
      }
      return { ...state, cans: count };
    });
    canError.textContent = "";
  } catch (error) {
    canError.textContent = `Could not save cans: ${error.message}`;
  } finally {
    gachaBusy = false;
    renderCanCount();
  }
}

function openGacha() {
  if (!gachaState || gachaBusy) {
    canError.textContent = "Cat gacha is not ready yet.";
    return;
  }
  gachaStatus.textContent = `${gachaState.cans} cans available.`;
  if (gachaResultPet && !gachaResult.hidden) gachaCatName.value = gachaResultPet.profile.name;
  if (!gachaDialog.open) gachaDialog.showModal();
  renderCanCount();
}

async function drawGachaCat() {
  if (!gachaState || gachaBusy) return;
  if (gachaState.cans < 5) {
    gachaStatus.textContent = "You need 5 cans to draw a cat.";
    return;
  }
  if (!savedArchives.length) {
    gachaStatus.textContent = "Add a cat ZIP in Admin Settings before drawing.";
    return;
  }

  const source = savedArchives[Math.floor(Math.random() * savedArchives.length)];
  const cat = {
    ...source,
    id: crypto.randomUUID(),
    sourceArchiveId: source.id,
    profile: getPetProfile({}, source.name.replace(/\.zip$/i, "")),
    createdAt: Date.now(),
  };
  const assets = {};
  let committed = false;
  gachaBusy = true;
  gachaClose.disabled = true;
  gachaEdit.disabled = true;
  gachaResult.hidden = true;
  gachaResultPet = null;
  gachaStatus.textContent = "Preparing your kitty…";
  renderCanCount();
  try {
    await decodeArchiveAssets(cat, assets);
    gachaState = await updateGachaState((state) => {
      if (state.cans < 5) throw new Error("You need 5 cans to draw a cat.");
      return { ...state, cans: state.cans - 5, cats: [...state.cats, cat] };
    });
    committed = true;
    renderCanCount();
    gachaAnimation.classList.add("is-drawing");
    gachaStatus.textContent = "A kitty is on the way!";
    await new Promise((resolve) => window.setTimeout(resolve, 1400));
    const pet = await activateArchive(cat, true, assets);
    if (!pet) throw new Error("The new cat could not be displayed.");
    gachaResultPet = pet;
    gachaCatName.value = pet.profile.name;
    gachaResult.hidden = false;
    gachaStatus.textContent = `Your new kitty is here! Name your cat, then edit its information. ${gachaState.cans} cans left.`;
    drawPetLivePreview(pet, gachaCanvas, null);
    startPetAnimationLoop();
    gachaCatName.focus();
    gachaCatName.select();
  } catch (error) {
    if (!gachaResultPet) Object.values(assets).forEach((asset) => URL.revokeObjectURL(asset.objectUrl));
    gachaStatus.textContent = committed
      ? `Your cat was saved but could not appear: ${error.message} Reload to restore it.`
      : `Could not draw a cat: ${error.message}`;
  } finally {
    gachaAnimation.classList.remove("is-drawing");
    gachaBusy = false;
    gachaClose.disabled = false;
    gachaEdit.disabled = false;
    renderCanCount();
  }
}

canCount.addEventListener("dblclick", beginCanEdit);
canCount.addEventListener("keydown", (event) => {
  if (!canCount.isContentEditable && ["Enter", "F2"].includes(event.key)) {
    event.preventDefault();
    beginCanEdit();
  } else if (canCount.isContentEditable && event.key === "Enter") {
    event.preventDefault();
    canCount.blur();
  } else if (canCount.isContentEditable && event.key === "Escape") {
    event.preventDefault();
    canCount.textContent = canEditValue;
    canCount.blur();
  }
});
canCount.addEventListener("blur", () => { void finishCanEdit(); });
gachaOpen.addEventListener("click", openGacha);
gachaClose.addEventListener("click", () => gachaDialog.close());
gachaDialog.addEventListener("cancel", (event) => { if (gachaBusy) event.preventDefault(); });
gachaDraw.addEventListener("click", () => { void drawGachaCat(); });
gachaNameForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  if (!gachaResultPet || gachaBusy) return;
  const name = gachaCatName.value.trim();
  if (!name) {
    gachaStatus.textContent = "Enter a name for your new cat.";
    gachaCatName.focus();
    return;
  }
  const pet = gachaResultPet;
  const profile = { ...pet.profile, name };
  gachaBusy = true;
  gachaClose.disabled = true;
  gachaEdit.disabled = true;
  gachaCatName.disabled = true;
  gachaStatus.textContent = "Saving your cat's name…";
  renderCanCount();
  try {
    await savePetProfile(pet.id, profile);
    pet.profile = profile;
    pet.nameTag.textContent = name;
    pet.stage.setAttribute("aria-label", `寵物動畫：${name}`);
    pet.canvas.setAttribute("aria-label", name);
    const savedCat = gachaState?.cats.find((cat) => cat.id === pet.id);
    if (savedCat) savedCat.profile = profile;
    gachaDialog.close();
    gachaProfilePetId = pet.id;
    openPetProfile(pet);
  } catch (error) {
    gachaStatus.textContent = `Could not save your cat's name: ${error.message}`;
  } finally {
    gachaBusy = false;
    gachaClose.disabled = false;
    gachaEdit.disabled = false;
    gachaCatName.disabled = false;
    renderCanCount();
  }
});

async function initializeCatLibrary() {
  try {
    const archives = await loadInitialArchives();
    savedArchives.push(...archives.sort((left, right) => left.createdAt - right.createdAt));
    renderSavedArchives();
    gachaState = await readGachaState();
    renderCanCount();
  } catch (error) {
    showError("archive", `Could not load the saved cats: ${error.message}`);
    openWelcomeWizard(`Could not load the saved cats: ${error.message} Add a ZIP from Admin Settings to continue.`);
    return;
  }

  let welcomeState;
  try {
    welcomeState = getWelcomeState();
  } catch (error) {
    openWelcomeWizard(`Could not read the saved welcome setup: ${error.message}`);
    return;
  }

  if (!welcomeState) {
    openWelcomeWizard();
    return;
  }

  if (gachaState.welcomeGiftClaimed === undefined) {
    try {
      gachaState = await updateGachaState((state) => state.welcomeGiftClaimed === undefined
        ? { ...state, welcomeGiftClaimed: true, welcomeGiftPending: false }
        : state);
      renderCanCount();
    } catch (error) {
      canError.textContent = `Could not preserve first-login gift status: ${error.message}`;
    }
  }

  if (welcomeState.archiveId !== null) {
    const archive = savedArchives.find((savedArchive) => savedArchive.id === welcomeState.archiveId);
    if (!archive) {
      let message = "Your saved kitty is no longer available. Choose a new cat to continue.";
      try {
        localStorage.removeItem(welcomeStorageKey);
      } catch (error) {
        message += ` Setup data could not be reset: ${error.message}`;
      }
      openWelcomeWizard(message);
      return;
    }

    archive.profile = getPetProfile(archive.profile, getArchiveDefaultName(archive));
    try {
      const pet = await activateArchive(archive, true);
      if (!pet) throw new Error("The saved cat could not be started.");
    } catch (error) {
      try {
        localStorage.removeItem(welcomeStorageKey);
      } catch (storageError) {
        showError("archive", `Could not reset the welcome setup: ${storageError.message}`);
      }
      openWelcomeWizard(`Could not start your saved kitty: ${error.message}`);
      return;
    }
  }

  for (const cat of gachaState.cats) {
    const pet = await activateArchive(cat, false);
    if (!pet) {
      showError("archive", `Could not restore drawn cat ${cat.name}. Check its saved animation data.`);
    }
    if (pets.length) startPetAnimationLoop();
  }
  showWelcomeGift();
}

initializeSpentTimeControl(petAge);
initializeSpentTimeControl(welcomeAge);
initializeWelcomeWizard();
focusDeviceButton.addEventListener("click", openFocusDialog);
focusDialogCloseButton.addEventListener("click", () => focusDialog.close());
focusCatPrevious.addEventListener("click", () => changeFocusPet(-1));
focusCatNext.addEventListener("click", () => changeFocusPet(1));
focusToggle.addEventListener("click", () => { void toggleFocusTimer(); });
focusDialog.addEventListener("cancel", (event) => {
  if (focusSaveInProgress) event.preventDefault();
});
focusDialog.addEventListener("close", clearFocusPetPreview);
document.addEventListener("visibilitychange", () => {
  if (!document.hidden && focusSession?.isRunning) refreshFocusTimer();
});
void loadLofiStations();
renderSavedArchives();
void initializeCatLibrary();
