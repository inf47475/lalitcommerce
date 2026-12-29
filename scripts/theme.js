const THEME_STORAGE_KEY = 'darkapp-theme';

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
}

export function initializeTheme() {
  let theme = 'light';
  try {
    if (window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark') {
      theme = 'dark';
    }
  } catch (error) {
    console.error('Unable to read the saved theme preference.', error);
  }
  applyTheme(theme);
}

export function bindThemeToggle(button) {
  const updateButton = () => {
    button.setAttribute('aria-pressed', String(document.documentElement.dataset.theme === 'dark'));
  };

  updateButton();
  button.addEventListener('click', () => {
    const theme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(theme);
    updateButton();

    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch (error) {
      console.error('Unable to save the theme preference.', error);
    }
  });
}
