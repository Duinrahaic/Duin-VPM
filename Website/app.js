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
helpDialog.querySelector('[data-close]').addEventListener('click', () => helpDialog.close());
helpDialog.addEventListener('click', (event) => {
  if (event.target === helpDialog) helpDialog.close();
});
