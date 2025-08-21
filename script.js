function handleInput() {
  const text = document.getElementById("area").value.trim();
  const charCount = text.length;
  const wordCount = text === "" ? 0 : text.split(/\s+/).length;

  // Update display
  document.getElementById("charCount").textContent = charCount;
  document.getElementById("wordCount").textContent = wordCount;

  // Character limit logic
  const charLimitInput = document.getElementById("charLimitInput");
  const charLimitBox = document.getElementById("charLimitBox");
  const charLimit = parseInt(charLimitInput.value);

  if (!isNaN(charLimit) && charCount > charLimit) {
    charLimitBox.classList.add("limit-exceeded");
  } else {
    charLimitBox.classList.remove("limit-exceeded");
  }

  // Word limit logic
  const wordLimitInput = document.getElementById("wordLimitInput");
  const wordLimitBox = document.getElementById("wordLimitBox");
  const wordLimit = parseInt(wordLimitInput.value);

  if (!isNaN(wordLimit) && wordCount > wordLimit) {
    wordLimitBox.classList.add("limit-exceeded");
  } else {
    wordLimitBox.classList.remove("limit-exceeded");
  }
}
