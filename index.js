function createButton(text, id, onClick) {
  const button = document.createElement("button");
  button.textContent = text;
  button.id = id;
  button.addEventListener("click", onClick);
  return button;
}

function createAnchor(text, href, id) {
  const anchor = document.createElement("a");
  anchor.textContent = text;
  anchor.href = href;
  anchor.id = id;
  anchor.target = "_blank";
  return anchor;
}

function showAppropriateElement(isAnchorVisible, anchor, buttonAlert) {
  if (isAnchorVisible) {
    buttonAlert.remove();
    app.prepend(anchor);
  } else {
    anchor.remove();
    app.prepend(buttonAlert);
  }
}

(() => {
  const app = document.getElementById("app");
  const buttonMain = createButton("Main", "main-button", () => {
    isAnchorVisible = !isAnchorVisible;
    showAppropriateElement(isAnchorVisible, anchor, buttonAlert);
  });
  const buttonAlert = createButton("Alert", "alert-button", () => {
    alert("Alert button clicked!");
  });
  const anchor = createAnchor(
    "Google",
    "https://www.google.com",
    "google-link",
  );
  let isAnchorVisible = true;

  showAppropriateElement(isAnchorVisible, anchor, buttonAlert);
  app.appendChild(buttonMain);
})();
