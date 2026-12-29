// Add the registration API endpoint here when it becomes available.
const REGISTRATION_ENDPOINT = '';

// Show the year-end offer through December 31, 2026, in Cairo time.
const fee = document.querySelector('#fee');
const offer = document.querySelector('#offer');
const cairoDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Cairo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
}).format(new Date());
if (cairoDate <= '2026-12-31') {
  fee.textContent = 'EGP 10,000 instead of EGP 12,000 (VAT Included)';
  offer.hidden = false;
}

// Locate the form and its fields for validation and submission.
const form = document.querySelector('#registration-form');
const status = document.querySelector('#form-status');
const fields = [...form.querySelectorAll('input')];
// Show an inline error for each invalid field.
function validate(field) {
  const error = document.getElementById(`${field.id}-error`);
  let message = '';
  if (!field.value.trim()) message = 'This field is required.';
  else if (field.type === 'email' && !field.validity.valid) message = 'Enter a valid email address.';
  else if (field.type === 'tel' && !/^[+\d\s().-]{7,}$/.test(field.value.trim())) message = 'Enter a valid phone number.';
  field.setAttribute('aria-invalid', message ? 'true' : 'false');
  error.textContent = message;
  return !message;
}
// Validate on leaving a field and again when the form is submitted.
fields.forEach(field => field.addEventListener('blur', () => validate(field)));
form.addEventListener('submit', async event => {
  event.preventDefault();
  status.textContent = '';
  const valid = fields.map(validate).every(Boolean);
  if (!valid) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }
  // Do not report success until a real endpoint is configured.
  if (!REGISTRATION_ENDPOINT) {
    status.textContent = 'Registration is not available online yet. Please try again later.';
    return;
  }
  // Send the form as JSON and report the server response.
  const button = form.querySelector('button');
  button.disabled = true;
  try {
    const response = await fetch(REGISTRATION_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(Object.fromEntries(new FormData(form)))
    });
    if (!response.ok) throw new Error('Registration failed');
    form.reset();
    status.textContent = 'Your registration has been submitted.';
  } catch {
    status.textContent = 'Your registration could not be submitted. Please try again.';
  } finally {
    button.disabled = false;
  }
});
