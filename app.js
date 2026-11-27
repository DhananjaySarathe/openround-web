(function () {
  document.documentElement.classList.add('js-ready');

  const COMMANDS = {
    mac: {
      shellTitle: 'macOS Terminal — Paste & Press Enter',
      prompt: '$',
      cmd: 'curl -fsSL https://dhananjaysarathe.github.io/openround-web/install.sh | bash',
      shortcutHtml:
        '<strong>How to open Terminal on Mac:</strong> Press <span class="keycap">⌘ Cmd</span> + <span class="keycap">Space</span>, type <strong>Terminal</strong>, press <span class="keycap">Enter</span>, then paste!',
      lines: [
        { cls: 'term-ok', sym: '✓', text: 'Node.js & Git verified on macOS' },
        { cls: 'term-ok', sym: '✓', text: 'Free / Subscription AI CLI ready ($0 API billing)' },
        { cls: 'term-go', sym: '➜', text: 'Opening OpenRound Studio at http://127.0.0.1:4321 ...' }
      ]
    },
    win: {
      shellTitle: 'Windows PowerShell — Paste & Press Enter',
      prompt: 'PS>',
      cmd: 'irm https://dhananjaysarathe.github.io/openround-web/install.ps1 | iex',
      shortcutHtml:
        '<strong>How to open on Windows:</strong> Press <span class="keycap">⊞ Win</span> + <span class="keycap">X</span>, click <strong>Terminal (PowerShell)</strong>, right-click to paste, and press <span class="keycap">Enter</span>!',
      lines: [
        { cls: 'term-ok', sym: '✓', text: 'Node.js & Git verified on Windows 10/11' },
        { cls: 'term-ok', sym: '✓', text: 'Free / Subscription AI CLI ready ($0 API billing)' },
        { cls: 'term-go', sym: '➜', text: 'Opening OpenRound Studio at http://127.0.0.1:4321 ...' }
      ]
    },
    linux: {
      shellTitle: 'Linux Terminal — Paste & Press Enter',
      prompt: '$',
      cmd: 'curl -fsSL https://dhananjaysarathe.github.io/openround-web/install.sh | bash',
      shortcutHtml:
        '<strong>How to run on Linux:</strong> Press <span class="keycap">Ctrl</span> + <span class="keycap">Alt</span> + <span class="keycap">T</span>, paste with <span class="keycap">Ctrl+Shift+V</span>, and press <span class="keycap">Enter</span>!',
      lines: [
        { cls: 'term-ok', sym: '✓', text: 'Node.js & Git verified on Linux' },
        { cls: 'term-ok', sym: '✓', text: 'Free / Subscription AI CLI ready ($0 API billing)' },
        { cls: 'term-go', sym: '➜', text: 'Opening OpenRound Studio at http://127.0.0.1:4321 ...' }
      ]
    },
    npx: {
      shellTitle: 'Direct npx — Works in Mac Terminal, CMD & PowerShell',
      prompt: '>',
      cmd: 'npx --yes github:DhananjaySarathe/openround',
      shortcutHtml:
        '<strong>Already have Node.js 18+ &amp; Git?</strong> Run this single <code>npx</code> line in any terminal to launch immediately.',
      lines: [
        { cls: 'term-ok', sym: '✓', text: 'Fetching DhananjaySarathe/openround (zero npm dependencies)' },
        { cls: 'term-ok', sym: '✓', text: 'LeetCode-style workspace & live voice/camera call ready' },
        { cls: 'term-go', sym: '➜', text: 'Opening OpenRound Studio at http://127.0.0.1:4321 ...' }
      ]
    }
  };

  const osTabs = Array.from(document.querySelectorAll('[data-os-tab]'));
  const shellTitleEl = document.getElementById('shell-title');
  const promptEl = document.getElementById('cmd-prompt');
  const commandEl = document.getElementById('cmd-text');
  const shortcutEl = document.getElementById('cmd-shortcut');
  const copyBtn = document.getElementById('copy-cmd-btn');
  const copyLabel = document.getElementById('copy-cmd-label');
  const bottomCopyBtn = document.getElementById('bottom-copy-btn');
  const mobileCopyBtn = document.getElementById('mobile-copy-btn');
  const termPreview = document.getElementById('terminal-preview');

  let activeOs = 'mac';

  function renderTerminalLines(lines) {
    if (!termPreview) return;
    termPreview.innerHTML = lines
      .map(
        (l) =>
          `<div class="term-line"><span class="${l.cls}">${l.sym}</span><span>${l.text}</span></div>`
      )
      .join('');
    termPreview.classList.remove('is-replaying');
    void termPreview.offsetWidth;
    termPreview.classList.add('is-replaying');
  }

  function selectOs(osKey) {
    if (!COMMANDS[osKey]) return;
    activeOs = osKey;
    const entry = COMMANDS[osKey];
    osTabs.forEach((tab) => {
      const selected = tab.getAttribute('data-os-tab') === osKey;
      tab.setAttribute('aria-selected', selected ? 'true' : 'false');
    });
    if (shellTitleEl) shellTitleEl.textContent = entry.shellTitle;
    if (promptEl) promptEl.textContent = entry.prompt;
    if (commandEl) commandEl.textContent = entry.cmd;
    if (shortcutEl) shortcutEl.innerHTML = entry.shortcutHtml;
    renderTerminalLines(entry.lines);
  }

  const ua = (navigator.userAgent || '').toLowerCase();
  const platform = (navigator.platform || '').toLowerCase();
  if (ua.includes('win') || platform.includes('win')) {
    selectOs('win');
  } else if (ua.includes('linux') && !ua.includes('android')) {
    selectOs('linux');
  } else {
    selectOs('mac');
  }

  osTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      selectOs(tab.getAttribute('data-os-tab'));
    });
  });

  async function copyActiveCommand(triggerBtn, labelTarget, defaultText) {
    const text = COMMANDS[activeOs].cmd;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
    }

    if (triggerBtn) triggerBtn.classList.add('is-copied');
    if (labelTarget) labelTarget.textContent = 'Copied! Paste in Terminal';
    renderTerminalLines(COMMANDS[activeOs].lines);

    window.clearTimeout(triggerBtn._copyTimer);
    triggerBtn._copyTimer = window.setTimeout(() => {
      if (triggerBtn) triggerBtn.classList.remove('is-copied');
      if (labelTarget) labelTarget.textContent = defaultText;
    }, 2400);
  }

  if (copyBtn && copyLabel) {
    copyBtn.addEventListener('click', () => {
      copyActiveCommand(copyBtn, copyLabel, 'Copy Command');
    });
  }

  if (bottomCopyBtn) {
    const bottomLabel = bottomCopyBtn.querySelector('span');
    bottomCopyBtn.addEventListener('click', () => {
      copyActiveCommand(bottomCopyBtn, bottomLabel, 'Copy Launch Command');
    });
  }

  if (mobileCopyBtn) {
    const mobileLabel = mobileCopyBtn.querySelector('span');
    mobileCopyBtn.addEventListener('click', () => {
      copyActiveCommand(mobileCopyBtn, mobileLabel, 'Copy Launch Command');
    });
  }

  // Interactive Screenshot Gallery + Lightbox
  const tourTabs = Array.from(document.querySelectorAll('[data-stage-tab]'));
  const stagePanels = Array.from(document.querySelectorAll('[data-stage-panel]'));
  const chromeAddress = document.getElementById('chrome-address');
  const zoomBtn = document.getElementById('zoom-stage-btn');
  const lightbox = document.getElementById('screenshot-lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxTitle = document.getElementById('lightbox-title');
  const lightboxClose = document.getElementById('lightbox-close');
  const tourContainer = document.getElementById('tour-interactive');

  const STAGE_META = {
    lobby: {
      url: 'http://127.0.0.1:4321/',
      title: 'Practice Lobby — Pick Language, Skill Track & Subscription AI CLI',
      src: 'assets/studio-lobby.webp'
    },
    room: {
      url: 'http://127.0.0.1:4321/session/coding-round',
      title: 'Round 1 Studio — Built-In IDE AI Assistant + Live Neural Voice & Webcam Call',
      src: 'assets/studio-room.webp'
    },
    scorecard: {
      url: 'http://127.0.0.1:4321/session/scorecard',
      title: 'Round 2 Scorecard — 3-Question Spoken Code Defense & Ownership Rubric',
      src: 'assets/studio-scorecard.webp'
    }
  };

  const STAGE_ORDER = ['room', 'lobby', 'scorecard'];
  let activeStage = 'room';
  let stageTimer = null;
  let tourPaused = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function setStage(stageKey, manual) {
    if (!STAGE_META[stageKey]) return;
    activeStage = stageKey;
    if (manual) {
      tourPaused = true;
      window.clearInterval(stageTimer);
    }

    tourTabs.forEach((tab) => {
      const isSelected = tab.getAttribute('data-stage-tab') === stageKey;
      tab.setAttribute('aria-selected', isSelected ? 'true' : 'false');
      tab.classList.remove('is-autoplaying');
      if (isSelected && !tourPaused) {
        void tab.offsetWidth;
        tab.classList.add('is-autoplaying');
      }
    });

    stagePanels.forEach((panel) => {
      const match = panel.getAttribute('data-stage-panel') === stageKey;
      panel.hidden = !match;
    });

    if (chromeAddress) {
      chromeAddress.textContent = STAGE_META[stageKey].url;
    }
  }

  function startStageAutoplay() {
    if (tourPaused) return;
    window.clearInterval(stageTimer);
    stageTimer = window.setInterval(() => {
      const nextIdx = (STAGE_ORDER.indexOf(activeStage) + 1) % STAGE_ORDER.length;
      setStage(STAGE_ORDER[nextIdx], false);
    }, 7000);
  }

  tourTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      setStage(tab.getAttribute('data-stage-tab'), true);
    });
  });

  if (tourContainer) {
    tourContainer.addEventListener('mouseenter', () => {
      window.clearInterval(stageTimer);
      tourTabs.forEach((t) => t.classList.remove('is-autoplaying'));
    });
    tourContainer.addEventListener('mouseleave', () => {
      if (!tourPaused) {
        setStage(activeStage, false);
        startStageAutoplay();
      }
    });
  }

  setStage('room', false);
  startStageAutoplay();

  function openLightbox(stageKey) {
    const meta = STAGE_META[stageKey || activeStage];
    if (!lightbox || !meta) return;
    lightboxImg.src = meta.src;
    lightboxImg.alt = meta.title;
    lightboxTitle.textContent = meta.title;
    if (typeof lightbox.showModal === 'function') {
      lightbox.showModal();
    } else {
      lightbox.setAttribute('open', '');
    }
  }

  if (zoomBtn) {
    zoomBtn.addEventListener('click', () => openLightbox(activeStage));
  }

  stagePanels.forEach((panel) => {
    const img = panel.querySelector('img');
    if (img) {
      img.addEventListener('click', () => {
        openLightbox(panel.getAttribute('data-stage-panel'));
      });
    }
  });

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener('click', () => lightbox.close());
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.close();
    });
  }

  // Smooth FAQ Accordion
  const faqButtons = Array.from(document.querySelectorAll('[data-faq-btn]'));
  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const targetId = btn.getAttribute('aria-controls');
      const wrap = document.getElementById(targetId);
      btn.setAttribute('aria-expanded', expanded ? 'false' : 'true');
      if (wrap) {
        wrap.classList.toggle('is-open', !expanded);
      }
    });
  });

  // Progressive Scroll Reveal
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => io.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }
})();
