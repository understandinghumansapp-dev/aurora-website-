// Early-Access & ClearSay Form Handling (Aurora API + Netlify Forms Fallback, Null-Safe)
(function () {
    function handleSignupSubmit(e) {
        const form = e.currentTarget;
        e.preventDefault();

        const nameEl = form.querySelector('input[name="name"]');
        const emailEl = form.querySelector('input[name="email"], input[type="email"]');
        const interestEl = form.querySelector('select[name="interest"]');
        const formNameEl = form.querySelector('input[name="form-name"]');

        const name = nameEl ? nameEl.value.trim() : '';
        const email = emailEl ? emailEl.value.trim() : '';
        const interest = interestEl ? interestEl.value : '';
        const formName = (formNameEl && formNameEl.value) || form.getAttribute('name') || 'early-access';

        const payload = { name: name, email: email, interest: interest || formName, form_name: formName };

        let errEl = form.querySelector('.cs-signup-error');
        if (!errEl) {
            errEl = document.createElement('p');
            errEl.className = 'cs-signup-error';
            errEl.style.cssText = 'display:none;color:#f87171;font-size:0.9rem;margin-top:8px;';
            form.appendChild(errEl);
        }
        errEl.style.display = 'none';

        fetch('/api/clearplus/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        }).then(function (res) {
            if (!res.ok) {
                errEl.textContent = 'Unable to submit signup right now (HTTP ' + res.status + '). Please try again.';
                errEl.style.display = 'block';
                return null;
            }
            return res.json().then(function () {
                form.style.display = 'none';
                const successEl = document.getElementById('cs-success') ||
                    document.getElementById('success-msg') ||
                    (form.parentElement && form.parentElement.querySelector('.success-msg, [data-signup-success]'));
                if (successEl) {
                    successEl.classList.remove('hidden');
                    successEl.style.display = 'block';
                }
            });
        }).catch(function () {
            errEl.textContent = 'Network error while submitting signup. Please check your connection and try again.';
            errEl.style.display = 'block';
        });
    }

    const forms = document.querySelectorAll('#signup-form, #cs-form, form[name="early-access"], form[name="uh-early-access"], form[name="clearsay-access"]');
    forms.forEach(function (f) {
        f.addEventListener('submit', handleSignupSubmit);
    });

    // Smooth scrolling for in-page navigation links
    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');
            if (!href || href === '#') return;
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
})();
