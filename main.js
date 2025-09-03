document.addEventListener("DOMContentLoaded", () => {
    const range = document.getElementById("valueRange");
    const bubble = document.getElementById("valueBubble");
  
    const min = Number(range.min);
    const max = Number(range.max);
    let previousValue = Number(range.value);
  
    function updateBubble(val) {
      bubble.textContent = val;
  
      // Position bubble above thumb
      const percent = ((val - min) / (max - min)) * 100;
      bubble.style.left = `calc(${percent}% )`;
  
      // Update slider track color
      range.style.background = `linear-gradient(90deg, var(--accent) ${percent}%, var(--track) ${percent}%)`;
  
      // Animate increase/decrease
      if (val > previousValue) {
        bubble.classList.remove("decrease");
        bubble.classList.add("increase");
      } else if (val < previousValue) {
        bubble.classList.remove("increase");
        bubble.classList.add("decrease");
      }
      setTimeout(() => bubble.classList.remove("increase", "decrease"), 400);
  
      previousValue = val;
    }
  
    // Initial
    updateBubble(Number(range.value));
  
    // On input
    range.addEventListener("input", (e) => {
      updateBubble(Number(e.target.value));
    });
  });
  