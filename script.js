let fileName;

function openLog() {
  let file = document.querySelector("#log-file").files[0];
  fileName = file.name;

  let reader = new FileReader();
  reader.onload = function(e) {
    const iframeElement = document.createElement("iframe");
    iframeElement.onload = initHoverButtons;
    iframeElement.srcdoc = e.target.result;

    const formElement = document.querySelector("form");
    formElement.before(iframeElement);
    formElement.remove();

    document.querySelector(".editor").toggleAttribute("hidden");
  };

  reader.readAsText(file);
}

function addEmbedStyles() {
    const iframeDocument = document.querySelector("iframe").contentWindow.document;
    let cssLink = document.createElement("link") 
    cssLink.href = "embed.css";
    cssLink.rel = "stylesheet";
    iframeDocument.body.appendChild(cssLink).id = "embed-styles";
}

function removeEmbedStyles() {
    const iframeDocument = document.querySelector("iframe").contentWindow.document;
    iframeDocument.getElementById("embed-styles").remove();
}

function initHoverButtons() {
    const iframeDocument = document.querySelector("iframe").contentWindow.document;
    const allMessages = iframeDocument.querySelectorAll(".ChatMessage");

    for (message of allMessages) {
        message.addEventListener("mouseenter", addButtons);
        message.addEventListener("mouseleave", removeButtons);
    }

    addEmbedStyles();
}

function addButtons() {
    const overlay = document.createElement("div");
    overlay.classList.add("overlay");

    const deleteMsgButton = createButton("🗑️", "Remove message", removeMessage);
    const deleteAboveButton = createButton("⬆", "Remove messages above", removeAbove);
    const deleteBelowButton = createButton("⬇", "Remove messages below", removeBelow);

    this.appendChild(overlay).append(deleteMsgButton, deleteAboveButton, deleteBelowButton);
}

function createButton(icon, tooltipText, eventListener) {
    const button = document.createElement("button");
    const tooltip = document.createElement("div");

    button.classList.add("overlay-button");
    button.append(icon);

    tooltip.append(tooltipText);
    tooltip.role = "tooltip";
    button.appendChild(tooltip);

    button.addEventListener("click", eventListener);

    return button;
}

function removeButtons() {
    this.querySelector(".overlay").remove();
}

function removeCategory() {
    let removeQuery;

    switch(this.id) {
        case "remove-say":
            removeQuery = ".say, .smallyell, .yell";
            break;
        case "remove-emote":
            removeQuery = ".emote, .game-emote, .ChatMessage>i>b";
            break;
        case "remove-ooc":
            removeQuery = ".linkify";
            break;
        case "remove-looc":
            removeQuery = ".prefix";
            break;
        case "remove-combat":
            removeQuery = ".combatprimary, .combatsecondary, .ChatMessage>.danger, .ChatMessage>.red";
            break;
        case "remove-notice":
            removeQuery = ".ChatMessage>.notice, .ChatMessage>.smallnotice, .ChatMessage>.info";
            break;
        case "remove-warning":
            removeQuery = ".ChatMessage>.warning, .ChatMessage>.boldwarning";
            break;
        case "remove-examine":
            removeQuery = ".examine_block, table";
            break;
        case "remove-announce":
            removeQuery = ".adminnotice, .boldannounce, .alert, .notice, [color=\"purple\"]";
            break;
        case "remove-love":
            removeQuery = ".love, .love_low, .love_mid, .love_high, .love_extreme";
            break;
        case "remove-misc":
            removeQuery = ".ChatMessage>.nicegreen, .ChatMessage>.smallgreen, .ChatMessage>.smallred, .ChatMessage>.boldred, .ChatMessage>.blue";
            break;
    }

    const iframeDocument = document.querySelector("iframe").contentWindow.document;
    const removeList = iframeDocument.querySelectorAll(removeQuery);

    for (element of removeList) {
        element.closest(".ChatMessage").remove();
    }
}

function removeMessage(e) {
    this.closest(".ChatMessage").remove();
}

function removeAbove(e) {
    const message = this.closest(".ChatMessage");
    while (message.previousSibling) {
        message.previousSibling.remove();
    }
}

function removeBelow(e) {
    const message = this.closest(".ChatMessage");
    while (message.nextSibling) {
        message.nextSibling.remove();
    }
}

function saveLog() {
    const iframeDocument = document.querySelector("iframe").contentWindow.document;
    removeEmbedStyles();
    const content = `<!doctype html>\n${iframeDocument.documentElement.outerHTML}`;

    const link = document.createElement("a");
    const file = new Blob([content], { type: 'text/html' });
    link.href = URL.createObjectURL(file);
    link.download = fileName.replace(".html", "-stripped.html");
    link.click();
    URL.revokeObjectURL(link.href);

    addEmbedStyles();
}

document.querySelector("#open-log").addEventListener("click", openLog);
const buttons = document.querySelector(".editor").querySelectorAll("button");
for (button of buttons) {
    if (button.id === "save") {
        button.addEventListener("click", saveLog);
    } else {
        button.addEventListener("click", removeCategory);
    }
}
