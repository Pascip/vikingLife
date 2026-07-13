function translatePage() {
  if (document.body.dataset.norseTranslated) {
    return;
  }

  document.body.dataset.norseTranslated = "true";

  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);

  let node;

  while ((node = walker.nextNode())) {
    let text = node.nodeValue.trim();

    if (!text) {
      continue;
    }

    node.nodeValue = translateToNorse(text);
  }

  translateInputs();

}

function translateInputs() {
  const inputs = document.querySelectorAll("input, textarea");

  inputs.forEach((input) => {
    if (input.placeholder) {
      input.placeholder = translateToNorse(input.placeholder);
    }

    if (input.value) {
      input.value = translateToNorse(input.value);
    }
  });
}

chrome.runtime.onMessage.addListener((message) => {
  if (message.action === "translatePage") {
    translatePage();
  }
});
