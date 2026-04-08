function handleClick(name) {
  if (name === "सूचना") {
    document.querySelector(".header").style.display = "none";
    document.querySelector(".footer").style.display = "none";
    document.querySelector(".content").style.display = "none";

    document.getElementById("suchnaScreen").style.display = "block";
  }
}

function goBack() {
  document.querySelector(".header").style.display = "block";
  document.querySelector(".footer").style.display = "block";
  document.querySelector(".content").style.display = "block";

  document.getElementById("suchnaScreen").style.display = "none";
}