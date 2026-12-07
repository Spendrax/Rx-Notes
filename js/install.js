// "Install" button: adds Rx Notes to the phone's home screen or the computer like an app.
// Chrome, Edge and Android let a page open the install prompt itself.
// iPhone/iPad (Safari) do not, so there the button shows the steps instead.
import { $ } from './dom.js';
import { t } from './i18n.js';

const isInstalled = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
const isApple = () => /iphone|ipad|ipod/i.test(navigator.userAgent)
  || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); // iPad shows up as a Mac

export function setupInstallButton() {
  const button = $('install');
  let installPrompt = null;

  // The browser says the app can be installed: keep its prompt for when the button is pressed.
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    installPrompt = event;
    button.hidden = false;
  });

  // Hide the button once installed.
  window.addEventListener('appinstalled', () => { button.hidden = true; });

  button.addEventListener('click', async () => {
    if (installPrompt) {
      installPrompt.prompt();
      await installPrompt.userChoice;
      installPrompt = null; // a prompt can only be used once
      button.hidden = true;
    } else {
      alert(t('installApple'));
    }
  });

  button.hidden = isInstalled() || !isApple();
}
