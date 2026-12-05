const form = document.getElementById('contactForm');
const status = document.getElementById('status');
form.addEventListener('submit', async e => {
  e.preventDefault();
  status.textContent = 'Sending…';
  const data = Object.fromEntries(new FormData(form));
  try {
    const res = await fetch('/api/send', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      body: JSON.stringify({ name: data.name, email: data.email, message: data.message })
    });
    const json = await res.json();
    status.textContent = json.success ? '✅ Message sent!' : '❌ Error sending message.';
    if (json.success) form.reset();
  } catch (err) {
    status.textContent = '❌ Network error.';
  }
});
