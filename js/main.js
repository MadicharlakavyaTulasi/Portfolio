// =========================================================
// Footer year
// =========================================================
document.getElementById('year').textContent = new Date().getFullYear();

// =========================================================
// Mobile nav toggle
// =========================================================
const navToggle = document.getElementById('navToggle');
const navList = document.getElementById('navList');

if (navToggle && navList) {
  navToggle.addEventListener('click', () => {
    const isOpen = navList.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navList.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navList.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// =========================================================
// Terminal typing animation (hero)
// Respects prefers-reduced-motion by rendering the final
// state immediately with no animation.
// =========================================================
const terminalBody = document.getElementById('terminalBody');

const terminalScript = [
  { text: '$ run test-suite --target=portfolio', cls: '', pause: 400 },
  { text: '', cls: '', pause: 150 },
  { text: 'Loading specs...', cls: 'line-info', pause: 350 },
  { text: '  ✓ professional-summary.spec', cls: 'line-pass', pause: 150 },
  { text: '  ✓ technical-skills.spec', cls: 'line-pass', pause: 150 },
  { text: '  ✓ work-experience.spec', cls: 'line-pass', pause: 150 },
  { text: '  ✓ projects.spec', cls: 'line-pass', pause: 150 },
  { text: '  ✓ certifications.spec', cls: 'line-pass', pause: 150 },
  { text: '', cls: '', pause: 200 },
  { text: '247 passed, 0 failed (1.8s)', cls: 'line-pass', pause: 300 },
  { text: 'Coverage: ISTQB · Selenium · Playwright · SQL', cls: 'line-info', pause: 0 },
];

function renderStaticTerminal() {
  terminalBody.innerHTML = terminalScript
    .map((l) => `<span class="${l.cls}">${l.text || '&nbsp;'}</span>`)
    .join('\n');
}

function typeTerminal() {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (prefersReducedMotion || !terminalBody) {
    renderStaticTerminal();
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  let output = '';

  function typeNextChar() {
    if (lineIndex >= terminalScript.length) {
      terminalBody.innerHTML = output + '<span class="cursor"></span>';
      return;
    }

    const currentLine = terminalScript[lineIndex];
    const fullText = currentLine.text;

    if (charIndex === 0 && output !== '') {
      output += '\n';
    }

    if (charIndex < fullText.length) {
      charIndex++;
      const partial = fullText.slice(0, charIndex);
      terminalBody.innerHTML =
        output + `<span class="${currentLine.cls}">${partial}</span>` + '<span class="cursor"></span>';
      window.setTimeout(typeNextChar, currentLine.cls === '' && lineIndex === 0 ? 28 : 12);
    } else {
      output += `<span class="${currentLine.cls}">${fullText || '&nbsp;'}</span>`;
      lineIndex++;
      charIndex = 0;
      window.setTimeout(typeNextChar, currentLine.pause);
    }
  }

  typeNextChar();
}

if (terminalBody) {
  // Start slightly after load so the hero feels intentional, not instant.
  window.setTimeout(typeTerminal, 300);
}
