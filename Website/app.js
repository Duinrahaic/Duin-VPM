const listingUrl = document.body.dataset.listingUrl;
const addRepoUrl = `vcc://vpm/addRepo?url=${encodeURIComponent(listingUrl)}`;

document.querySelectorAll('[data-add-to-vcc]').forEach((button) => {
  button.addEventListener('click', () => window.location.assign(addRepoUrl));
});

document.querySelectorAll('[data-copy]').forEach((button) => {
  button.addEventListener('click', async () => {
    await navigator.clipboard.writeText(listingUrl);
    button.classList.add('copied');
    setTimeout(() => button.classList.remove('copied'), 1600);
  });
});

const helpDialog = document.getElementById('help-dialog');
document.querySelectorAll('[data-open-help]').forEach((button) => {
  button.addEventListener('click', () => helpDialog.showModal());
});

const detailsDialog = document.getElementById('details-dialog');
const detailsContent = document.getElementById('details-content');
const detailsDownload = document.getElementById('details-download');
document.querySelectorAll('[data-open-details]').forEach((button) => {
  button.addEventListener('click', () => {
    const row = button.closest('.package-row');
    detailsContent.replaceChildren(row.querySelector('.package-details').content.cloneNode(true));
    detailsContent.querySelector('h3').id = 'details-title';
    detailsDownload.href = row.querySelector('a[download]').href;
    detailsDialog.showModal();
  });
});

document.querySelectorAll('dialog').forEach((dialog) => {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
});
