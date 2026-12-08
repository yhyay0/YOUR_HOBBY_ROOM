const roomHoverSound = new Audio("sounds/hover.mp3");
roomHoverSound.preload = "auto";
let roomHoverSoundError = "";
const catPickupSound = new Audio("sounds/cat pick up.mp3");
catPickupSound.preload = "auto";
let catPickupSoundError = "";

function playCatPickupSound() {
  catPickupSound.currentTime = 0;
  catPickupSound.play().then(() => {
    catPickupSoundError = "";
  }).catch((error) => {
    const message = error.name === "NotAllowedError"
      ? "Cat pickup sound is blocked until you interact with the page."
      : `Could not play cat pickup sound: ${error.message}`;
    if (catPickupSoundError !== message) console.warn(message);
    catPickupSoundError = message;
  });
}

function playRoomSound() {
  roomHoverSound.currentTime = 0;
  roomHoverSound.play().then(() => {
    roomHoverSoundError = "";
  }).catch((error) => {
    const message = error.name === "NotAllowedError"
      ? "Interaction sound is blocked until you interact with the page."
      : `Could not play interaction sound: ${error.message}`;
    if (roomHoverSoundError !== message) console.warn(message);
    roomHoverSoundError = message;
  });
}

function playRoomHoverSound(event) {
  if (event.pointerType === "touch" || document.querySelector("dialog[open]")) return;
  playRoomSound();
}

function isSoundButton(target) {
  if (!(target instanceof Element) || target.closest("#pet-container, #lofi-player, #lofi-show-player")) return false;
  const button = target.closest('button, input[type="button"], input[type="submit"], input[type="reset"], input[type="file"], [role="button"]');
  return Boolean(button && !button.matches(":disabled") && button.getAttribute("aria-disabled") !== "true");
}

document.addEventListener("click", (event) => {
  if (event.isTrusted && isSoundButton(event.target)) playRoomSound();
}, true);

document.addEventListener("keydown", (event) => {
  if (!event.isTrusted || event.repeat || !["Enter", " "].includes(event.key)) return;
  const target = event.target;
  if (target instanceof Element && target.closest(".room-step[role='button']") && isSoundButton(target)) {
    playRoomSound();
  }
}, true);

document.querySelectorAll(".room-frame, .room-step, .room-link, .gacha-machine, .focus-device-button, .admin-settings-open")
  .forEach((element) => element.addEventListener("pointerenter", playRoomHoverSound));