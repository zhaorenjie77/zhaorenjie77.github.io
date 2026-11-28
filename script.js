const videos = [...document.querySelectorAll('video')];
const toggle = document.querySelector('#video-toggle');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let playing = !reduceMotion;
if (reduceMotion) videos.forEach(video => video.pause());
function updateToggle() {
  toggle.textContent = playing ? 'Pause' : 'Play';
  toggle.setAttribute('aria-label', playing ? 'Pause project videos' : 'Play project videos');
}
updateToggle();
toggle.addEventListener('click', async () => {
  playing = !playing;
  if (playing) {
    const results = await Promise.allSettled(videos.map(video => video.play()));
    playing = results.some(result => result.status === 'fulfilled');
  } else videos.forEach(video => video.pause());
  updateToggle();
});
document.querySelector('#copy-email').addEventListener('click', async () => {
  const status = document.querySelector('#copy-status');
  try {
    await navigator.clipboard.writeText('zhaorenjie77@gmail.com');
    status.textContent = 'Email address copied.';
  } catch {
    status.textContent = 'Email address: zhaorenjie77@gmail.com';
  }
});
