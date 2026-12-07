if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const started = new WeakSet();
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (entry.intersectionRatio >= 0.55 && !started.has(video)) {
        started.add(video);
        video.play().catch(() => {});
      } else if (!entry.isIntersecting) {
        video.pause();
      }
    }
  }, {threshold: [0, 0.55]});
  for (const video of document.querySelectorAll('video[data-play]')) observer.observe(video);
}

const copy = document.getElementById('copy-citation');
const copyStatus = document.getElementById('copy-status');
const citation = document.getElementById('bibtex');

function selectCitation() {
  const selection = window.getSelection();
  const range = document.createRange();
  range.selectNodeContents(citation);
  selection.removeAllRanges();
  selection.addRange(range);
}

copy.addEventListener('click', async () => {
  try {
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(citation.textContent);
    } else {
      selectCitation();
      if (!document.execCommand('copy')) {
        throw new Error('Copy is unavailable');
      }
      window.getSelection().removeAllRanges();
    }
    copy.textContent = 'Copied';
    copyStatus.textContent = 'BibTeX copied to clipboard.';
  } catch {
    selectCitation();
    copy.textContent = 'BibTeX selected';
    copyStatus.textContent = 'Press Control+C or Command+C to copy the selected BibTeX.';
  }
  setTimeout(() => { copy.textContent = 'Copy BibTeX'; }, 2600);
});

