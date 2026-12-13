// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');

toggle.addEventListener('click', function () {
    const open = menu.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
});

menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', false);
    });
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Contact form -> email
// Enquiries are delivered by Web3Forms (https://web3forms.com) to the email
// address on the NuthanTech Web3Forms account. The access key is public by
// design: it can only send to that address.
const WEB3FORMS_ACCESS_KEY = '40d1f171-50a9-4b96-a6f4-47ebc9b6f01d';

const form = document.getElementById('contactForm');
const msg = document.getElementById('msg');
const FALLBACK = 'Please call or WhatsApp us on +91 73869 14961.';

form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    msg.className = '';

    if (!WEB3FORMS_ACCESS_KEY) {
        msg.className = 'err';
        msg.textContent = 'The enquiry form is not connected yet. ' + FALLBACK;
        return;
    }

    const data = new FormData(form);
    data.append('access_key', WEB3FORMS_ACCESS_KEY);
    data.append('subject', 'Website enquiry: ' + (data.get('interest') || 'Demo request') +
        ' - ' + (data.get('company') || data.get('name')));
    data.append('from_name', 'NuthanTech website');

    btn.disabled = true;
    btn.textContent = 'Sending...';

    try {
        const res = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            headers: { 'Accept': 'application/json' },
            body: data
        });
        const out = await res.json();
        if (!res.ok || !out.success) throw new Error(out.message || 'Send failed');
        msg.textContent = 'Thank you! We have received your request and will contact you shortly.';
        form.reset();
    } catch (err) {
        msg.className = 'err';
        msg.textContent = 'Sorry, your request could not be sent. ' + FALLBACK;
    } finally {
        btn.disabled = false;
        btn.textContent = 'Request demo';
    }
});
