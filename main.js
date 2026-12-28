// The model in the header: starts assembled, comes apart once, then follows the button.
const stack = document.querySelector('.stack');
const button = document.getElementById('toggle');
const set = (closed) => {
  stack.classList.toggle('closed', closed);
  button.textContent = closed ? 'Take it apart' : 'Put it back together';
};
button.hidden = false;
button.addEventListener('click', () => set(!stack.classList.contains('closed')));
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  set(true);
  setTimeout(() => set(false), 700);
}
// Remove the offline cache left by the previous version of this site.
if ('serviceWorker' in navigator)
  navigator.serviceWorker.getRegistrations().then((r) => r.forEach((x) => x.unregister())).catch(() => {});
