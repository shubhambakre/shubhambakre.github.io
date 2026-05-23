/**
 * Shubham Bakre - AI & Software Engineer Portfolio
 * script.js
 */

document.addEventListener('DOMContentLoaded', () => {
    initGlowEffects();
    initTerminalTyping();
    initScrollFallback();
    initParticles();
});

/**
 * Adds the dynamic mouse tracking glow effect to all cards with .glow-effect
 */
function initGlowEffects() {
    const cards = document.querySelectorAll('.glow-effect');

    cards.forEach(card => {
        card.addEventListener('mousemove', e => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

/**
 * Types out the Vertex AI interaction in the mock terminal
 */
function initTerminalTyping() {
    const terminalBody = document.getElementById('terminal-typing');
    if (!terminalBody) return;

    const commands = [
        { type: 'cmd', text: 'python run_vertex_agent.py --query="top selling items"' },
        { type: 'comment', text: '# Connecting to Vertex AI...' },
        { type: 'comment', text: '# Generating SQL from Natural Language...' },
        { type: 'out', text: '> SELECT item_name, SUM(quantity) as total FROM sales GROUP BY item_name ORDER BY total DESC LIMIT 5;' },
        { type: 'comment', text: '# Executing against BigQuery...' },
        { type: 'out', text: '> Result: [ AirPods Pro, Kindle Paperwhite, Echo Dot, PS5, iPad Air ]' },
        { type: 'cmd', text: '' } // Final prompt
    ];

    let currentCmdIndex = 0;
    let currentCharIndex = 0;
    let isTyping = false;
    let outputHTML = '';

    function renderTerminal() {
        terminalBody.innerHTML = outputHTML + '<span class="typing-cursor"></span>';
    }

    function typeNextChar() {
        if (currentCmdIndex >= commands.length) return;

        const cmd = commands[currentCmdIndex];
        
        if (cmd.type === 'cmd') {
            if (currentCharIndex === 0) {
                outputHTML += '<div><span class="term-cmd">$ </span>';
            }
            
            if (currentCharIndex < cmd.text.length) {
                outputHTML += cmd.text.charAt(currentCharIndex);
                currentCharIndex++;
                renderTerminal();
                setTimeout(typeNextChar, Math.random() * 50 + 30);
            } else {
                outputHTML += '</div>';
                currentCmdIndex++;
                currentCharIndex = 0;
                renderTerminal();
                setTimeout(typeNextChar, 500);
            }
        } else {
            // For output and comments, print entire line instantly
            const cssClass = cmd.type === 'out' ? 'term-out' : 'term-comment';
            outputHTML += `<div class="${cssClass}">${cmd.text}</div>`;
            currentCmdIndex++;
            renderTerminal();
            setTimeout(typeNextChar, 800);
        }
    }

    // Start typing after a short delay
    setTimeout(typeNextChar, 1000);
}

/**
 * Fallback for scroll animations if CSS animation-timeline is not supported
 */
function initScrollFallback() {
    // Check if animation-timeline is supported
    if (CSS.supports('animation-timeline: view()')) {
        return; // CSS will handle it natively
    }

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('.fade-in-scroll').forEach(el => {
        observer.observe(el);
    });
}

/**
 * Subtly animate the background with moving nodes
 * Very lightweight to maintain 60fps
 */
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;

    const particles = [];
    const numParticles = Math.min(width / 20, 50); // Scale based on screen size

    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.5;
            this.vy = (Math.random() - 0.5) * 0.5;
            this.radius = Math.random() * 1.5 + 0.5;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > width) this.vx *= -1;
            if (this.y < 0 || this.y > height) this.vy *= -1;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(59, 130, 246, 0.3)'; // Electric blue
            ctx.fill();
        }
    }

    for (let i = 0; i < numParticles; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, width, height);

        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();

            // Draw connections
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    ctx.beginPath();
                    ctx.strokeStyle = `rgba(59, 130, 246, ${0.15 - distance / 1000})`;
                    ctx.lineWidth = 0.5;
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }

        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', () => {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
    });

    animate();
}
