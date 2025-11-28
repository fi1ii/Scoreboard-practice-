let homeEl = document.getElementById("points");
let guestEl = document.getElementById("puntos-visita");

let homeResetEl = document.getElementById("home-reset");
let guestResetEl = document.getElementById("guest-reset");

let homeFaulsEl = document.getElementById ("home-fauls");
let guestFaulsEl = document.getElementById ("guest-fauls");

let homeFaulsResetEl = document.getElementById("home-fauls-reset");
let guestFaulsResetEl = document.getElementById("guest-reset");

let periodsEl = document.getElementById ("periods")



let home = 0;
let guest = 0;
let homeFaulsCount = 0;
let guestFaulsCount = 0;
let periods = 0;

// home points functions
function homePlusOne() {
  home += 1;
  homeEl.textContent = home;
}

function homePlusTwo() {
  home += 2;
  homeEl.textContent = home;
}

function homePlusThree() {
  home += 3;
  homeEl.textContent = home;
}

// guest points funtions 
function guestPlusOne() {
  guest += 1;
  guestEl.textContent = guest;
}

function guestPlusTwo() {
  guest += 2;
  guestEl.textContent = guest;
}

function guestPlusThree() {
  guest += 3;
  guestEl.textContent = guest;
}


// reset functions for scores 
function homeResetScore() {
  home = 0;
  homeEl.textContent = home;  
}

function guestResetScore() {
  guest = 0;
  guestEl.textContent = guest; 
}


// HOME FOULS
function homeFauls() {
  homeFaulsCount += 1;
  homeFaulsEl.textContent = homeFaulsCount;
}

function homeFaulsReset() {
  homeFaulsCount = 0;
  homeFaulsEl.textContent = homeFaulsCount;
}

// GUEST FOULS
function guestFauls() {
  guestFaulsCount += 1;
  guestFaulsEl.textContent = guestFaulsCount;
}

function guestFoulsReset() {
  guestFaulsCount = 0;
  guestFaulsEl.textContent = guestFaulsCount;
}



// periods functions 
function period(){
  periods += 1;
  periodsEl.textContent = periods;
}

function periodReset(){
  periods = 0;
  periodsEl.textContent = periods;
}




























