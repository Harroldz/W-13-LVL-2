// # Session 07 — exercise

// _Due before the next session._

// ### 1. M2 — start it

// Read the brief. Get as far as the render pattern.

// ### 2. Modify

// > Take your Make page and add a **broken** version of each of these, one at a time. For each: write down the exact error message (or what the page does), then fix it.
// >
// > 1. Misspell the id in your selector
// > 2. Delete the `return` from your component function
// > 3. Delete the clearing line from `render`, and call `render()` twice at the bottom
// >
// > Post the three error messages in #lvl-2-homework-or-exercise-subm.

// **Why:** they'll hit all three for real in M2. Meeting them deliberately, with a working page to go back to, makes them recognisable rather than frightening.

// ---

// **Submit in `#lvl-2-homework-or-exercise-subm` before the next session.**

// Stuck? _"I got stuck at \_\_\_ and here's what I tried"_ is a great question — post it.

// 1. const summary = document.getElementById("summery"); 
// resulted in the selector returning null because there is no HTML element with that ID.

// 2. function createSongElement({ title, plays, isFavourite }) {
//   const songElement = document.createElement("li");
//   songElement.textContent = `${title} - ${plays} plays`;

//   if (isFavourite) {
//     songElement.classList.add("favourite");
//   }

//   return songElement; (I deleted this line)
// }

// once return was deleted, it resulted in Failed to execute 'append' on 'Element': parameter 1 is not of type 'Node'. 

// 3. function renderSongs() {
 // songContainer.textContent = "";

  // Rest of function
//}

// once I deleted songContainer.textContent = ""; it lead to this being the result 

// Instead of displaying three songs, this was the output:
// - Blue
// - Rush
// - Home
// - Blue
// - Rush
// - Home

