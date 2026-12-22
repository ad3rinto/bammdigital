/* Sends the form to Jotform's Form Backend and shows the download only once Jotform confirms it saved the entry.
   The key below is a public, write-only key for this one form. The account's private key must never go in this repo.
   Without JavaScript the form posts to its action, Jotform's older form, where a human check may appear. */
(() => {
  const URL = 'https://eu-api.jotform.com/form-backend/submit';
  const KEY = 'fb2_primary.eyJ2ZXJzaW9uIjoxLCJmb3JtX2lkIjoiMjYzNTU0ODcxNDU0MDYxIiwidXNlcm5hbWUiOiJhYWQzcmludG8iLCJ3ZWJzaXRlX2lkIjoiYmFtbWRpZ2l0YWwtdGVtcGxhdGVzIiwiZmllbGRzIjpbeyJuYW1lIjoiZmlyc3RfbmFtZSIsImxhYmVsIjoiRmlyc3QgbmFtZSIsInFpZCI6IjIiLCJ0eXBlIjoidGV4dCIsInJlcXVpcmVkIjpmYWxzZX0seyJuYW1lIjoiZW1haWwiLCJsYWJlbCI6IkVtYWlsIiwicWlkIjoiMyIsInR5cGUiOiJlbWFpbCIsInJlcXVpcmVkIjp0cnVlfSx7Im5hbWUiOiJuZXdfcG9zdHMiLCJsYWJlbCI6Ik5ldyBwb3N0cyIsInFpZCI6IjQiLCJ0eXBlIjoibXVsdGlwbGVfY2hvaWNlIiwicmVxdWlyZWQiOmZhbHNlLCJvcHRpb25zIjpbIkFsc28gZW1haWwgbWUgd2hlbiBhIG5ldyBwb3N0IGlzIG91dCJdfSx7Im5hbWUiOiJ0ZW1wbGF0ZSIsImxhYmVsIjoiVGVtcGxhdGUiLCJxaWQiOiI1IiwidHlwZSI6InRleHQiLCJyZXF1aXJlZCI6ZmFsc2V9XX0.79effb941599ee0e53f6d0fde7e0e90f7a90275cf41dc7a4010a3490b6dc0aa8';
  const NEW_POSTS = 'Also email me when a new post is out'; // must match the option in Jotform exactly
  const $ = id => document.getElementById(id);
  const form = $('form'), button = $('send'), error = $('error'), done = $('done'), label = button.textContent;

  form.noValidate = true;
  form.addEventListener('submit', async e => {
    e.preventDefault();
    if (button.disabled) return;
    const email = $('email').value.trim();
    error.textContent = '';
    if (!/^\S+@\S+\.\S+$/.test(email)) { error.textContent = 'Enter an email address like name@example.com.'; $('email').focus(); return; }
    if (!navigator.onLine) { error.textContent = 'You’re offline. Connect to the internet and try again.'; return; }
    if (form.elements.website.value) return; // filled in by bots only
    button.disabled = true;
    button.textContent = 'Sending';
    try {
      const response = await fetch(URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ submission_key: KEY, data: {
          first_name: $('name').value.trim(),
          email,
          new_posts: $('posts').checked ? [NEW_POSTS] : [],
          template: form.elements.q6_template.value
        } }),
        signal: AbortSignal.timeout(20000)
      });
      const result = await response.json();
      if (result.responseCode !== 200 || result.content?.success !== true) throw new Error('Not saved');
      $('sent-to').textContent = `We’re also emailing a link to ${email}. If it isn’t there in a few minutes, check your spam folder.`;
      form.hidden = true;
      done.hidden = false;
      done.focus();
    } catch {
      error.textContent = 'That didn’t go through. Try again, or email hello@bammdigital.co.uk and we’ll send the template.';
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
})();
