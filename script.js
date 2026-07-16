/**
 * Shubham Bakre - AI & Software Engineer Portfolio
 * script.js
 */

document.addEventListener('DOMContentLoaded', () => {
    initGlowEffects();
    initTerminalTyping();
    initScrollFallback();
    initParticles();
    initSandbox();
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

/**
 * Interactive Sandbox Controller
 */
function initSandbox() {
    initSandboxTabs();
    initGatewaySimulator();
    initRAGSimulator();
}

function initSandboxTabs() {
    const tabBtns = document.querySelectorAll('.sandbox-tab-btn');
    const contents = document.querySelectorAll('.sandbox-content');
    
    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');
            
            tabBtns.forEach(b => b.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            
            btn.classList.add('active');
            const targetContent = document.getElementById(`tab-${targetTab}`);
            if (targetContent) targetContent.classList.add('active');
        });
    });
}

function initGatewaySimulator() {
    const term = document.getElementById('gateway-terminal');
    const reqVal = document.getElementById('gw-requests');
    const latVal = document.getElementById('gw-latency');
    const saveVal = document.getElementById('gw-savings');
    const statusVal = document.getElementById('gw-status');
    const btnSpike = document.getElementById('btn-spike-traffic');
    const btnOutage = document.getElementById('btn-outage');
    
    if (!term) return;

    let reqs = 14240;
    let savings = 42.84;
    let activeInterval = null;
    let isSpike = false;
    let isOutage = false;
    let logsCount = 0;

    function addLog(msg, type = '') {
        const line = document.createElement('div');
        const timestamp = new Date().toLocaleTimeString();
        line.innerHTML = `<span class="term-comment">[${timestamp}]</span> <span class="${type}">${msg}</span>`;
        term.appendChild(line);
        logsCount++;
        
        if (logsCount > 80) {
            term.removeChild(term.firstChild);
            logsCount--;
        }
        term.scrollTop = term.scrollHeight;
    }

    function tick() {
        reqs += isSpike ? Math.floor(Math.random() * 8) + 5 : 1;
        reqVal.innerText = reqs.toLocaleString();
        
        let latency;
        if (isOutage) {
            latency = Math.floor(Math.random() * 30) + 130; // Failover latency
        } else if (isSpike) {
            latency = Math.floor(Math.random() * 50) + 140; // Queue congestion
        } else {
            latency = Math.floor(Math.random() * 25) + 80;  // Normal
        }
        latVal.innerText = `${latency}ms`;

        savings += isSpike ? (Math.random() * 0.05 + 0.02) : (Math.random() * 0.008);
        saveVal.innerText = `$${savings.toFixed(2)}`;

        // Random log decision
        const rand = Math.random();
        const clientIp = `192.168.${Math.floor(Math.random()*254)}.${Math.floor(Math.random()*254)}`;
        
        if (isOutage) {
            if (rand < 0.3) {
                addLog(`INCOMING [Client: ${clientIp}] POST /v1/chat/completions (model: claude-3-5-sonnet)`, 'term-cmd');
                addLog(`GATEWAY ERROR: Primary provider (claude-3-5-sonnet) returned 503 Service Unavailable.`, 'term-err');
                addLog(`GATEWAY FAILOVER: Automatically routing request to fallback (gemini-1.5-pro)`, 'term-comment');
                addLog(`GATEWAY SUCCESS: Failover resolved. Provider: gemini-1.5-pro. Status: 200 OK. Latency: ${latency}ms`, 'term-out');
            } else {
                addLog(`INCOMING [Client: ${clientIp}] POST /v1/embeddings (model: text-embedding-004)`, 'term-cmd');
                addLog(`GATEWAY: Routed direct to GCP Vertex. Status: 200 OK. Latency: ${Math.floor(latency/2)}ms`, 'term-out');
            }
        } else if (isSpike) {
            if (rand < 0.25) {
                addLog(`INCOMING [Client: ${clientIp}] POST /v1/chat/completions (model: claude-3-5-sonnet)`, 'term-cmd');
                addLog(`GATEWAY RATE-LIMITER: Client IP exceeded TokenBucket. Request Rejected. Status: 429 Too Many Requests`, 'term-err');
            } else if (rand < 0.5) {
                addLog(`INCOMING [Client: ${clientIp}] POST /v1/chat/completions (model: claude-3-5-sonnet)`, 'term-cmd');
                addLog(`GATEWAY CACHE: Match found for query md5. Status: 200 OK (CACHED). Latency: 4ms`, 'term-out');
            } else {
                addLog(`INCOMING [Client: ${clientIp}] POST /v1/chat/completions (model: claude-3-5-sonnet)`, 'term-cmd');
                addLog(`GATEWAY: Routed to primary provider. Status: 200 OK. Latency: ${latency}ms`, 'term-out');
            }
        } else {
            // Normal
            if (rand < 0.15) {
                addLog(`INCOMING [Client: ${clientIp}] POST /v1/chat/completions (model: claude-3-5-sonnet)`, 'term-cmd');
                addLog(`GATEWAY CACHE: Match found. Status: 200 OK (CACHED). Latency: 4ms`, 'term-out');
            } else if (rand < 0.85) {
                addLog(`INCOMING [Client: ${clientIp}] POST /v1/chat/completions (model: claude-3-5-sonnet)`, 'term-cmd');
                addLog(`GATEWAY: Routed to primary provider. Status: 200 OK. Latency: ${latency}ms`, 'term-out');
            }
        }
    }

    function setSpeed(ms) {
        if (activeInterval) clearInterval(activeInterval);
        activeInterval = setInterval(tick, ms);
    }

    // Interactive actions
    btnSpike.addEventListener('click', () => {
        isSpike = !isSpike;
        if (isSpike) {
            btnSpike.innerText = '🛑 Stop Traffic Spike';
            btnSpike.style.background = 'rgba(251, 191, 36, 0.2)';
            btnSpike.style.borderColor = '#fbbf24';
            statusVal.innerText = 'CONGESTED';
            statusVal.className = 'metric-val status-orange';
            setSpeed(250);
            addLog('SYSTEM WARNING: Simulating heavy load traffic spike (20 req/sec)...', 'term-err');
        } else {
            btnSpike.innerText = '⚡ Simulate Traffic Spike';
            btnSpike.style.background = '';
            btnSpike.style.borderColor = '';
            if (!isOutage) {
                statusVal.innerText = 'ONLINE';
                statusVal.className = 'metric-val status-green';
            }
            setSpeed(1200);
            addLog('SYSTEM INFO: Traffic normalized to baseline rates.', 'term-comment');
        }
    });

    btnOutage.addEventListener('click', () => {
        if (isOutage) return; // already in outage
        isOutage = true;
        btnOutage.disabled = true;
        btnOutage.innerText = '💥 Outage Active';
        statusVal.innerText = 'OUTAGE / FAILING OVER';
        statusVal.className = 'metric-val status-red';
        addLog('SYSTEM ERROR: Primary provider (claude-3-5-sonnet) reported 100% loss. Outage event triggered!', 'term-err');
        
        setTimeout(() => {
            isOutage = false;
            btnOutage.disabled = false;
            btnOutage.innerText = '💥 Trigger Provider Outage';
            if (isSpike) {
                statusVal.innerText = 'CONGESTED';
                statusVal.className = 'metric-val status-orange';
            } else {
                statusVal.innerText = 'ONLINE';
                statusVal.className = 'metric-val status-green';
            }
            addLog('SYSTEM INFO: Primary provider (claude-3-5-sonnet) has recovered. Gateway failback initiated.', 'term-out');
        }, 8000);
    });

    // Start
    setSpeed(1200);
    addLog('go-llm-gateway initialized. Listening on :8080...', 'term-comment');
    addLog('Configuration: Primary=claude-3-5-sonnet, Fallback=gemini-1.5-pro, CacheTTL=300s', 'term-comment');
}

function initRAGSimulator() {
    const qButtons = document.querySelectorAll('.query-btn');
    const steps = document.querySelectorAll('.rag-step');
    const vectorVis = document.getElementById('rag-vector-vis');
    const docVis = document.getElementById('rag-doc-vis');
    const gaugeVal = document.getElementById('rag-gauge-val');
    const gaugeText = document.getElementById('rag-gauge-text');
    const synthesisVis = document.getElementById('rag-synthesis-vis');

    const datasets = {
        'SKU 5521A': {
            vec: 'Generating embedding for SKU 5521A -> [0.031, -0.015, 0.742, -0.198, 0.312, 0.005, -0.892, 0.124, 0.055, ...]',
            docs: '<div class="doc-match">• document_id: walmart_inventory_sunnyvale (Score: <span class="doc-score">0.941</span>)<br>  Context: "SKU 5521A represents AirPods Pro. Current inventory counts are Sunnyvale: 1,420, San Jose: 580."</div><div class="doc-match">• document_id: warehouse_log_ca (Score: <span class="doc-score">0.812</span>)<br>  Context: "Fulfillment logs show AirPods Pro shipments arriving weekly on Wednesdays."</div>',
            faith: 100,
            synth: '"SKU 5521A (AirPods Pro) is currently In-Stock at our Sunnyvale warehouse (1,420 units) and San Jose (580 units). Ready for immediate routing and shipment."'
        },
        'policy': {
            vec: 'Generating embedding for return policy -> [-0.084, 0.231, -0.119, 0.442, 0.091, -0.321, 0.056, 0.771, -0.024, ...]',
            docs: '<div class="doc-match">• document_id: choice_hotels_billing (Score: <span class="doc-score">0.884</span>)<br>  Context: "Guests can cancel reservations for a full refund up to 24 hours prior to 4 PM on booking date."</div>',
            faith: 91,
            synth: '"According to the choice_hotels_billing guidelines, cancellations are fully refundable up to 24 hours prior to the scheduled 4 PM check-in date. Cancellations inside the 24-hour window are non-refundable."'
        },
        'rate limit': {
            vec: 'Generating embedding for rate limit cost -> [0.112, 0.540, -0.003, 0.892, -0.041, 0.118, -0.224, 0.019, 0.450, ...]',
            docs: '<div class="doc-match">• document_id: gateway_spec_v2 (Score: <span class="doc-score">0.923</span>)<br>  Context: "The cost-tracking middleware tracks token counts atomically before proxying requests."</div><div class="doc-match">• document_id: limiter_redis (Score: <span class="doc-score">0.892</span>)<br>  Context: "A token-bucket algorithm is implemented with sliding windows to reject spam."</div>',
            faith: 98,
            synth: '"Cost-tracking is managed atomically in the middleware layer using configuration mappings for input/output tokens, while rate-limiting blocks client spam using a Redis-backed sliding token bucket."'
        }
    };

    let animationTimeout = null;

    qButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const query = btn.getAttribute('data-query');
            const data = datasets[query];
            if (!data) return;

            // Update button states
            qButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Reset steps
            steps.forEach(s => s.classList.remove('active'));
            vectorVis.innerText = 'Ready';
            vectorVis.classList.remove('animating');
            docVis.innerHTML = 'Ready';
            gaugeVal.style.width = '0%';
            gaugeText.innerText = '0%';
            synthesisVis.innerText = 'Ready';

            if (animationTimeout) clearTimeout(animationTimeout);

            // Step 1: Embeddings
            steps[0].classList.add('active');
            vectorVis.innerText = 'Embedding query...';
            vectorVis.classList.add('animating');

            animationTimeout = setTimeout(() => {
                vectorVis.innerText = data.vec;
                vectorVis.classList.remove('animating');

                // Step 2: Search
                steps[1].classList.add('active');
                docVis.innerHTML = 'Performing vector search against BigQuery...';

                animationTimeout = setTimeout(() => {
                    docVis.innerHTML = data.docs;

                    // Step 3: Faithfulness
                    steps[2].classList.add('active');
                    gaugeVal.style.width = `${data.faith}%`;
                    gaugeText.innerText = `${data.faith}% Grounded`;

                    animationTimeout = setTimeout(() => {
                        // Step 4: Synthesis
                        steps[3].classList.add('active');
                        synthesisVis.innerText = '';
                        
                        let charIdx = 0;
                        function typeSynth() {
                            if (charIdx < data.synth.length) {
                                synthesisVis.innerText += data.synth.charAt(charIdx);
                                charIdx++;
                                setTimeout(typeSynth, 15);
                            }
                        }
                        typeSynth();

                    }, 1200);
                }, 1200);
            }, 1200);
        });
    });
}
