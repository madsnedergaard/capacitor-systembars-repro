import { SystemBars, SystemBarsStyle } from '@capacitor/core';

const currentMode = document.getElementById('current-mode');

function setSystemBarsStyle(theme) {
    const styles = {
        light: SystemBarsStyle.Light,
        dark: SystemBarsStyle.Dark,
        system: SystemBarsStyle.Default,
    };
    SystemBars.setStyle({ style: styles[theme] });
}

const darkModeToggle = document.getElementById('dark-mode-toggle');
darkModeToggle.addEventListener('click', () => {
    setSystemBarsStyle('dark');
    currentMode.textContent = 'dark';
    document.body.classList.add('dark');
    document.body.classList.remove('light');
});
const lightModeToggle = document.getElementById('light-mode-toggle');
lightModeToggle.addEventListener('click', () => {
    setSystemBarsStyle('light');
    currentMode.textContent = 'light';
    document.body.classList.remove('dark');
    document.body.classList.add('light');
});
const systemModeToggle = document.getElementById('system-mode-toggle');
systemModeToggle.addEventListener('click', () => {
    setSystemBarsStyle('system');
    currentMode.textContent = 'system';
    document.body.classList.remove('dark');
    document.body.classList.remove('light');
});
