// Copy buttons on the code boxes, and the video. The page works without this file.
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

// The video is a link to YouTube. A plain click plays it here instead, so YouTube loads only for people who press play.
for (const link of document.querySelectorAll('a[data-video]')) {
  link.addEventListener('click', (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const player = document.createElement('iframe');
    player.src = `https://www.youtube-nocookie.com/embed/${link.dataset.video}?autoplay=1&rel=0`;
    player.title = 'ScribeWorks video';
    player.allow = 'autoplay; encrypted-media; picture-in-picture; fullscreen';
    player.referrerPolicy = 'strict-origin-when-cross-origin';
    player.allowFullscreen = true;
    link.replaceWith(player);
    player.focus();
  });
}
