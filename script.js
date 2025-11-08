// const cameraBtn = document.getElementById("cameraBtn");
// const stopBtn = document.getElementById("stopBtn");
// const musicBtn = document.getElementById("musicBtn");
// const notesBtn = document.getElementById("notesBtn");

// const background = document.getElementById("background-section");
// const camera = document.getElementById("camera-section");
// const notes = document.getElementById("notes-section");

// // 🎥 Start camera
// cameraBtn.addEventListener("click", () => {
//   background.classList.add("hidden");
//   notes.classList.add("hidden");
//   camera.classList.remove("hidden");
// });

// // 🛑 Stop camera
// stopBtn.addEventListener("click", async () => {
//   await fetch("/stop_camera");
//   camera.classList.add("hidden");
//   background.classList.remove("hidden");
// });

// // 🎵 Random music
// musicBtn.addEventListener("click", () => {
//   const sounds = [
//     "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
//     "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
//     "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
//   ];
//   const random = sounds[Math.floor(Math.random() * sounds.length)];
//   new Audio(random).play();
// });

// // 📝 Notes
// notesBtn.addEventListener("click", () => {
//   background.classList.add("hidden");
//   camera.classList.add("hidden");
//   notes.classList.remove("hidden");
// });

// document.getElementById("addNote").addEventListener("click", () => {
//   const input = document.getElementById("noteInput");
//   const text = input.value.trim();
//   if (text === "") return;

//   const li = document.createElement("li");
//   li.textContent = text;
//   li.addEventListener("click", () => li.remove());

//   document.getElementById("noteList").appendChild(li);
//   input.value = "";
// });


function openKaggle() {
  window.open("https://www.kaggle.com/jonathanoheix/face-expression-recognition-dataset", "_blank")
}