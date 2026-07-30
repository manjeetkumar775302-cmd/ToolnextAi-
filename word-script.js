const text = document.getElementById("text");

const words = document.getElementById("words");
const characters = document.getElementById("characters");
const nospaces = document.getElementById("nospaces");
const sentences = document.getElementById("sentences");
const paragraphs = document.getElementById("paragraphs");

function updateCount() {

    const value = text.value;

    characters.textContent = value.length;

    nospaces.textContent = value.replace(/\s/g, "").length;

    const wordArray = value.trim().match(/\S+/g);
    words.textContent = wordArray ? wordArray.length : 0;

    const sentenceArray = value.match(/[^.!?]+[.!?]+/g);
    sentences.textContent = sentenceArray ? sentenceArray.length : (value.trim() ? 1 : 0);

    
    const paragraphArray = value
  .trim()
  .split(/\n\s*\n/)
  .filter(p => p.trim() !== "");

paragraphs.textContent = value.trim() ? paragraphArray.length : 0;
}


text.addEventListener("input", updateCount);

document.getElementById("clear").addEventListener("click", () => {
    text.value = "";
    updateCount();
});


updateCount();