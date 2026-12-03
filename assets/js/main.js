{
  // Lightbox: click any .shot image to view it large
  const dlg = document.createElement('dialog');
  dlg.className = 'lb';
  dlg.innerHTML = '<button type="button" aria-label="Close">×</button><img alt=""><p></p>';
  document.body.appendChild(dlg);
  const big = dlg.querySelector('img');
  const cap = dlg.querySelector('p');
  document.addEventListener('click', e => {
    const img = e.target.closest('.shot img');
    if (!img) return;
    big.src = img.currentSrc || img.src;
    big.alt = img.alt;
    const fc = img.closest('figure')?.querySelector('figcaption');
    cap.textContent = fc ? fc.textContent : img.alt;
    try { dlg.showModal(); } catch (err) { /* dialog unsupported */ }
  });
  dlg.addEventListener('click', e => { if (e.target === dlg || e.target.tagName === 'BUTTON') dlg.close(); });

  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}
