const screens = {
  welcome: document.querySelector("#welcome"),
  name: document.querySelector("#name-screen"),
  home: document.querySelector("#home-screen"),
};

const nameInput = document.querySelector("#visitor-name");
const nameError = document.querySelector("#name-error");
const greeting = document.querySelector("#visitor-greeting");
const nameForm = document.querySelector("#name-form");

function showScreen(nextScreen) {
  for (const [screenName, element] of Object.entries(screens)) {
    const isActive = screenName === nextScreen;
    element.classList.toggle("screen--hidden", !isActive);
    element.classList.toggle("screen--active", isActive);
    element.inert = !isActive;
    element.setAttribute("aria-hidden", String(!isActive));
  }

  if (nextScreen === "name") {
    nameInput.focus();
  }
}

function startOver() {
  sessionStorage.removeItem("mazzaroth-visitor-name");
  nameInput.value = "";
  nameError.textContent = "";
  showScreen("welcome");
}

document.querySelector("#begin-button").addEventListener("click", () => {
  showScreen("name");
});

document.querySelector("#back-button").addEventListener("click", () => {
  showScreen("welcome");
});

document.querySelector("#change-name-button").addEventListener("click", startOver);

nameForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const name = nameInput.value.trim();

  if (!name) {
    nameError.textContent = "Please enter a name to continue.";
    nameInput.focus();
    return;
  }

  sessionStorage.setItem("mazzaroth-visitor-name", name);
  greeting.textContent = name;
  nameError.textContent = "";
  showScreen("home");
});

nameInput.addEventListener("input", () => {
  if (nameInput.value.trim()) {
    nameError.textContent = "";
  }
});

const savedName = sessionStorage.getItem("mazzaroth-visitor-name");
if (savedName) {
  greeting.textContent = savedName;
  showScreen("home");
} else {
  for (const [screenName, element] of Object.entries(screens)) {
    element.setAttribute("aria-hidden", String(screenName !== "welcome"));
  }
}
