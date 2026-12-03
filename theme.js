// 저장된 테마를 먼저 적용해 페이지가 바뀌는 깜빡임을 줄입니다.
const savedTheme = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');

document.documentElement.dataset.theme = initialTheme;

// DOM이 준비되면 전환 버튼의 표시와 동작을 설정합니다.
document.addEventListener('DOMContentLoaded', () => {
  const toggleButton = document.querySelector('#theme-toggle');

  if (!toggleButton) return;

  const updateButton = (theme) => {
    const isDark = theme === 'dark';
    toggleButton.setAttribute('aria-pressed', String(isDark));
    toggleButton.setAttribute('aria-label', isDark ? '라이트 모드로 전환' : '다크 모드로 전환');
    toggleButton.querySelector('.theme-icon').textContent = isDark ? '☀️' : '🌙';
    toggleButton.querySelector('.theme-label').textContent = isDark ? '라이트 모드' : '다크 모드';
  };

  updateButton(document.documentElement.dataset.theme);

  toggleButton.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    localStorage.setItem('theme', nextTheme);
    updateButton(nextTheme);
  });
});
