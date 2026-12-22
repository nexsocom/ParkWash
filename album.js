/* Open a photo full screen. Arrow keys go to the next or previous one. */
const photos = [...document.querySelectorAll('.album-grid button')];
const viewer = document.querySelector('.viewer');
const viewerImg = viewer.querySelector('img');
let current = 0;

function show(i) {
  current = (i + photos.length) % photos.length;
  viewerImg.src = photos[current].dataset.photo;
  viewerImg.alt = photos[current].querySelector('img').alt;
}

photos.forEach((photo, i) => photo.addEventListener('click', () => {
  show(i);
  viewer.showModal();
}));

viewer.addEventListener('click', () => viewer.close());
viewer.addEventListener('keydown', e => {
  if (e.key === 'ArrowRight') show(current + 1);
  if (e.key === 'ArrowLeft') show(current - 1);
});
viewer.addEventListener('close', () => photos[current].focus());
