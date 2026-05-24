// Main Javascript file for portfolio interactions

document.addEventListener('DOMContentLoaded', () => {
  initCustomCursor();
  initMobileMenu();
  initVibeTerminal();
  initCard3DTilt();
  initProjectPagination();
  initProjectModals();
});

/* ==========================================================================
   1. Custom Cursor
   ========================================================================== */
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const dot = document.querySelector('.custom-cursor-dot');
  
  if (!cursor || !dot) return;
  
  let targetX = 0, targetY = 0;
  let currentX = 0, currentY = 0;
  
  window.addEventListener('mousemove', (e) => {
    targetX = e.clientX;
    targetY = e.clientY;
    
    // Instant tracking for the center dot
    dot.style.left = `${targetX}px`;
    dot.style.top = `${targetY}px`;
  });
  
  // Smooth lerp animation for the outer cursor circle
  function updateCursor() {
    const ease = 0.15;
    currentX += (targetX - currentX) * ease;
    currentY += (targetY - currentY) * ease;
    
    cursor.style.left = `${currentX}px`;
    cursor.style.top = `${currentY}px`;
    
    requestAnimationFrame(updateCursor);
  }
  updateCursor();
  
  // Link and button hover states
  const interactives = document.querySelectorAll('a, button, [role="button"], .project-card, input, select');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      if (el.classList.contains('project-card')) {
        cursor.classList.add('hovering-project');
      } else {
        cursor.classList.add('hovering-link');
      }
    });
    
    el.addEventListener('mouseleave', () => {
      cursor.classList.remove('hovering-link');
      cursor.classList.remove('hovering-project');
    });
  });
}

/* ==========================================================================
   2. Mobile Menu (Morphing burger button)
   ========================================================================== */
function initMobileMenu() {
  const toggleBtn = document.querySelector('.mobile-menu-toggle');
  const menuOverlay = document.querySelector('.mobile-menu-overlay');
  const menuLinks = document.querySelectorAll('.mobile-menu-link');
  
  if (!toggleBtn || !menuOverlay) return;
  
  toggleBtn.addEventListener('click', () => {
    const isOpen = menuOverlay.classList.contains('is-active');
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  });
  
  menuLinks.forEach(link => {
    link.addEventListener('click', () => {
      closeMenu();
    });
  });
  
  function openMenu() {
    menuOverlay.classList.add('is-active');
    toggleBtn.classList.add('is-active');
    toggleBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  
  function closeMenu() {
    menuOverlay.classList.remove('is-active');
    toggleBtn.classList.remove('is-active');
    toggleBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }
}

/* ==========================================================================
   3. Vibe Terminal
   ========================================================================== */
function initVibeTerminal() {
  const cmdLine = document.getElementById('terminal-cmd');
  const outputArea = document.getElementById('terminal-output');
  const visualCanvas = document.getElementById('terminal-visual-inner');
  const runBtn = document.getElementById('terminal-run-btn');
  
  if (!cmdLine || !outputArea || !visualCanvas) return;
  
  const scripts = [
    { cmd: "vibe init-canvas --grid=asymmetric", out: "Initializing creative canvas...\nGenerating layout anchors...\nGrid locked: Swiss Asymmetric 12-col\nReady." },
    { cmd: "vibe morph-vector --flow=kinetic", out: "Binding physics calculations...\nApplying spring-solver force matrix...\nGenerating SVG morph tracks...\nActive." },
    { cmd: "vibe compile --palette=mint-violet", out: "Loading OKLCH profiles...\nBinding Midnight Cyber theme...\nCompilation complete. Visuals linked." }
  ];
  
  let currentScriptIndex = 0;
  let isTyping = false;
  
  function typeCommand(text, callback) {
    isTyping = true;
    cmdLine.innerHTML = '';
    let index = 0;
    
    function nextChar() {
      if (index < text.length) {
        cmdLine.innerHTML += text[index];
        index++;
        setTimeout(nextChar, 40 + Math.random() * 40);
      } else {
        isTyping = false;
        if (callback) callback();
      }
    }
    nextChar();
  }
  
  function runTerminalCommand() {
    if (isTyping) return;
    
    const script = scripts[currentScriptIndex];
    typeCommand(script.cmd, () => {
      setTimeout(() => {
        outputArea.innerHTML += `\n<span class="cmd-echo">> ${script.cmd}</span>\n${script.out}`;
        outputArea.scrollTop = outputArea.scrollHeight;
        updateVisualMock(currentScriptIndex);
        currentScriptIndex = (currentScriptIndex + 1) % scripts.length;
      }, 300);
    });
  }
  
  function updateVisualMock(index) {
    if (index === 0) {
      visualCanvas.innerHTML = `
        <svg viewBox="0 0 200 200" class="terminal-svg">
          <rect x="10" y="10" width="80" height="110" fill="none" stroke="var(--accent-mint)" stroke-width="1" stroke-dasharray="2"/>
          <rect x="100" y="10" width="90" height="50" fill="none" stroke="var(--accent-violet)" stroke-width="1"/>
          <rect x="100" y="70" width="90" height="120" fill="none" stroke="var(--text-muted)" stroke-dasharray="4" stroke-width="1"/>
          <circle cx="50" cy="160" r="25" fill="none" stroke="var(--accent-yellow)" stroke-width="1"/>
        </svg>
      `;
    } else if (index === 1) {
      visualCanvas.innerHTML = `
        <svg viewBox="0 0 200 200" class="terminal-svg">
          <path d="M20,100 C20,40 80,20 120,40 C160,60 180,120 150,160 C120,200 40,160 20,100 Z" 
                fill="none" 
                stroke="var(--accent-violet)" 
                stroke-width="1.5" 
                class="morphing-path" />
          <path d="M40,100 C40,60 80,40 110,60 C140,80 150,110 130,140 C110,170 60,140 40,100 Z" 
                fill="none" 
                stroke="var(--accent-mint)" 
                stroke-width="1" />
        </svg>
      `;
      const path = visualCanvas.querySelector('.morphing-path');
      let t = 0;
      function morphLoop() {
        if (!path || currentScriptIndex !== 2) return;
        t += 0.05;
        const offset1 = Math.sin(t) * 15;
        const offset2 = Math.cos(t) * 10;
        path.setAttribute('d', `M20,100 C20,${40+offset1} ${80+offset2},20 120,${40-offset1} C160,60 ${180+offset1},120 150,${160+offset2} C120,200 40,${160-offset1} 20,100 Z`);
        requestAnimationFrame(morphLoop);
      }
      requestAnimationFrame(morphLoop);
    } else if (index === 2) {
      let dots = '';
      for (let i = 0; i < 8; i++) {
        for (let j = 0; j < 8; j++) {
          const cx = 25 + i * 21;
          const cy = 25 + j * 21;
          dots += `<circle cx="${cx}" cy="${cy}" r="1.5" fill="var(--accent-mint)" opacity="${(i+j)/16}" />`;
        }
      }
      visualCanvas.innerHTML = `
        <svg viewBox="0 0 200 200" class="terminal-svg">
          ${dots}
          <line x1="25" y1="25" x2="172" y2="172" stroke="var(--accent-violet)" stroke-width="1" stroke-dasharray="3" />
        </svg>
      `;
    }
  }
  
  updateVisualMock(0);
  runBtn.addEventListener('click', runTerminalCommand);
  setTimeout(runTerminalCommand, 1500);
}



/* ==========================================================================
   5. 3D Card Tilt Effect
   ========================================================================== */
function initCard3DTilt() {
  const cards = document.querySelectorAll('.project-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      
      const rotateX = -(y - centerY) / (rect.height / 2) * 8;
      const rotateY = (x - centerX) / (rect.width / 2) * 8;
      
      card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
    });
  });
}

/* ==========================================================================
   6. Project Pagination
   ========================================================================== */
function initProjectPagination() {
  const cards = Array.from(document.querySelectorAll('.project-card'));
  const viewMoreBtn = document.getElementById('view-more-btn');
  
  if (!cards.length || !viewMoreBtn) return;
  
  const INITIAL_COUNT = 3;
  const STEP_COUNT = 4;
  
  // Hide projects exceeding the initial layout count
  cards.forEach((card, index) => {
    if (index >= INITIAL_COUNT) {
      card.style.display = 'none';
      card.classList.add('project-card-hidden');
    }
  });
  
  // Check if we need the dynamic trigger button
  if (cards.length <= INITIAL_COUNT) {
    viewMoreBtn.style.display = 'none';
  } else {
    viewMoreBtn.style.display = 'inline-flex';
  }
  
  viewMoreBtn.addEventListener('click', () => {
    const hiddenCards = cards.filter(c => c.classList.contains('project-card-hidden'));
    
    // Reveal up to STEP_COUNT (4) cards
    const cardsToReveal = hiddenCards.slice(0, STEP_COUNT);
    cardsToReveal.forEach(card => {
      card.style.display = 'block';
      card.classList.remove('project-card-hidden');
      
      // Trigger transition reveal
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      
      card.offsetHeight; // Force reflow
      
      card.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
      card.style.opacity = '1';
      card.style.transform = 'translateY(0)';
    });
    
    // Check if any card is still hidden
    const remainingHidden = cards.filter(c => c.classList.contains('project-card-hidden'));
    if (remainingHidden.length === 0) {
      viewMoreBtn.style.display = 'none';
    }
  });
}

/* ==========================================================================
   7. Project Modals & Markdown content injection
   ========================================================================== */
function initProjectModals() {
  const modal = document.querySelector('.modal-overlay');
  const modalContainer = document.querySelector('.modal-container');
  const closeBtn = document.querySelector('.modal-close-btn');
  const cards = document.querySelectorAll('.project-card');
  
  if (!modal || !modalContainer || !closeBtn) return;
  
  const modalTitle = modal.querySelector('.modal-title');
  const modalClient = modal.querySelector('.modal-client');
  const modalYear = modal.querySelector('.modal-year');
  const modalRole = modal.querySelector('.modal-role');
  const modalTags = modal.querySelector('.modal-tags-container');
  const modalImg = modal.querySelector('.modal-hero-img');
  const modalGithub = modal.querySelector('.modal-github-link');
  const modalDemo = modal.querySelector('.modal-demo-link');
  const modalBody = modal.querySelector('.modal-content-markdown');
  
  cards.forEach(card => {
    card.addEventListener('click', () => {
      const projectId = card.getAttribute('data-id');
      
      const title = card.getAttribute('data-title');
      const client = card.getAttribute('data-client');
      const year = card.getAttribute('data-year');
      const role = card.getAttribute('data-role');
      const image = card.getAttribute('data-image');
      const github = card.getAttribute('data-github');
      const demo = card.getAttribute('data-demo');
      const tags = JSON.parse(card.getAttribute('data-tags') || '[]');
      
      const contentEl = document.getElementById(`content-${projectId}`);
      const bodyContentHtml = contentEl ? contentEl.innerHTML : '<p>No detail content found.</p>';
      
      if (modalTitle) modalTitle.textContent = title;
      if (modalClient) modalClient.textContent = client;
      if (modalYear) modalYear.textContent = year;
      if (modalRole) modalRole.textContent = role;
      if (modalImg) {
        modalImg.src = image;
        modalImg.alt = `${title} Showcase mockup`;
      }
      
      if (modalTags) {
        modalTags.innerHTML = tags.map(tag => `<span class="project-tag" style="border: 1px solid var(--border-color); padding: 0.15rem 0.5rem; border-radius: 99px; font-size: 0.75rem; color: var(--text-muted);">${tag}</span>`).join(' ');
      }
      
      if (modalGithub && github) {
        modalGithub.href = github;
        modalGithub.style.display = 'inline-flex';
      } else if (modalGithub) {
        modalGithub.style.display = 'none';
      }
      
      if (modalDemo && demo) {
        modalDemo.href = demo;
        modalDemo.style.display = 'inline-flex';
      } else if (modalDemo) {
        modalDemo.style.display = 'none';
      }
      
      if (modalBody) {
        modalBody.innerHTML = bodyContentHtml;
      }
      
      modal.classList.add('is-active');
      document.body.style.overflow = 'hidden';
    });
  });
  
  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('is-active')) {
      closeModal();
    }
  });
  
  function closeModal() {
    modal.classList.remove('is-active');
    document.body.style.overflow = '';
  }
}
