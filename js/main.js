// TasteLondon - simple JavaScript
// Part 1: full screen menu  |  Part 2: dish search and filters  |  Part 3: booking form


// ---------- Part 1: open and close the navigation ----------
var nav = document.getElementById("main-nav");
var menuButton = document.getElementById("menu-button");
var closeButton = document.getElementById("close-button");

function openNav() {
  nav.hidden = false;
  menuButton.setAttribute("aria-expanded", "true");
  closeButton.focus();
}

function closeNav() {
  nav.hidden = true;
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.focus();
}

menuButton.addEventListener("click", openNav);
closeButton.addEventListener("click", closeNav);

// close the menu after clicking a link, or when pressing Escape
nav.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    closeNav();
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !nav.hidden) {
    closeNav();
  }
});


// ---------- Part 2: search, filter and sort the dishes ----------
var dishGrid = document.getElementById("dish-grid");
var allDishes = Array.from(document.querySelectorAll(".dish"));
var searchBox = document.getElementById("search");
var sortBox = document.getElementById("sort");
var vegButton = document.getElementById("veg-button");
var moreButton = document.getElementById("more-button");
var resultCount = document.getElementById("result-count");
var noResults = document.getElementById("no-results");

var chosenCuisine = "All";
var vegOnly = false;
var showAll = false;   // false = only show our top picks

function updateMenu() {
  var searchText = searchBox.value.trim().toLowerCase();
  var sortChoice = sortBox.value;

  // no search or filters? then we can show just the top picks
  var noFilters = searchText === "" && chosenCuisine === "All" && !vegOnly && sortChoice === "menu";
  var topPicksOnly = noFilters && !showAll;

  // sort a copy of the list
  var dishes = allDishes.slice();
  if (sortChoice === "low") {
    dishes.sort(function (a, b) { return a.dataset.price - b.dataset.price; });
  } else if (sortChoice === "high") {
    dishes.sort(function (a, b) { return b.dataset.price - a.dataset.price; });
  } else if (sortChoice === "name") {
    dishes.sort(function (a, b) { return a.dataset.name.localeCompare(b.dataset.name); });
  }

  // show or hide each dish
  var shown = 0;
  dishes.forEach(function (dish) {
    dishGrid.appendChild(dish);   // puts the dish in the new order

    var matchesCuisine = chosenCuisine === "All" || dish.dataset.cuisine === chosenCuisine;
    var matchesVeg = !vegOnly || dish.dataset.veg === "yes";
    var matchesSearch = searchText === "" || dish.dataset.text.includes(searchText);
    var matchesTop = !topPicksOnly || dish.hasAttribute("data-top");

    var visible = matchesCuisine && matchesVeg && matchesSearch && matchesTop;
    dish.hidden = !visible;
    if (visible) {
      shown++;
    }
  });

  // update the text and buttons
  if (topPicksOnly) {
    resultCount.textContent = "Our top " + shown + " picks";
  } else {
    resultCount.textContent = shown + " of " + allDishes.length + " dishes";
  }
  noResults.hidden = shown > 0;
  moreButton.hidden = !noFilters;
  moreButton.textContent = showAll ? "Show top picks" : "View more";
}

// cuisine buttons (All, Chinese, Japanese ...)
document.querySelectorAll(".cuisine-button").forEach(function (button) {
  button.addEventListener("click", function () {
    chosenCuisine = button.dataset.cuisine;
    document.querySelectorAll(".cuisine-button").forEach(function (other) {
      other.setAttribute("aria-pressed", other === button ? "true" : "false");
    });
    updateMenu();
  });
});

vegButton.addEventListener("click", function () {
  vegOnly = !vegOnly;
  vegButton.setAttribute("aria-pressed", vegOnly);
  updateMenu();
});

moreButton.addEventListener("click", function () {
  showAll = !showAll;
  updateMenu();
});

document.getElementById("clear-button").addEventListener("click", function () {
  searchBox.value = "";
  searchBox.focus();
  updateMenu();
});

searchBox.addEventListener("input", updateMenu);
sortBox.addEventListener("change", updateMenu);

updateMenu();   // run once when the page loads


// ---------- Part 3: booking form ----------
var form = document.getElementById("booking-form");
var dateInput = document.getElementById("date");

// stop people choosing a date in the past
dateInput.min = new Date().toISOString().slice(0, 10);

// shows or clears an error message under a field
function showError(id, message) {
  document.getElementById(id).textContent = message;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();   // stop the page from reloading

  var name = document.getElementById("name").value.trim();
  var date = dateInput.value;
  var time = document.getElementById("time").value;
  var guests = document.getElementById("guests").value;
  var allGood = true;

  if (name.length < 2) {
    showError("name-error", "Please enter your name.");
    allGood = false;
  } else {
    showError("name-error", "");
  }

  if (date === "") {
    showError("date-error", "Please choose a date.");
    allGood = false;
  } else {
    showError("date-error", "");
  }

  if (time === "") {
    showError("time-error", "Please choose a time.");
    allGood = false;
  } else {
    showError("time-error", "");
  }

  if (!allGood) {
    return;
  }

  var message = document.getElementById("success-message");
  message.textContent = "Thanks " + name + "! We have your request for " + guests +
    " guest(s) on " + date + " at " + time + ". We will confirm by email.";
  message.hidden = false;
});
