'use strict';
document.body.classList.remove('no-js');

// Progressive enhancement: content and direct email links work without JavaScript.
const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('#main-nav');
const smallScreen = window.matchMedia('(max-width: 960px)');
if (menuButton && navigation) {
  menuButton.hidden = false;
  const closeMenu = () => {
    navigation.classList.remove('is-open');
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.querySelector('span').textContent = 'Menu';
  };
  menuButton.addEventListener('click', () => {
    const expanded = menuButton.getAttribute('aria-expanded') === 'true';
    navigation.classList.toggle('is-open', !expanded);
    menuButton.setAttribute('aria-expanded', String(!expanded));
    menuButton.querySelector('span').textContent = expanded ? 'Menu' : 'Close';
  });
  navigation.addEventListener('click', event => { if (event.target.closest('a')) closeMenu(); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
      closeMenu(); menuButton.focus();
    }
  });
  smallScreen.addEventListener('change', closeMenu);
  document.addEventListener('click', event => {
    if (!event.target.closest('.site-header')) closeMenu();
  });
}

const inquiries = {
  team: {
    title: 'Bring your intelligence.', subject: 'The Robot Mile — Team interest',
    intro: 'Introduce your robot and team, and tell us how your system approaches the autonomy challenge. Add your details in your email app before sending.',
    body: 'Hello The Robot Mile,\n\nWe would like to explore participating in the proposed event.\n\nTeam / organization:\nContact name and role:\nRobot platform:\nMobility and endurance capability:\nAutonomy level and remote inputs:\nPerception, navigation, and decision-making capability:\nSafe stopping and recovery approach:\nAvailability and support requirements:\n\nQuestions or additional information:\n'
  },
  sponsor: {
    title: 'Power the possibility.', subject: 'The Robot Mile — Sponsor inquiry',
    intro: 'Tell us about your organization and the partnership you would like to explore. Commercial terms and deliverables remain to be agreed.',
    body: 'Hello The Robot Mile,\n\nWe would like to explore a partnership.\n\nOrganization:\nContact name and role:\nArea of interest (presenting / technology / hospitality / in-kind):\nProposed contribution:\nObjectives and desired deliverables:\nTiming and next steps:\n\nQuestions or additional information:\n'
  }
};

const dialog = document.querySelector('#inquiry-dialog');
if (dialog && typeof dialog.showModal === 'function') {
  const outline = document.querySelector('#email-outline');
  const emailLink = document.querySelector('#open-email');
  const copyStatus = dialog.querySelector('.copy-status');
  let selectedInquiry;
  let returnFocus;
  const updateEmail = () => {
    emailLink.href = `mailto:therobotmile@gmail.com?subject=${encodeURIComponent(selectedInquiry.subject)}&body=${encodeURIComponent(outline.value)}`;
  };
  for (const link of document.querySelectorAll('[data-inquiry]')) {
    link.addEventListener('click', event => {
      selectedInquiry = inquiries[link.dataset.inquiry];
      if (!selectedInquiry) return;
      event.preventDefault();
      returnFocus = link;
      document.querySelector('#inquiry-title').textContent = selectedInquiry.title;
      document.querySelector('#inquiry-intro').textContent = selectedInquiry.intro;
      outline.value = selectedInquiry.body;
      copyStatus.textContent = '';
      updateEmail();
      dialog.showModal();
      document.body.classList.add('dialog-open');
      dialog.querySelector('.close-dialog').focus();
    });
  }
  outline.addEventListener('input', () => { updateEmail(); copyStatus.textContent = ''; });
  dialog.querySelector('.close-dialog').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (event.key !== 'Tab') return;
    const controls = [...dialog.querySelectorAll('button, a[href], textarea')].filter(el => !el.disabled && el.getClientRects().length);
    const first = controls[0];
    const last = controls[controls.length - 1];
    if (event.shiftKey && (document.activeElement === first || !dialog.contains(document.activeElement))) {
      event.preventDefault(); last.focus();
    } else if (!event.shiftKey && (document.activeElement === last || !dialog.contains(document.activeElement))) {
      event.preventDefault(); first.focus();
    }
  });
  dialog.addEventListener('click', event => {
    const rect = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    document.body.classList.remove('dialog-open');
    outline.value = ''; // No persistent storage or analytics.
    if (returnFocus) returnFocus.focus();
  });
  document.querySelector('#copy-email').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(`To: therobotmile@gmail.com\nSubject: ${selectedInquiry.subject}\n\n${outline.value}`);
      copyStatus.textContent = 'Copied. Paste into your email app, review, and send when ready.';
    } catch {
      outline.focus(); outline.select();
      copyStatus.textContent = 'Select and copy the outline above. Send it to therobotmile@gmail.com.';
    }
  });
}
