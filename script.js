function getNameFromURL() {
  const params = new URLSearchParams(window.location.search);
  return params.get("name");
}

let personName = "";

window.onload = () => {
  const urlName = getNameFromURL();
  if (urlName) {
    personName = decodeURIComponent(urlName);
    document.getElementById("nameScene").classList.remove("active");
    document.getElementById("scene1").classList.add("active");
    document.getElementById("forName").innerText = "For " + personName + " 🤍";

    setTimeout(() => {
      document.getElementById("scene1").classList.remove("active");
      document.getElementById("scene2").classList.add("active");
    }, 4000);
  }
};

function startStory() {
  personName = document.getElementById("nameInput").value;
  document.getElementById("nameScene").classList.remove("active");
  document.getElementById("scene1").classList.add("active");
  document.getElementById("forName").innerText = "For " + personName + " 🤍";

  setTimeout(() => {
    document.getElementById("scene1").classList.remove("active");
    document.getElementById("scene2").classList.add("active");
  }, 4000);
}

function generateLink() {
  const name = document.getElementById("nameInput").value;
  const link = window.location.origin + window.location.pathname + "?name=" + encodeURIComponent(name);
  navigator.clipboard.writeText(link);
  alert("Link copied!");
}

const messages = [
  () => `Hi ${personName} 💖`,
  () => `${personName}, you are amazing 🌻`,
  () => `Stay strong ${personName} 🌷`,
  () => `You matter ${personName} 🌼`,
  () => `You are loved ${personName} 💐`,
  () => `Always remember this ${personName} 🌺`
];

function openLetter(i) {
  document.getElementById("message").innerText = messages[i]();
  document.getElementById("modal").classList.remove("hidden");
}

function closeLetter() {
  document.getElementById("modal").classList.add("hidden");
}
