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
// Enquiries are posted to our own endpoint (form-api/), which emails them
// through the GoDaddy Titan mailbox. Set the URL once it is deployed.
const FORM_ENDPOINT = ''; // e.g. 'https://api.nuthantech.in/enquiry'

const form = document.getElementById('contactForm');
const msg = document.getElementById('msg');
const FALLBACK = 'Please call or WhatsApp us on +91 73869 14961.';

form.addEventListener('submit', async function (e) {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    msg.className = '';

    if (!FORM_ENDPOINT) {
        msg.className = 'err';
        msg.textContent = 'The enquiry form is not connected yet. ' + FALLBACK;
        return;
    }

    const data = Object.fromEntries(new FormData(form));

    btn.disabled = true;
    btn.textContent = 'Sending...';

    try {
        const res = await fetch(FORM_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(data)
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
