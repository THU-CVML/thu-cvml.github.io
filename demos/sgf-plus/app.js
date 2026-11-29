function renderResults() {
  const select = document.getElementById('result-setting');
  const body = document.getElementById('results-body');
  if (!select || !body) return;
  const values = RESULTS[Number(select.value)];
  const best = values[0].map((_, j) => Math.max(...values.map(r => r[j])));
  body.replaceChildren();
  ['SF', 'SGF', 'SGF+ (Ours)'].forEach((name, i) => {
    const tr = document.createElement('tr');
    const label = document.createElement('td');
    label.textContent = name;
    tr.append(label);
    values[i].forEach((v, j) => {
      const td = document.createElement('td');
      td.textContent = v.toFixed(2);
      if (v === best[j]) td.className = 'best';
      tr.append(td);
    });
    body.append(tr);
  });
}

const resultSetting = document.getElementById('result-setting');
if (resultSetting) {
  resultSetting.addEventListener('change', renderResults);
  renderResults();
}

const copyCitation = document.getElementById('copy-citation');
if (copyCitation) {
  copyCitation.addEventListener('click', async () => {
    const status = document.getElementById('citation-status');
    const bibtex = document.getElementById('bibtex');
    try {
      await navigator.clipboard.writeText(bibtex ? bibtex.textContent : '');
      if (status) status.textContent = 'BibTeX copied.';
    } catch {
      if (status) status.textContent = 'Select the BibTeX text to copy it, or download the .bib file.';
    }
  });
}
