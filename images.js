const original = document.getElementById('img');
const container = original.parentElement;
const copies = 700;
const step = 1; // Pixels to move down per copy
for (let i = 1; i <= copies; i++) {
  const clone = original.cloneNode(true);
  clone.id = 'img' + i;
  // Sets top to 50px, 100px, 150px, 200px, 250px
  clone.style.top = (i * step) + 'px';
  container.appendChild(clone);
}
