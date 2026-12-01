// Session 08 — what you build in class, and the exercise.

console.log("make.js running");

let songs = [
  { id: 1, title: "Blue", plays: 12, isFavourite: true },
  { id: 2, title: "Rush", plays: 40, isFavourite: false },
  { id: 3, title: "Home", plays: 3, isFavourite: false },
];

const songList = document.getElementById("song-list");

const summary = document.querySelector("#summary");

const songTitle = document.getElementById("song-title");

const playsInput = document.getElementById("song-plays");

const songform = document.getElementById("song-form");


function addSong(title, plays) {
  const newSong = {
    id: Date.now(),
    title,
    plays,
    isFavourite: false,
  };
  
  songs.push(newSong);
  render ();
}

// Check Favorite
function isFavourite({isFavourite}) {
  return isFavourite;
}

// Toggle Favorite
function toggleFavourite(id) {
  songs = songs.map((song) => {
    if(song.id === id) {
      song.isFavourite = !song.isFavourite;
    }
  });

  render();
}

// Delete Function
function deleteSong(id) {
  songs = songs.filter((song) => song.id !== id);
  render();
}

// Create Song Element
function createSongElem() {
  
}

// Render
function render() {
  
}