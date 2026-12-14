(() => {
  const openButton = document.querySelector('#openInvite');
  const envelope = document.querySelector('.envelope-scene');
  const letter = document.querySelector('#invitation');

  const setEnvelopeOpen = (opened, shouldScroll = false) => {
    envelope?.classList.toggle('is-open', opened);
    openButton?.setAttribute('aria-expanded', String(opened));
    if (openButton) openButton.innerHTML = opened
      ? '<span class="button-icon" aria-hidden="true">↓</span> Шақыруды көру'
      : '<span class="button-icon" aria-hidden="true">✦</span> Шақыруды ашу';
    if (opened) startMusic();
    if (shouldScroll && opened) window.setTimeout(() => letter.scrollIntoView({ behavior: 'smooth', block: 'start' }), 420);
  };

  openButton?.addEventListener('click', () => {
    if (envelope.classList.contains('is-open')) {
      startMusic();
      letter.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      setEnvelopeOpen(true, true);
    }
  });
  window.setTimeout(() => setEnvelopeOpen(true), 850);

  const music = document.querySelector('#invitationMusic');
  const musicButton = document.querySelector('#musicToggle');
  const musicLabel = musicButton?.querySelector('.music-label');
  let musicStarted = false;
  const startMusic = async () => {
    if (!music || musicStarted) return false;
    try {
      await music.play();
      musicStarted = true;
      musicButton?.classList.add('is-playing');
      musicButton?.setAttribute('aria-pressed', 'true');
      musicButton?.setAttribute('aria-label', 'Музыканы тоқтату');
      if (musicLabel) musicLabel.textContent = 'Музыка ойнап тұр';
      return true;
    } catch {
      return false;
    }
  };
  window.setTimeout(() => {
    if (music?.paused && musicLabel) musicLabel.textContent = 'Ашу кезінде музыка қосылады';
  }, 1200);
  const startOnFirstGesture = event => {
    if (event.target.closest?.('#musicToggle') || musicStarted) return;
    startMusic();
    document.removeEventListener('pointerdown', startOnFirstGesture, true);
    document.removeEventListener('keydown', startOnFirstGesture, true);
  };
  document.addEventListener('pointerdown', startOnFirstGesture, true);
  document.addEventListener('keydown', startOnFirstGesture, true);
  musicButton?.addEventListener('click', async () => {
    if (!music) return;
    if (music.paused) {
      const playing = await startMusic();
      if (!playing) {
        if (musicLabel) musicLabel.textContent = 'Музыка қолжетімсіз';
        musicButton.setAttribute('aria-label', 'Музыканы ойнату мүмкін болмады');
      }
    } else {
      music.pause();
      musicStarted = false;
      musicButton.classList.remove('is-playing');
      musicButton.setAttribute('aria-pressed', 'false');
      musicButton.setAttribute('aria-label', 'Музыканы қосу');
      if (musicLabel) musicLabel.textContent = 'Музыканы қосу';
    }
  });
  music?.addEventListener('ended', () => {
    musicStarted = false;
    musicButton?.classList.remove('is-playing');
    musicButton?.setAttribute('aria-pressed', 'false');
  });

  const ambientField = document.querySelector('.ambient-field');
  if (ambientField && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const petalCount = window.matchMedia('(max-width: 620px)').matches ? 7 : 13;
    for (let i = 0; i < petalCount; i += 1) {
      const petal = document.createElement('span');
      petal.className = 'ambient-petal';
      petal.style.setProperty('--left', `${Math.round(Math.random() * 96)}%`);
      petal.style.setProperty('--size', `${5 + Math.round(Math.random() * 8)}px`);
      petal.style.setProperty('--duration', `${13 + Math.random() * 13}s`);
      petal.style.setProperty('--delay', `${-Math.random() * 24}s`);
      petal.style.setProperty('--sway', `${Math.round((Math.random() - .5) * 160)}px`);
      ambientField.append(petal);
    }
  }

  const celebration = new Date('2027-01-30T18:00:00+05:00').getTime();
  const parts = {
    days: document.querySelector('[data-unit="days"]'),
    hours: document.querySelector('[data-unit="hours"]'),
    minutes: document.querySelector('[data-unit="minutes"]'),
    seconds: document.querySelector('[data-unit="seconds"]'),
  };

  const updateCountdown = () => {
    let remaining = celebration - Date.now();
    if (remaining <= 0) {
      for (const value of Object.values(parts)) if (value) value.textContent = '0';
      return;
    }
    const days = Math.floor(remaining / 86_400_000);
    remaining %= 86_400_000;
    const hours = Math.floor(remaining / 3_600_000);
    remaining %= 3_600_000;
    const minutes = Math.floor(remaining / 60_000);
    const seconds = Math.floor((remaining % 60_000) / 1_000);
    if (parts.days) parts.days.textContent = String(days).padStart(2, '0');
    if (parts.hours) parts.hours.textContent = String(hours).padStart(2, '0');
    if (parts.minutes) parts.minutes.textContent = String(minutes).padStart(2, '0');
    if (parts.seconds) parts.seconds.textContent = String(seconds).padStart(2, '0');
  };
  updateCountdown();
  window.setInterval(updateCountdown, 1000);

  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver((entries, currentObserver) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          currentObserver.unobserve(entry.target);
        }
      }
    }, { threshold: 0.13 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  const guestCount = document.querySelector('#guestCount');
  const guestCountWrap = document.querySelector('.guest-count-wrap');
  const guestCountLabel = document.querySelector('.guest-count-label');
  const syncGuestCount = () => {
    const attendance = document.querySelector('input[name="attendance"]:checked')?.value;
    const disabled = attendance === 'Өкінішке орай, келе алмаймын';
    if (guestCount) guestCount.disabled = disabled;
    guestCountWrap?.classList.toggle('is-disabled', disabled);
    if (guestCountLabel) guestCountLabel.textContent = disabled ? 'Қонақтар саны (қатыспаймын)' : 'Қонақтар саны';
  };
  document.querySelectorAll('input[name="attendance"]').forEach(input => input.addEventListener('change', syncGuestCount));
  syncGuestCount();

  document.querySelector('#rsvpForm')?.addEventListener('submit', event => {
    event.preventDefault();
    const form = event.currentTarget;
    const name = form.elements.name.value.trim();
    const attendance = form.elements.attendance.value;
    const count = attendance === 'Өкінішке орай, келе алмаймын' ? '0' : form.elements.guests.value;
    const message = `Сәлеметсіз бе! Қарлығаш анамыздың 70 жас мерейтойына қатысты жауап: ${attendance}. Қонақтың аты: ${name}. Қонақтар саны: ${count}.`;
    const whatsapp = `https://wa.me/77073068387?text=${encodeURIComponent(message)}`;
    window.open(whatsapp, '_blank', 'noopener,noreferrer');
  });
})();
