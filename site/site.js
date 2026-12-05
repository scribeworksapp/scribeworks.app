// Copy buttons on the code boxes. The page works without this file.
for (const button of document.querySelectorAll('.code .cp')) {
  button.hidden = !navigator.clipboard;
  button.addEventListener('click', async () => {
    const pre = button.closest('.code').querySelector('pre');
    const text = [...pre.childNodes].filter((n) => !n.classList || !(n.classList.contains('p') || n.classList.contains('o'))).map((n) => n.textContent).join('').trim();
    await navigator.clipboard.writeText(text);
    const label = button.querySelector('span');
    label.textContent = 'Copied';
    setTimeout(() => { label.textContent = ''; }, 1500);
  });
}
