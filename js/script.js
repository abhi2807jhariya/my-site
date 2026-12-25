const contactLinks = { email: '', linkedin: '', github: '' };
document.addEventListener('DOMContentLoaded', () => {
  const topbar = document.querySelector('.topbar');
  const updateTopbar = () => topbar.classList.toggle('scrolled', window.scrollY > 24);
  updateTopbar();
  window.addEventListener('scroll', updateTopbar, { passive: true });
  const typewrite = document.querySelector('#heroTypewrite');
  if (typewrite) {
    const phrases = JSON.parse(typewrite.dataset.type || '[]');
    const period = Number(typewrite.dataset.period) || 2000;
    let phraseIndex = 0, charIndex = 0, deleting = false;
    const renderType = () => {
      const phrase = phrases[phraseIndex] || '';
      const visible = phrase.slice(0, charIndex);
      const split = visible.indexOf(' ');
      typewrite.innerHTML = split < 0
        ? `<span class="typing-primary">${visible}</span>`
        : `<span class="typing-primary">${visible.slice(0, split)}</span> <span class="typing-accent">${visible.slice(split + 1)}</span>`;
      const delay = deleting ? 45 : 95;
      if (!deleting && charIndex === phrase.length) { deleting = true; setTimeout(renderType, period); return; }
      if (deleting && charIndex === 0) { deleting = false; phraseIndex = (phraseIndex + 1) % phrases.length; setTimeout(renderType, 350); return; }
      charIndex += deleting ? -1 : 1;
      setTimeout(renderType, delay);
    };
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { typewrite.textContent = phrases[0] || 'Frontend Developer'; }
    else { typewrite.textContent = ''; renderType(); }
  }
  const menu = document.querySelector('#menuToggle'); const nav = document.querySelector('#navMenu');
  menu.addEventListener('click', () => { const open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', open) });
  nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false') }));
  const links = [...nav.querySelectorAll('a')], sections = [...document.querySelectorAll('main section[id]')];
  sections.forEach(s => new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${e.target.id}`)) }), { rootMargin: '-35% 0px -55%' }).observe(s));
  const out = document.querySelector('#contactLinks'); const items = [['email', '✉ Email me', v => `mailto:${v}`], ['linkedin', 'in LinkedIn', v => v], ['github', '⌘ GitHub', v => v]].filter(([k]) => contactLinks[k]); if (out) out.innerHTML = items.map(([k, label, fn]) => `<a class="contact-link" href="${fn(contactLinks[k])}" target="_blank" rel="noreferrer">${label} ↗</a>`).join('');
  document.querySelector('#year').textContent = new Date().getFullYear();
  const form = document.querySelector('#contactForm');
  if (form) form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const message = String(data.get('message') || '').trim();
    const note = document.querySelector('#formNote');
    const submit = form.querySelector('button[type="submit"]');
    const submitMarkup = submit ? submit.innerHTML : '';
    if (submit) {
      submit.disabled = true;
      submit.classList.add('is-sending');
      submit.setAttribute('aria-busy', 'true');
      submit.innerHTML = '<i class="fa-solid fa-spinner fa-spin" aria-hidden="true"></i><span>Sending...</span>';
    }
    if (note) note.textContent = 'Sending your message...';
    try {
      const response = await fetch('https://formsubmit.co/ajax/ajhariya097@gmail.com', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ _subject: `Portfolio enquiry from ${name}`, name, email, message, _template: 'table', _captcha: false })
      });
      if (!response.ok) throw new Error('Message could not be sent');
      form.reset();
      if (note) note.textContent = 'Thanks! Your message has been sent successfully.';
    } catch (error) {
      if (note) note.textContent = 'Message send faild.please try again later.';
    } finally {
      if (submit) {
        submit.disabled = false;
        submit.classList.remove('is-sending');
        submit.removeAttribute('aria-busy');
        submit.innerHTML = submitMarkup;
      }
    }
  });
  if (window.AOS) AOS.init({ duration: 600, easing: 'ease-out', once: true, offset: 70, disable: () => matchMedia('(prefers-reduced-motion: reduce)').matches });
});
