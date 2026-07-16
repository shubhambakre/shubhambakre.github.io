/**
 * Shubham Bakre - Interactive Robinhood-Style Portfolio Engine
 */

document.addEventListener('DOMContentLoaded', () => {
    initParticles();
    initSandbox();
    initRobinhoodDashboard();
});

/* ==========================================================================
   1. Subtle Canvas Background Particles (Sleek Light Theme)
   ========================================================================== */
function initParticles() {
    const canvas = document.getElementById('particle-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = Math.min(60, Math.floor((width * height) / 25000));
    
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.radius = Math.random() * 2 + 1;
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
            // Light blue-gray subtle particles
            ctx.fillStyle = 'rgba(79, 70, 229, 0.12)';
            ctx.fill();
        }
    }
    
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }
    
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Draw links between close particles
        for (let i = 0; i < particles.length; i++) {
            particles[i].update();
            particles[i].draw();
            
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                
                if (dist < 120) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    // Very subtle connection lines
                    ctx.strokeStyle = `rgba(79, 70, 229, ${0.06 - dist / 2000})`;
                    ctx.lineWidth = 0.5;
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

/* ==========================================================================
   2. Robinhood Stock Chart & Order Widget Calculations
   ========================================================================== */
function initRobinhoodDashboard() {
    const chartSvg = document.getElementById('chart-svg');
    const pathLine = document.getElementById('chart-path-line');
    const pathFill = document.getElementById('chart-path-fill');
    const chartCursor = document.getElementById('chart-cursor');
    const chartMarker = document.getElementById('chart-marker');
    const chartTooltip = document.getElementById('chart-tooltip');
    
    const priceTicker = document.getElementById('stock-price');
    const changeTicker = document.getElementById('stock-change-val');
    const labelTicker = document.getElementById('stock-timeframe-label');
    const tfButtons = document.querySelectorAll('.tf-btn');
    const container = document.getElementById('interactive-chart-container');
    
    if (!chartSvg || !pathLine || !container) return;

    // Timeframe trajectory data points
    const datasets = {
        '1D': {
            defaultPrice: '$320,000',
            defaultChange: '+$240 (0.08%)',
            label: 'Today',
            points: [
                { x: 0, y: 319760, date: '9:30 AM', val: '$319,760', txt: 'Market Open - Platform baseline operational' },
                { x: 10, y: 319800, date: '10:30 AM', val: '$319,800', txt: 'Automated workflow builds synced cleanly' },
                { x: 20, y: 319720, date: '11:30 AM', val: '$319,720', txt: 'Testing gateway routing config limits' },
                { x: 30, y: 319900, date: '12:30 PM', val: '$319,900', txt: 'Cache optimizations deploy to staging' },
                { x: 40, y: 319850, date: '1:30 PM', val: '$319,850', txt: 'Analyzing latency profiles on fallbacks' },
                { x: 50, y: 320000, date: '4:00 PM', val: '$320,000', txt: 'Market Close - Daily builds deployed' }
            ]
        },
        '1W': {
            defaultPrice: '$320,000',
            defaultChange: '+$1,280 (0.40%)',
            label: 'Past Week',
            points: [
                { x: 0, y: 318720, date: 'Monday', val: '$318,720', txt: 'Commit rate analysis checks initiated' },
                { x: 10, y: 318900, date: 'Tuesday', val: '$318,900', txt: 'Refactored Go backend query pipelines' },
                { x: 20, y: 319100, date: 'Wednesday', val: '$319,100', txt: 'Completed indexing benchmark profiles' },
                { x: 30, y: 319400, date: 'Thursday', val: '$319,400', txt: 'Pushed profile documentation changes' },
                { x: 40, y: 319680, date: 'Friday', val: '$319,680', txt: 'Consolidated developer hobby directory structure' },
                { x: 50, y: 320000, date: 'Weekend', val: '$320,000', txt: 'Live portfolio Sandbox features completed' }
            ]
        },
        '1M': {
            defaultPrice: '$320,000',
            defaultChange: '+$8,400 (2.70%)',
            label: 'Past Month',
            points: [
                { x: 0, y: 311600, date: 'Week 1', val: '$311,600', txt: 'Evaluated multi-stage retrieval pipelines' },
                { x: 10, y: 313000, date: 'Week 2', val: '$313,000', txt: 'Optimized vector similarity score logic' },
                { x: 20, y: 315400, date: 'Week 3', val: '$315,400', txt: 'Completed gateway outage failover mechanics' },
                { x: 30, y: 318000, date: 'Week 4', val: '$318,000', txt: 'Transitioned project names to official repos' },
                { x: 40, y: 320000, date: 'Today', val: '$320,000', txt: 'Launched Robinhood dashboard interfaces' }
            ]
        },
        '3Y': {
            defaultPrice: '$320,000',
            defaultChange: '+$96,000 (42.8%)',
            label: 'Past 3 Years',
            points: [
                { x: 0, y: 224000, date: 'Feb 2023', val: '$224,000', txt: 'Hired as Software Engineer 3 at Walmart Labs' },
                { x: 10, y: 242000, date: 'Aug 2023', val: '$242,000', txt: 'Deployed Walmart Replenishment platform modules' },
                { x: 20, y: 265000, date: 'Mar 2024', val: '$265,000', txt: 'Developed BigQuery Natural Language SQL Chatbot' },
                { x: 30, y: 282000, date: 'Nov 2024', val: '$282,000', txt: 'Designed cache-routing token bucket limits' },
                { x: 40, y: 300000, date: 'Jul 2025', val: '$300,000', txt: 'Scaled replenishment APIs to 550M+ items' },
                { x: 50, y: 320000, date: 'Feb 2026', val: '$320,000', txt: 'Promoted to Senior Software Engineer at Walmart Labs!' }
            ]
        },
        'ALL': {
            defaultPrice: '$320,000',
            defaultChange: '+$185,000 (137.0%)',
            label: 'All-Time',
            points: [
                { x: 0, y: 135000, date: '2018', val: '$135,000', txt: 'Started MS in Computer Science at ASU' },
                { x: 10, y: 155000, date: 'Feb 2020', val: '$155,000', txt: 'Hired as SE at Early Warning / Zelle backend' },
                { x: 20, y: 198000, date: 'Jun 2022', val: '$198,000', txt: 'Hired as SE 2 at Choice Hotels Big Data streaming' },
                { x: 30, y: 224000, date: 'Feb 2023', val: '$224,000', txt: 'Hired as Software Engineer 3 at Walmart Labs' },
                { x: 40, y: 275000, date: '2024', val: '$275,000', txt: 'Integrated Vertex AI and distributed SQL engines' },
                { x: 50, y: 320000, date: 'Feb 2026', val: '$320,000', txt: 'Promoted to Senior Software Engineer (Walmart Labs)' }
            ]
        }
    };

    let activeTF = 'ALL';
    let activePoints = [];

    function renderChart(tf) {
        activeTF = tf;
        const set = datasets[tf];
        activePoints = set.points;
        
        priceTicker.innerText = set.defaultPrice;
        changeTicker.innerText = set.defaultChange;
        labelTicker.innerText = set.label;

        const w = 800;
        const h = 300;
        const padX = 20;
        const padY = 20;

        const minX = Math.min(...activePoints.map(p => p.x));
        const maxX = Math.max(...activePoints.map(p => p.x));
        const minY = Math.min(...activePoints.map(p => p.y));
        const maxY = Math.max(...activePoints.map(p => p.y));

        // Map data points to SVG viewBox space
        activePoints.forEach(pt => {
            pt.svgX = padX + ((pt.x - minX) / (maxX - minX || 1)) * (w - 2 * padX);
            pt.svgY = h - padY - ((pt.y - minY) / (maxY - minY || 1)) * (h - 2 * padY);
        });

        // Generate line path
        const linePath = activePoints.map((pt, i) => `${i === 0 ? 'M' : 'L'} ${pt.svgX} ${pt.svgY}`).join(' ');
        pathLine.setAttribute('d', linePath);

        // Generate filled path under the line
        const fillPath = `${linePath} L ${activePoints[activePoints.length - 1].svgX} ${h} L ${activePoints[0].svgX} ${h} Z`;
        pathFill.setAttribute('d', fillPath);
    }

    // Timeframe button listeners
    tfButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            tfButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderChart(btn.getAttribute('data-tf'));
        });
    });

    // Hover crosshair tracking
    container.addEventListener('mousemove', (e) => {
        if (!activePoints.length) return;
        
        const rect = container.getBoundingClientRect();
        const mouseX = e.clientX - rect.left;
        const svgX = (mouseX / rect.width) * 800;

        // Find closest point based on svgX coordinate
        let closestPt = activePoints[0];
        let minDist = Math.abs(activePoints[0].svgX - svgX);

        for (let i = 1; i < activePoints.length; i++) {
            const dist = Math.abs(activePoints[i].svgX - svgX);
            if (dist < minDist) {
                minDist = dist;
                closestPt = activePoints[i];
            }
        }

        // Move vertical crosshair line and point marker
        chartCursor.setAttribute('x1', closestPt.svgX);
        chartCursor.setAttribute('x2', closestPt.svgX);
        chartCursor.style.display = 'block';

        chartMarker.setAttribute('cx', closestPt.svgX);
        chartMarker.setAttribute('cy', closestPt.svgY);
        chartMarker.style.display = 'block';

        // Update ticker values
        priceTicker.innerText = closestPt.val;
        
        // Calculate dynamic relative change to starting point
        const startingVal = activePoints[0].y;
        const diff = closestPt.y - startingVal;
        const pct = (diff / startingVal) * 100;
        const sign = diff >= 0 ? '+' : '';
        changeTicker.innerText = `${sign}$${diff.toLocaleString()} (${sign}${pct.toFixed(2)}%)`;
        changeTicker.className = diff >= 0 ? 'change-val text-green' : 'change-val text-red';

        // Position and update tooltip
        chartTooltip.style.display = 'block';
        chartTooltip.style.left = (closestPt.svgX / 800) * 100 + '%';
        chartTooltip.style.top = (closestPt.svgY / 300) * 100 + '%';
        
        document.getElementById('tooltip-date').innerText = closestPt.date;
        document.getElementById('tooltip-event').innerText = closestPt.txt;
    });

    // Reset ticker details on mouse leave
    container.addEventListener('mouseleave', () => {
        chartCursor.style.display = 'none';
        chartMarker.style.display = 'none';
        chartTooltip.style.display = 'none';
        
        const set = datasets[activeTF];
        priceTicker.innerText = set.defaultPrice;
        changeTicker.innerText = set.defaultChange;
        changeTicker.className = 'change-val text-green';
    });

    // Startup render
    renderChart('ALL');

    /* ==========================================================================
       3. Sidebar Buy Widget Logic (Calculator / Call-To-Action)
       ========================================================================== */
    const widgetTabs = document.querySelectorAll('.widget-tab');
    const orderTypeSelect = document.getElementById('order-type');
    const orderQtyInput = document.getElementById('order-qty');
    const estImpact = document.getElementById('widget-est-impact');
    const marketRate = document.getElementById('widget-market-rate');
    const executeBtn = document.getElementById('btn-execute-order');

    let widgetAction = 'buy';

    widgetTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            widgetTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            widgetAction = tab.getAttribute('data-action');

            if (widgetAction === 'sell') {
                orderTypeSelect.value = 'limit';
                marketRate.innerText = '$145 - $185 / hr';
                executeBtn.innerText = 'Request Contract Proposal';
            } else {
                orderTypeSelect.value = 'market';
                marketRate.innerText = 'Competitive Market Rate';
                executeBtn.innerText = 'Execute Buy Order';
            }
            calculateImpact();
        });
    });

    function calculateImpact() {
        const qty = parseFloat(orderQtyInput.value) || 0;
        if (widgetAction === 'sell') {
            const contractVal = qty * 40 * 165; // hourly avg estimate
            estImpact.innerText = `~$${contractVal.toLocaleString()}/wk`;
        } else {
            const yieldFactor = Math.round(qty * 10);
            estImpact.innerText = `${yieldFactor}x Yield ROI`;
        }
    }

    orderQtyInput.addEventListener('input', calculateImpact);
    orderTypeSelect.addEventListener('change', calculateImpact);

    executeBtn.addEventListener('click', () => {
        const qty = orderQtyInput.value;
        const mode = widgetAction === 'buy' ? 'Full-Time Employment' : 'Contract Architecture';
        const type = orderTypeSelect.value;
        const mailSubject = encodeURIComponent(`Buy Order Inquiry: Hiring Shubham Bakre (${mode})`);
        const mailBody = encodeURIComponent(`Hi Shubham,\n\nWe would like to discuss a hiring inquiry for your services:\n- Commitment Type: ${mode}\n- Quantity (FTE): ${qty}\n- Order Execution Method: ${type}\n\nLet's coordinate a call to sync requirements.\n\nBest regards,\n[Your Name]`);
        
        window.location.href = `mailto:shubhambakre@gmail.com?subject=${mailSubject}&body=${mailBody}`;
    });
}

/* ==========================================================================
   4. Preserved Sandbox Simulators (LLM Gateway & RAG Stepper)
   ========================================================================== */
function initSandbox() {
    // Sandbox Tabs Switcher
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

    initGatewaySimulator();
    initRAGSimulator();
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
            latency = Math.floor(Math.random() * 30) + 130;
        } else if (isSpike) {
            latency = Math.floor(Math.random() * 50) + 140;
        } else {
            latency = Math.floor(Math.random() * 25) + 80;
        }
        latVal.innerText = `${latency}ms`;

        savings += isSpike ? (Math.random() * 0.05 + 0.02) : (Math.random() * 0.008);
        saveVal.innerText = `$${savings.toFixed(2)}`;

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

    btnSpike.addEventListener('click', () => {
        isSpike = !isSpike;
        if (isSpike) {
            btnSpike.innerText = '🛑 Stop Traffic Spike';
            btnSpike.style.background = '#fef3c7';
            btnSpike.style.borderColor = '#d97706';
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
        if (isOutage) return;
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

            qButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            steps.forEach(s => s.classList.remove('active'));
            vectorVis.innerText = 'Ready';
            vectorVis.classList.remove('animating');
            docVis.innerHTML = 'Ready';
            gaugeVal.style.width = '0%';
            gaugeText.innerText = '0%';
            synthesisVis.innerText = 'Ready';

            if (animationTimeout) clearTimeout(animationTimeout);

            steps[0].classList.add('active');
            vectorVis.innerText = 'Embedding query...';
            vectorVis.classList.add('animating');

            animationTimeout = setTimeout(() => {
                vectorVis.innerText = data.vec;
                vectorVis.classList.remove('animating');

                steps[1].classList.add('active');
                docVis.innerHTML = 'Performing vector search against BigQuery...';

                animationTimeout = setTimeout(() => {
                    docVis.innerHTML = data.docs;

                    steps[2].classList.add('active');
                    gaugeVal.style.width = `${data.faith}%`;
                    gaugeText.innerText = `${data.faith}% Grounded`;

                    animationTimeout = setTimeout(() => {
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
