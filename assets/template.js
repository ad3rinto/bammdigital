/* Posts the form to Jotform inside a hidden frame so the visitor stays on our page.
   The frame is on another domain, so we can tell that Jotform answered but not what it said.
   Without JavaScript the form still submits normally and Jotform shows its own thank-you page. */
(() => {
  const $ = id => document.getElementById(id);
  const form = $('form'), frame = document.querySelector('iframe[name=jotform]');
  const button = $('send'), error = $('error'), label = button.textContent;
  let waiting = false, timer;

  const ready = () => { waiting = false; clearTimeout(timer); button.disabled = false; button.textContent = label; };

  form.noValidate = true;
  form.target = 'jotform';

  frame.addEventListener('load', () => {
    if (!waiting) return;
    ready();
    $('sent-to').textContent = 'We’re also emailing a download link to ' + $('email').value.trim() + '. If it’s not there in a few minutes, check your spam folder.';
    form.hidden = true;
    $('done').hidden = false;
    $('done').focus();
  });

  form.addEventListener('submit', e => {
    const stop = message => { e.preventDefault(); error.textContent = message; };
    error.textContent = '';
    if (waiting) return e.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test($('email').value.trim())) { stop('Enter an email address like name@example.com.'); $('email').focus(); return; }
    if (!navigator.onLine) return stop('You’re offline. Connect to the internet and try again.');
    waiting = true;
    button.disabled = true;
    button.textContent = 'Sending';
    timer = setTimeout(() => { ready(); error.textContent = 'That took too long. Check your connection and try again.'; }, 25000);
  });
})();
