function openLog() {
  var file = document.querySelector("#log-file").files[0];
  if (!file) {
    return;
  }

  var reader = new FileReader();
  reader.onload = function(e) {
    var contents = e.target.result.replaceAll("\"", "&quot;");

    document.querySelector("form").outerHTML = `<iframe
    srcdoc="${contents}"
></iframe>`;

    document.querySelector(".editor").toggleAttribute("hidden");
  };

  reader.readAsText(file);
}

function removeCategory() {

}

function removeMessage() {

}

function removeBefore() {

}

function removeAfter() {

}

function saveLog() {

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
