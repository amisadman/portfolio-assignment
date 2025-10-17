const textArray = ["App Developer", "Software Engineer", "Problem Solver"];
const typingText = document.getElementById("typing-text");
let index = 0;
let charIndex = 0;
let deleting = false;

const type = () => {
  const current = textArray[index];
  if (!deleting && charIndex < current.length) {
    typingText.textContent = current.substring(0, charIndex + 1);
    charIndex++;
    setTimeout(type, 100);
  } else if (deleting && charIndex > 0) {
    typingText.textContent = current.substring(0, charIndex - 1);
    charIndex--;
    setTimeout(type, 50);
  } else if (!deleting && charIndex === current.length) {
    deleting = true;
    setTimeout(type, 1200);
  } else if (deleting && charIndex === 0) {
    deleting = false;
    index = (index + 1) % textArray.length;
    setTimeout(type, 200);
  }
};
type();
