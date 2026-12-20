const local = location.protocol === 'file:';
document.querySelector('#year').textContent = new Date().getFullYear();
if (!local) document.querySelector('#name').textContent = location.hostname;
document.querySelector('button').onclick = async () => {
  const message = document.querySelector('[role=status]');
  if (local) {
    message.textContent = 'Ссылка появится после публикации сайта.';
    return;
  }
  try {
    await navigator.clipboard.writeText(location.origin + '/');
    message.textContent = 'Ссылка скопирована';
  } catch {
    message.textContent = location.origin + '/';
  }
};
