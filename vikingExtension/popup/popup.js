// -------------------------
// TAB SWITCHING
// -------------------------

const tabs = document.querySelectorAll(".tab");

const panels = document.querySelectorAll(".panel");

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));

    panels.forEach((p) => p.classList.remove("active"));

    tab.classList.add("active");

    document.getElementById(tab.dataset.target).classList.add("active");
  });
});

// -------------------------
// WEBSITE TRANSLATION
// -------------------------

document
  .getElementById("translateWebsite")
  .addEventListener("click", async () => {
    const status = document.querySelector(".status");

    status.innerText = "⚔ The ravens carry your command...";

    try {
      let [tab] = await chrome.tabs.query({
        active: true,
        currentWindow: true,
      });

      chrome.tabs.sendMessage(tab.id, {
        action: "translatePage",
      });

      status.innerText = "ᚠ Translation complete!";
    } catch (error) {
      status.innerText = "Rune magic failed.";
    }
  });

// -------------------------
// TEXT TRANSLATION
// -------------------------

document.getElementById("translateText").addEventListener("click", () => {
  const input = document.getElementById("inputText").value;

  const translated = translateToNorse(input);

  document.getElementById("outputText").value = translated;
});

// -------------------------
// LOREM SLIDER
// -------------------------

const slider = document.getElementById("paragraphSlider");

const amount = document.getElementById("paragraphAmount");

slider.addEventListener("input", () => {
  amount.innerText = slider.value;
});

// -------------------------
// LOREM GENERATOR
// -------------------------

document.getElementById("generateLorem").addEventListener("click", () => {
  const paragraphs = slider.value;

  let result = generateLorem(paragraphs);

  navigator.clipboard.writeText(result);

  document.getElementById("loremStatus").innerText =
    "📜 Scroll copied to clipboard!";
});
