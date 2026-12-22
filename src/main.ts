import { GameStore } from './core/store';
import { AppShell } from './ui/AppShell';
import './ui/styles.css';

const appRoot = document.querySelector<HTMLElement>('#app');
if (!appRoot) {
  throw new Error('Missing #app mount element');
}

const store = new GameStore();
const shell = new AppShell(appRoot, store);
void shell.mount();
