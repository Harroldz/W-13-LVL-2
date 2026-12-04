// Session 04 — what you build in class, and the exercise.

console.log("make.js running");

// > Model data from something you care about — a playlist, a menu, a football squad, a reading list. 


// > 1. An **array of at least 3 objects**. Each object has at least 3 properties, including **one number and one boolean**

// > 2. At least one object has **an array inside it** — tags, ingredients, positions

// > 3. **Two functions** that each take one object and **return** something

// > 4. Call them on items by index — `songs[0]`, `songs[2]` — and log the results

// > 5. **A reference test:** make a second variable pointing at one item (`const favourite = songs[0]`), change something through it, then log the original. Explain what happened in a comment

// Stage 1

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

