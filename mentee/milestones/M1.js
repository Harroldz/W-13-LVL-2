// Task Tracker — console version
//
// This is the PARALLEL to your Expense Tracker. Same structure, different data.
// Read it, run it, then build yours with the same shape.
// Don't copy it line by line: every function name, property and message in yours
// should be about expenses, not tasks.
//
// Design check
// Shape: a list of tasks. Each has a title, whether it's done, and a priority (1 = most urgent).
// Example: { title: "Buy milk", isDone: false, priority: 1 }

// ---------- data ----------

// const tasks = [
//   { title: "Buy milk", isDone: false, priority: 1 },
//   { title: "Call bank", isDone: true, priority: 2 },
//   { title: "Pay rent", isDone: false, priority: 3 }
// ];

// // ---------- functions ----------
// // Each one takes ONE task and RETURNS something. None of them logs.

// function getStatus(task) {
//   // Done first: a finished task shouldn't show as urgent.
//   if (task.isDone) return "Done";
//   if (task.priority === 1) return "Urgent";
//   return "To do";
// }

// function describeTask(task) {
//   return `${task.title}: ${getStatus(task)}`;
// }

// // ---------- output ----------
// // The only console.logs are here, at the edge.

// console.log(describeTask(tasks[0]));
// console.log(describeTask(tasks[1]));
// console.log(describeTask(tasks[2]));

//Stage 1

const artists = [
    {name: "Loathe", albums: 5, isActive: true},
    {name: "Tame Impala", albums: 7, isActive: true},
    {name: "Daft Punk", albums: 10, isActive: false}
];

function getActiveStatus(artist) {
  if (artist.isActive) {
    return "Active";
  }
  return "Retired";
}

function describeArtist(artist) {
  return `${artist.name} has ${artist.albums} albums.`;
}

console.log(describeArtist(artists[0]));
console.log(getActiveStatus(artists[0]));
console.log(describeArtist(artists[2]));
console.log(getActiveStatus(artists[2]));
console.log(getActiveStatus(artists[1]));

// Stage 2

function describeAllArtists(artists) {
  for (const artist of artists) {
    console.log(describeArtist(artist));
  }
}

function getTotalAlbums(artists) {
  let total = 0;

  for (const {albums} of artists) {
    total += albums;
  }

  return total;
}

function getRetiredAlbums(artists) {
  let total = 0;

  for (const artist of artists) {
    if (!artist.isActive) {
      total += artist.albums;
    }
  }

  return total;
}

// Stage 3

function getRetiredArtists(artists) {
  return artists.filter((artist) => !artist.isActive);
}

function getArtistNames(artists) {
  return artists.map((artist) => artist.name);
}

function findArtist(artists, name) {
  return artists.find((artist) => artist.name === name);
}

describeAllArtists(artists);
console.log("Total albums:", getTotalAlbums(artists));
console.log("Retired albums:", getRetiredAlbums(artists));
console.log("Retired artists:", getArtistNames(getRetiredArtists(artists)));
console.log("Artist names:", getArtistNames(artists));

const foundArtist = findArtist(artists, "Loathe");

if (foundArtist) {
  console.log(describeArtist(foundArtist));
} else {
  console.log('No artist called "Loathe"');
}

const missingArtist = findArtist(artists, "Metallica");

if (missingArtist) {
  console.log(describeArtist(missingArtist));
} else {
  console.log('No artist called "Metallica"');
}

