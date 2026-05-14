document.addEventListener('DOMContentLoaded', () => {
    // Initialize Chart.js
    const chartElement = document.getElementById('inferenceChart');
    if (chartElement) {
        const ctx = chartElement.getContext('2d');
        const inferenceChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: ['00:00', '04:00', '08:00', '12:00', '16:00', '20:00', '24:00'],
                datasets: [{
                    label: 'Inference Velocity',
                    data: [4200, 5800, 8900, 7500, 9200, 6800, 8200],
                    borderColor: '#00f2ff',
                    backgroundColor: 'rgba(0, 242, 255, 0.1)',
                    fill: true,
                    tension: 0.4,
                    borderWidth: 2,
                    pointBackgroundColor: '#00f2ff',
                    pointBorderColor: '#fff',
                    pointRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                resizeDelay: 200, // Debounce resize to prevent loops
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    y: {
                        grid: { color: 'rgba(255, 255, 255, 0.05)' },
                        ticks: { color: '#9090a0' }
                    },
                    x: {
                        grid: { display: false },
                        ticks: { color: '#9090a0' }
                    }
                }
            }
        });
    }

    // System Log Simulation
    const logsContainer = document.getElementById('systemLogs');
    const logMessages = [
        "Inference kernel initialized.",
        "Neural pathway Cipher-7 optimized.",
        "Detected unauthorized access attempt from IP: 192.168.1.104",
        "Memory leak detected in Segment-B. Auto-cleanup engaged.",
        "Model 'Nova-Beta' reached 98.4% accuracy.",
        "Backup synchronization complete.",
        "Syncing data lake with local nodes...",
        "Neural core temperature stabilized at 34°C."
    ];

    function addLog() {
        const time = new Date().toLocaleTimeString('en-GB', { hour12: false });
        const msg = logMessages[Math.floor(Math.random() * logMessages.length)];
        const isWarn = msg.includes("Unauthorized") || msg.includes("leak");
        
        const logEntry = document.createElement('div');
        logEntry.className = 'log-entry';
        logEntry.innerHTML = `
            <span class="log-time">[${time}]</span>
            <span class="log-type ${isWarn ? 'warn' : 'info'}">${isWarn ? 'WARN:' : 'INFO:'}</span>
            <span class="log-msg">${msg}</span>
        `;
        
        logsContainer.prepend(logEntry);
        
        if (logsContainer.children.length > 50) {
            logsContainer.removeChild(logsContainer.lastChild);
        }
    }

    // Initial logs
    for(let i=0; i<5; i++) setTimeout(addLog, i * 500);

    // Periodic logs
    setInterval(addLog, 4000);

    // Dynamic stat updates
    setInterval(() => {
        const cpuStat = document.querySelector('.stats-row .stat-card:nth-child(2) .stat-value');
        const cpuBar = document.querySelector('.stats-row .stat-card:nth-child(2) .progress-bar');
        const newVal = (Math.random() * 20 + 30).toFixed(1);
        cpuStat.textContent = newVal + '%';
        cpuBar.style.width = newVal + '%';
    }, 3000);

    // Modal Interaction
    const modal = document.getElementById('accessModal');
    const closeBtn = document.querySelector('.close-modal');
    const authBtn = document.querySelector('.btn-auth');
    const navLinks = document.querySelectorAll('nav a:not(.active)');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            modal.style.display = 'block';
        });
    });

    closeBtn.addEventListener('click', () => {
        modal.style.display = 'none';
    });

    authBtn.addEventListener('click', () => {
        alert('Clearance key accepted. Accessing neural pathways...');
        modal.style.display = 'none';
    });

    window.onclick = (e) => {
        if (e.target == modal) modal.style.display = 'none';
    };
});
