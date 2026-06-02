let fileName;

function openLog() {
  var file = document.querySelector("#log-file").files[0];
  fileName = file.name;

  var reader = new FileReader();
  reader.onload = function(e) {
    var contents = e.target.result.replaceAll("\"", "&quot;");

    const form = document.querySelector("form");
    form.outerHTML = `<iframe
    srcdoc="${contents}"
></iframe>`;

    document.querySelector(".editor").toggleAttribute("hidden");
  };

  reader.readAsText(file);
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

function removeMessage() {

}

function removeBefore() {

}

function removeAfter() {

}

function saveLog() {
    const iframeDocument = document.querySelector("iframe").contentWindow.document;
    const content = `<!doctype html>\n${iframeDocument.documentElement.outerHTML}`;

    const link = document.createElement("a");
    const file = new Blob([content], { type: 'text/html' });
    link.href = URL.createObjectURL(file);
    link.download = fileName.replace(".html", "-stripped.html");
    link.click();
    URL.revokeObjectURL(link.href);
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
