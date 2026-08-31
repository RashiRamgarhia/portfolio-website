(() => {
  "use strict";

  // Helper aliases
  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  document.addEventListener("DOMContentLoaded", () => {
    // initCursorTrail();
    initLiveTicker();
    initRecruiterScorecard();
    initTerminalEasterEgg();
  });

  /* ==========================================================================
     1. Cursor Trail
     ========================================================================== */
  function initCursorTrail() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const colors = ["#38bdf8", "#818cf8", "#10b981", "#f59e0b"];
    let lastX = 0, lastY = 0;
    const threshold = 15; // px mouse must move before spawning next particle

    document.addEventListener("mousemove", (e) => {
      const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
      if (dist < threshold) return;

      lastX = e.clientX;
      lastY = e.clientY;

      const particle = document.createElement("div");
      particle.className = "cursor-trail-particle";
      particle.style.left = `${e.clientX}px`;
      particle.style.top = `${e.clientY}px`;
      
      // Select color based on which section mouse is over
      let color = colors[0];
      const hoveredElement = document.elementFromPoint(e.clientX, e.clientY);
      if (hoveredElement) {
        const section = hoveredElement.closest("section");
        if (section) {
          if (section.id === "skills") color = colors[1];
          else if (section.id === "journey") color = colors[2];
          else if (section.id === "nexa-ai") color = colors[3];
        }
      }
      
      particle.style.background = color;
      particle.style.boxShadow = `0 0 8px ${color}`;

      // Random speed and direction
      const angle = Math.random() * Math.PI * 2;
      const velocity = Math.random() * 2 + 1;
      const vx = Math.cos(angle) * velocity;
      const vy = Math.sin(angle) * velocity;

      document.body.appendChild(particle);

      let opacity = 0.8;
      let size = 6;

      const animate = () => {
        const x = parseFloat(particle.style.left) + vx;
        const y = parseFloat(particle.style.top) + vy;
        opacity -= 0.04;
        size -= 0.2;

        particle.style.left = `${x}px`;
        particle.style.top = `${y}px`;
        particle.style.opacity = opacity;
        particle.style.width = `${Math.max(0, size)}px`;
        particle.style.height = `${Math.max(0, size)}px`;

        if (opacity > 0 && size > 0) {
          requestAnimationFrame(animate);
        } else {
          particle.remove();
        }
      };

      requestAnimationFrame(animate);
    });
  }

  /* ==========================================================================
     2. Live Ticker
     ========================================================================== */
  function initLiveTicker() {
    const lists = $$(".live-ticker-list");
    if (!lists.length) return;

    const learningItems = [
      "Currently Mastering DSA",
      "Building Neural Networks",
      "Optimizing Scikit-Learn Pipelines",
      "Deploying ML Models",
      "Exploring Transformers & LLMs",
      "Sharpening SQL & Data Pipelines",
      "Tuning Hyperparameters",
      "Analyzing Complex Datasets"
    ];

    lists.forEach(list => {
      list.innerHTML = "";
      // Triple items to ensure seamless infinite scroll loop
      const repeatCount = 3;
      for (let i = 0; i < repeatCount; i++) {
        learningItems.forEach(item => {
          const li = document.createElement("div");
          li.className = "live-ticker-item";
          li.innerHTML = `<span class="live-ticker-dot"></span><span>${item}</span>`;
          list.appendChild(li);
        });
      }
    });
  }

  /* ==========================================================================
     3. Recruiter Scorecard
     ========================================================================== */
  function initRecruiterScorecard() {
    const circles = $$(".scorecard-fill-circle");
    if (!circles.length) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const circle = entry.target;
          const targetValue = parseInt(circle.dataset.value || "0");
          const radius = circle.r.baseVal.value;
          const circumference = 2 * Math.PI * radius;
          
          circle.style.strokeDasharray = `${circumference}`;
          
          // Animate stroke
          const offset = circumference - (targetValue / 100) * circumference;
          circle.style.strokeDashoffset = `${offset}`;

          // Animate text counter
          const card = circle.closest(".scorecard-card");
          const counterEl = $(".scorecard-value", card);
          if (counterEl) {
            let start = 0;
            const duration = 1500; // ms
            const stepTime = Math.abs(Math.floor(duration / targetValue));
            
            const timer = setInterval(() => {
              start++;
              counterEl.textContent = `${start}%`;
              if (start >= targetValue) {
                clearInterval(timer);
                counterEl.textContent = `${targetValue}%`;
              }
            }, stepTime);
          }

          observer.unobserve(circle);
        }
      });
    }, { threshold: 0.1 });

    circles.forEach(circle => observer.observe(circle));
  }



  /* ==========================================================================
     5. Interactive Terminal Easter Egg
     ========================================================================== */
  function initTerminalEasterEgg() {
    let keyBuffer = "";
    const secretWord = "rashi";

    document.addEventListener("keydown", (e) => {
      // Ignore keys inside inputs/textareas
      if (["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)) return;

      keyBuffer += e.key.toLowerCase();
      if (keyBuffer.length > secretWord.length) {
        keyBuffer = keyBuffer.substring(keyBuffer.length - secretWord.length);
      }

      if (keyBuffer === secretWord) {
        openTerminal();
      }
    });

    function openTerminal() {
      let overlay = $("#terminalOverlay");
      if (!overlay) {
        overlay = createTerminalDOM();
      }
      overlay.classList.add("active");
      const input = $(".terminal-input", overlay);
      if (input) {
        input.focus();
        writeOutput("System initialized. Type 'help' for command options.\n");
      }
    }

    function closeTerminal() {
      const overlay = $("#terminalOverlay");
      if (overlay) {
        overlay.classList.remove("active");
      }
    }

    function createTerminalDOM() {
      const overlay = document.createElement("div");
      overlay.id = "terminalOverlay";
      overlay.className = "terminal-overlay";
      
      overlay.innerHTML = `
        <div class="terminal-window">
          <div class="terminal-bar">
            <span class="terminal-title">RASHI_PORTFOLIO_OS v1.0.4</span>
            <div class="terminal-dots">
              <span class="terminal-dot-ctrl terminal-dot-close" title="Close Terminal"></span>
              <span class="terminal-dot-ctrl terminal-dot-minimize"></span>
              <span class="terminal-dot-ctrl terminal-dot-maximize"></span>
            </div>
          </div>
          <div class="terminal-content" id="terminalContent">
            <p>Welcome to Rashi Ramghadia's CLI shell. [Build successful]</p>
            <p>Ready...</p>
          </div>
          <div class="terminal-input-line">
            <span class="terminal-prompt">guest@rashi-portfolio:~$</span>
            <input type="text" class="terminal-input" autocomplete="off" spellcheck="false">
          </div>
        </div>
      `;

      document.body.appendChild(overlay);

      // Event listener for close dot
      $(".terminal-dot-close", overlay).addEventListener("click", closeTerminal);

      // Focus input on body click inside window
      $(".terminal-window", overlay).addEventListener("click", () => {
        $(".terminal-input", overlay).focus();
      });

      // Handle keyboard commands
      const input = $(".terminal-input", overlay);
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") {
          const commandText = input.value.trim();
          input.value = "";
          handleCommand(commandText);
        } else if (e.key === "Escape") {
          closeTerminal();
        }
      });

      return overlay;
    }

    function handleCommand(cmdLine) {
      const parts = cmdLine.toLowerCase().split(" ");
      const cmd = parts[0];
      
      writeOutput(`<span class="terminal-prompt">guest@rashi-portfolio:~$</span> ${cmdLine}`);

      if (!cmd) return;

      switch(cmd) {
        case "help":
          writeOutput(
            "Available commands:\n" +
            "  about    - Brief profile info\n" +
            "  skills   - Core technical expertise list\n" +
            "  projects - Highlighted projects list\n" +
            "  hire     - Rashi's availability details\n" +
            "  clear    - Clear the terminal screen\n" +
            "  exit     - Exit CLI shell"
          );
          break;
        case "about":
          writeOutput(
            "Rashi Ramghadia is a B.Tech Computer Science Engineering student specializing in Data Science & Machine Learning at Lovely Professional University (CGPA: 9.7).\n" +
            "Interests: Data Analytics, Python programming, Exploratory Data Analysis, and Machine Learning foundations."
          );
          break;
        case "skills":
          writeOutput(
            "Languages: Python, SQL, HTML, CSS, JavaScript\n" +
            "Frameworks/Libraries/Tools: Pandas, NumPy, Scikit-learn, Power BI, Git, MySQL, Jupyter Notebook"
          );
          break;
        case "projects":
          writeOutput(
            "1. Personal Portfolio Website\n" +
            "2. AI Companion for Exploratory Data Analysis\n" +
            "3. PyBanking Management System\n" +
            "Type 'about' for more context or visit the portfolio sections."
          );
          break;
        case "hire":
          writeOutput(
            "Status: Open for Internships, Collaborations, and Learning Opportunities.\n" +
            "Location: Phagwara, Punjab, India\n" +
            "Email: rashiramghadia@gmail.com"
          );
          break;
        case "clear":
          const content = $("#terminalContent");
          if (content) content.innerHTML = "";
          break;
        case "exit":
          closeTerminal();
          break;
        default:
          writeOutput(`Command not found: '${cmd}'. Type 'help' for available commands.`);
      }
    }

    function writeOutput(text) {
      const content = $("#terminalContent");
      if (!content) return;

      const p = document.createElement("p");
      p.innerHTML = text.replace(/\n/g, "<br>");
      content.appendChild(p);

      // Scroll to bottom
      content.scrollTop = content.scrollHeight;
    }
  }

})();
