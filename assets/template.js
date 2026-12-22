/* Checks the address, then lets the form submit normally so the visitor sees Jotform's real answer,
   including any human check. Don't send it through a hidden frame: a failed entry then looks like a success. */
(() => {
  const $ = id => document.getElementById(id);
  const form = $('form'), button = $('send'), error = $('error'), label = button.textContent;
  const reset = () => { button.disabled = false; button.textContent = label; };

  form.noValidate = true;
  form.addEventListener('submit', e => {
    const stop = message => { e.preventDefault(); error.textContent = message; };
    error.textContent = '';
    if (!/^\S+@\S+\.\S+$/.test($('email').value.trim())) { stop('Enter an email address like name@example.com.'); $('email').focus(); return; }
    if (!navigator.onLine) return stop('You’re offline. Connect to the internet and try again.');
    button.disabled = true;
    button.textContent = 'Sending';
  });
  addEventListener('pageshow', reset); // coming back with the Back button
})();
