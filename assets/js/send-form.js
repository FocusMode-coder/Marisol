/* Sends a website form to Marisol's email through Formspree.
   Usage: sendForm(formElement, 'Email subject', function onSuccess() { ... }); */
(function () {
    var ENDPOINT = 'https://formspree.io/f/xkjbrnvb';
    window.sendForm = function (form, subject, onSuccess) {
        var btn = form.querySelector('[type="submit"]');
        var label = btn ? btn.innerHTML : '';
        var err = form.querySelector('.form-send-error');
        if (!err) {
            err = document.createElement('p');
            err.className = 'form-send-error';
            err.setAttribute('role', 'alert');
            err.style.cssText = 'display:none;color:#b3261e;margin-top:1rem;font-size:.95rem;';
            form.appendChild(err);
        }
        err.style.display = 'none';
        if (btn) { btn.disabled = true; btn.innerHTML = 'Sending&hellip;'; }
        var data = new FormData(form);
        data.append('_subject', subject);
        data.append('page', document.title);
        fetch(ENDPOINT, { method: 'POST', body: data, headers: { 'Accept': 'application/json' } })
            .then(function (r) { if (!r.ok) throw new Error('send failed'); onSuccess(); })
            .catch(function () {
                err.innerHTML = 'Sorry, your message didn&#8217;t go through. Please try again, or email me directly.';
                err.style.display = 'block';
            })
            .finally(function () { if (btn) { btn.disabled = false; btn.innerHTML = label; } });
    };
})();
