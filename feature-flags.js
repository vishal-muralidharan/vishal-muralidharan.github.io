// Feature flags. This list is the only one. To add a flag, add 1 entry and mark the parts it hides with
// data-flag="yourKey", or check it with FeatureFlags.isEnabled('yourKey'). The admin page (/admin/) lists it by itself.
//
// flags.saved.js holds what the admin page saved. It loads first, and both run before the page is drawn, so a part
// that is off never shows for a moment. When that file is missing, the defaults count.
(function () {
  const LIST = [
    { key: 'education', label: 'Education', group: 'Sections', default: true, description: 'The Education section.' },
    { key: 'experience', label: 'Experience', group: 'Sections', default: true, description: 'The Experience section.' },
    { key: 'projects', label: 'Projects', group: 'Sections', default: true, description: 'The Projects section.' },
    { key: 'publications', label: 'Publications', group: 'Sections', default: true, description: 'The Publications section.' },
    { key: 'skills', label: 'Skills', group: 'Sections', default: true, description: 'The Skills section.' },
    { key: 'achievements', label: 'Achievements', group: 'Sections', default: true, description: 'The Achievements section.' },
    { key: 'certifications', label: 'Certifications', group: 'Sections', default: true, description: 'The Certifications section.' },
    { key: 'clubs', label: 'Clubs', group: 'Sections', default: true, description: 'The Clubs section.' },
    { key: 'contactEmail', label: 'Email address', group: 'Contact', default: true, description: 'The email address under your name.' },
    { key: 'contactPhone', label: 'Phone number', group: 'Contact', default: true, description: 'The phone number under your name.' },
    { key: 'photographyLink', label: 'Photography link', group: 'Contact', default: true, description: 'The camera icons that open the photography site.' },
    { key: 'fadeIn', label: 'Fade in', group: 'Look', default: true, description: 'Sections fade in while scrolling. While it is off, they are there at once.' },
  ];

  const saved = window.SAVED_FLAGS || {};
  const values = {};
  LIST.forEach(({ key, default: fallback }) => {
    values[key] = typeof saved[key] === 'boolean' ? saved[key] : fallback;
  });
  const isEnabled = (key) => values[key] !== false;
  window.FeatureFlags = { LIST, isEnabled };

  const style = document.createElement('style');
  style.textContent = LIST.filter(({ key }) => !isEnabled(key))
    .map(({ key }) => `[data-flag="${key}"] { display: none !important; }`)
    .join('\n');
  if (!isEnabled('fadeIn')) style.textContent += '\n.fade-section { opacity: 1; transform: none; transition: none; }';
  if (style.textContent) document.head.append(style);
})();
