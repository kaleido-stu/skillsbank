// Add the registration API endpoint here when it becomes available.
const REGISTRATION_ENDPOINT = '';

// Show the year-end offer through December 31, 2026, in Cairo time.
const fee = document.querySelector('#fee');
const cairoDate = new Intl.DateTimeFormat('en-CA', {
  timeZone: 'Africa/Cairo',
  year: 'numeric',
  month: '2-digit',
  day: '2-digit'
}).format(new Date());
if (cairoDate <= '2026-12-31') {
  fee.textContent = 'EGP 10,000 instead of EGP 12,000 (VAT Included)';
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

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Initialize scroll animations with Animate.css 4 class names.
// Leave content visible without scroll animation when reduced motion is requested.
if (typeof WOW !== 'undefined' && !reducedMotion.matches) {
  const wow = new WOW({ animateClass: 'animate__animated' });
  wow.init();
}

// Slide the first benefit circle right on desktop and down on mobile, then return it.
const benefitCircle = document.querySelector('.benefits__shape--one');
const benefitCard = benefitCircle.closest('.benefits__item');
const mobileLayout = window.matchMedia('(max-width: 600px)');

benefitCard.addEventListener('pointerenter', () => {
  if (reducedMotion.matches || benefitCircle.classList.contains('animate__animated')) {
    return;
  }

  const animation = mobileLayout.matches ? 'animate__slideOutDown' : 'animate__slideOutRight';
  benefitCircle.classList.add('animate__animated', animation);
});

benefitCircle.addEventListener('animationend', (event) => {
  if (event.target !== benefitCircle) {
    return;
  }

  if (event.animationName === 'slideOutRight' || event.animationName === 'slideOutDown') {
    const direction = event.animationName === 'slideOutDown' ? 'Down' : 'Right';
    benefitCircle.classList.remove(`animate__slideOut${direction}`);
    benefitCircle.classList.add(`animate__slideIn${direction}`);
  } else if (event.animationName === 'slideInRight' || event.animationName === 'slideInDown') {
    benefitCircle.classList.remove('animate__animated', 'animate__slideInRight', 'animate__slideInDown');
  }
});

benefitCircle.addEventListener('animationcancel', () => {
  benefitCircle.classList.remove(
    'animate__animated',
    'animate__slideOutRight',
    'animate__slideInRight',
    'animate__slideOutDown',
    'animate__slideInDown'
  );
});

// Swing the second benefit shape when its card is hovered.
const benefitRectangle = document.querySelector('.benefits__shape--two');
const rectangleCard = benefitRectangle.closest('.benefits__item');

rectangleCard.addEventListener('pointerenter', () => {
  if (!reducedMotion.matches) {
    benefitRectangle.classList.add('animate__animated', 'animate__swing');
  }
});

function resetRectangleAnimation(event) {
  if (event.target === benefitRectangle) {
    benefitRectangle.classList.remove('animate__animated', 'animate__swing');
  }
}

benefitRectangle.addEventListener('animationend', resetRectangleAnimation);
benefitRectangle.addEventListener('animationcancel', resetRectangleAnimation);

// Play the hinge animation on the third benefit shape when its card is hovered.
const benefitTriangle = document.querySelector('.benefits__shape--three');
const triangleCard = benefitTriangle.closest('.benefits__item');

triangleCard.addEventListener('pointerenter', () => {
  if (!reducedMotion.matches) {
    benefitTriangle.classList.add('animate__animated', 'animate__hinge');
  }
});

function resetTriangleAnimation(event) {
  if (event.target === benefitTriangle) {
    benefitTriangle.classList.remove('animate__animated', 'animate__hinge');
  }
}

benefitTriangle.addEventListener('animationend', resetTriangleAnimation);
benefitTriangle.addEventListener('animationcancel', resetTriangleAnimation);

// Provide independent controls for the workshop photo and previous-round sliders.
document.querySelectorAll('[data-slider]').forEach((slider) => {
  const slides = Array.from(slider.querySelectorAll('.slider__slide'));
  const count = slider.querySelector('.slider-count');
  let current = 0;

  function showSlide(index) {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, slideIndex) => {
      slide.hidden = slideIndex !== current;
      slide.classList.toggle('is-active', slideIndex === current);
    });
    count.textContent = `${current + 1} / ${slides.length}`;
  }

  slider.querySelector('[data-prev]').addEventListener('click', () => showSlide(current - 1));
  slider.querySelector('[data-next]').addEventListener('click', () => showSlide(current + 1));
});
