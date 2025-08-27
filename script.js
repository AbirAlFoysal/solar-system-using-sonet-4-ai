// Solar System Interactive Controls
document.addEventListener('DOMContentLoaded', function() {
    const container = document.querySelector('.container');
    const pauseBtn = document.getElementById('pauseBtn');
    const speedBtn = document.getElementById('speedBtn');
    const planets = document.querySelectorAll('.planet');
    
    let isPaused = false;
    let isFastSpeed = false;
    
    // Planet information with detailed scientific data
    const planetInfo = {
        mercury: {
            name: "Mercury",
            distance: "57.9 million km from Sun",
            radius: "2,439.7 km",
            mass: "3.3011 × 10²³ kg",
            temperature: "-170°C to 427°C",
            dayLength: "58.6 Earth days",
            yearLength: "88 Earth days",
            facts: [
                "🔥 Smallest planet in our solar system",
                "⭐ Closest to the Sun - extreme temperature variations",
                "🌡️ Surface can reach 427°C during day, -170°C at night",
                "🌍 No atmosphere to retain heat",
                "⏰ One Mercury day = 58.6 Earth days",
                "🚀 Orbital speed: 47.87 km/s (fastest in solar system)"
            ]
        },
        venus: {
            name: "Venus",
            distance: "108.2 million km from Sun",
            radius: "6,051.8 km", 
            mass: "4.8675 × 10²⁴ kg",
            temperature: "462°C (constant)",
            dayLength: "243 Earth days",
            yearLength: "225 Earth days",
            facts: [
                "🔥 Hottest planet in our solar system",
                "🌫️ Thick atmosphere of 96.5% carbon dioxide",
                "🔄 Rotates backwards (retrograde rotation)",
                "🌡️ Surface temperature: constant 462°C",
                "💨 Atmospheric pressure: 90x Earth's surface pressure",
                "☁️ Covered in sulfuric acid clouds"
            ]
        },
        earth: {
            name: "Earth",
            distance: "149.6 million km from Sun",
            radius: "6,371 km",
            mass: "5.972 × 10²⁴ kg",
            temperature: "-89°C to 57°C",
            dayLength: "24 hours",
            yearLength: "365.25 days",
            facts: [
                "🏠 Our home planet - the only known planet with life",
                "🌊 71% of surface covered by water",
                "🌍 Atmosphere: 78% nitrogen, 21% oxygen",
                "🌙 Has one natural satellite: the Moon",
                "🛡️ Magnetic field protects from solar radiation",
                "🌈 Perfect distance from Sun for liquid water"
            ]
        },
        mars: {
            name: "Mars",
            distance: "227.9 million km from Sun",
            radius: "3,389.5 km",
            mass: "6.4171 × 10²³ kg",
            temperature: "-87°C to -5°C",
            dayLength: "24.6 hours",
            yearLength: "687 Earth days",
            facts: [
                "🔴 Known as the Red Planet due to iron oxide",
                "🌋 Home to Olympus Mons - largest volcano in solar system",
                "❄️ Polar ice caps made of water and frozen CO₂",
                "🌙 Two small moons: Phobos and Deimos",
                "🌬️ Thin atmosphere, mostly carbon dioxide",
                "🚀 Target for future human missions"
            ]
        },
        jupiter: {
            name: "Jupiter",
            distance: "778.5 million km from Sun",
            radius: "69,911 km",
            mass: "1.8982 × 10²⁷ kg",
            temperature: "-108°C (cloud tops)",
            dayLength: "9.9 hours",
            yearLength: "11.9 Earth years",
            facts: [
                "👑 Largest planet in our solar system",
                "🌪️ Famous Great Red Spot - storm larger than Earth",
                "🌟 Gas giant - mostly hydrogen and helium",
                "🌙 Over 80 known moons including Io, Europa, Ganymede, Callisto",
                "🛡️ Acts as solar system's vacuum cleaner for asteroids",
                "⚡ Strongest magnetic field of all planets"
            ]
        },
        saturn: {
            name: "Saturn",
            distance: "1.43 billion km from Sun",
            radius: "58,232 km",
            mass: "5.6834 × 10²⁶ kg",
            temperature: "-139°C (cloud tops)",
            dayLength: "10.7 hours",
            yearLength: "29.4 Earth years",
            facts: [
                "💍 Famous for its spectacular ring system",
                "🪶 Least dense planet - would float on water!",
                "🌙 Over 80 known moons, largest is Titan",
                "💎 Rings made of ice particles and rocky debris",
                "🌊 Moon Enceladus has subsurface ocean",
                "🌪️ Hexagonal storm at north pole"
            ]
        },
        uranus: {
            name: "Uranus",
            distance: "2.87 billion km from Sun",
            radius: "25,362 km",
            mass: "8.6810 × 10²⁵ kg",
            temperature: "-197°C",
            dayLength: "17.2 hours",
            yearLength: "84 Earth years",
            facts: [
                "🔄 Rotates on its side (98° axial tilt)",
                "🧊 Coldest planetary atmosphere in solar system",
                "💍 Has 13 known rings (much fainter than Saturn's)",
                "🌙 27 known moons named after Shakespeare characters",
                "💎 Made of water, methane, and ammonia ices",
                "🌀 Extreme seasons due to sideways rotation"
            ]
        },
        neptune: {
            name: "Neptune",
            distance: "4.50 billion km from Sun",
            radius: "24,622 km",
            mass: "1.02413 × 10²⁶ kg",
            temperature: "-201°C",
            dayLength: "16.1 hours",
            yearLength: "164.8 Earth years",
            facts: [
                "💨 Windiest planet - winds up to 2,100 km/h",
                "💙 Beautiful deep blue color from methane in atmosphere",
                "🌙 14 known moons, largest is Triton",
                "🔍 Discovered through mathematical predictions (1846)",
                "❄️ Made of water, methane, and ammonia ices",
                "🌪️ Great Dark Spot - massive storm system"
            ]
        }
    };
    
    // Pause/Resume animation
    pauseBtn.addEventListener('click', function() {
        isPaused = !isPaused;
        
        if (isPaused) {
            container.classList.add('paused');
            pauseBtn.textContent = 'Resume Animation';
        } else {
            container.classList.remove('paused');
            pauseBtn.textContent = 'Pause Animation';
        }
    });
    
    // Toggle animation speed
    speedBtn.addEventListener('click', function() {
        isFastSpeed = !isFastSpeed;
        
        if (isFastSpeed) {
            container.classList.add('fast-speed');
            speedBtn.textContent = 'Normal Speed';
        } else {
            container.classList.remove('fast-speed');
            speedBtn.textContent = 'Fast Speed';
        }
    });
    
    // Planet click events
    planets.forEach(planet => {
        planet.addEventListener('click', function(e) {
            e.stopPropagation();
            
            const planetClass = Array.from(planet.classList).find(cls => 
                cls !== 'planet' && planetInfo[cls]
            );
            
            if (planetClass && planetInfo[planetClass]) {
                showPlanetInfo(planetInfo[planetClass]);
            }
        });
        
        // Add hover sound effect (visual feedback)
        planet.addEventListener('mouseenter', function() {
            this.style.filter = 'brightness(1.3)';
        });
        
        planet.addEventListener('mouseleave', function() {
            this.style.filter = 'brightness(1)';
        });
    });
    
    // Show planet information modal
    function showPlanetInfo(info) {
        // Remove existing modal if any
        const existingModal = document.querySelector('.planet-modal');
        if (existingModal) {
            existingModal.remove();
        }
        
        // Create modal
        const modal = document.createElement('div');
        modal.className = 'planet-modal';
        modal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>${info.name}</h2>
                <p class="distance">${info.distance}</p>
                <div class="planet-stats">
                    <div class="stat-row">
                        <span class="stat-label">🌍 Radius:</span>
                        <span class="stat-value">${info.radius}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">⚖️ Mass:</span>
                        <span class="stat-value">${info.mass}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">🌡️ Temperature:</span>
                        <span class="stat-value">${info.temperature}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">🌅 Day Length:</span>
                        <span class="stat-value">${info.dayLength}</span>
                    </div>
                    <div class="stat-row">
                        <span class="stat-label">📅 Year Length:</span>
                        <span class="stat-value">${info.yearLength}</span>
                    </div>
                </div>
                <h3 style="color: #ffd700; margin: 20px 0 10px 0; text-align: center;">Fascinating Facts</h3>
                <ul class="facts">
                    ${info.facts.map(fact => `<li>${fact}</li>`).join('')}
                </ul>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Close modal events
        const closeBtn = modal.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => modal.remove());
        
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                modal.remove();
            }
        });
        
        // Close with Escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && document.querySelector('.planet-modal')) {
                document.querySelector('.planet-modal').remove();
            }
        });
    }
    
    // Keyboard controls
    document.addEventListener('keydown', function(e) {
        switch(e.key) {
            case ' ': // Spacebar to pause/resume
                e.preventDefault();
                pauseBtn.click();
                break;
            case 's': // S key to toggle speed
            case 'S':
                speedBtn.click();
                break;
        }
    });
    
    // Add some ambient interactivity
    const solarSystem = document.querySelector('.solar-system');
    let mouseX = 0;
    let mouseY = 0;
    
    document.addEventListener('mousemove', function(e) {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = (e.clientY / window.innerHeight) * 2 - 1;
        
        // Subtle parallax effect for the solar system
        const translateX = mouseX * 5;
        const translateY = mouseY * 5;
        
        solarSystem.style.transform = `translate(${translateX}px, ${translateY}px)`;
    });
    
    // Performance optimization: reduce animations when tab is not visible
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            container.classList.add('paused');
        } else if (!isPaused) {
            container.classList.remove('paused');
        }
    });
    
    // Shooting stars effect
    function createShootingStar() {
        const star = document.createElement('div');
        star.className = 'shooting-star';
        
        // Random starting position (top or left edge)
        const side = Math.random();
        let startX, startY, endX, endY;
        
        if (side < 0.5) {
            // Start from top
            startX = Math.random() * window.innerWidth;
            startY = 0;
            endX = startX + (Math.random() - 0.5) * 800;
            endY = Math.random() * window.innerHeight;
        } else {
            // Start from left
            startX = 0;
            startY = Math.random() * window.innerHeight;
            endX = Math.random() * window.innerWidth;
            endY = startY + (Math.random() - 0.5) * 600;
        }
        
        star.style.left = startX + 'px';
        star.style.top = startY + 'px';
        star.style.setProperty('--tx', (endX - startX) + 'px');
        star.style.setProperty('--ty', (endY - startY) + 'px');
        
        document.body.appendChild(star);
        
        // Remove after animation
        setTimeout(() => {
            if (star.parentNode) {
                star.remove();
            }
        }, 2000);
    }
    
    // Create shooting stars at random intervals
    function scheduleShootingStar() {
        setTimeout(() => {
createShootingStar();
            scheduleShootingStar(); // Schedule next one
        }, Math.random() * 5000 + 1000); // Between 1-6 seconds
    }
    
    // UFO easter egg
    function createUFO() {
        const ufo = document.createElement('div');
        ufo.className = 'ufo';
        
        // Random vertical position
        const startY = Math.random() * (window.innerHeight * 0.6) + (window.innerHeight * 0.2);
        ufo.style.top = startY + 'px';
        
        // Add UFO details
        ufo.innerHTML = `
            <div style="
                width: 100%;
                height: 60%;
                background: linear-gradient(45deg, #666, #999, #666);
                border-radius: 50% 50% 50% 50% / 60% 60% 40% 40%;
                position: relative;
            ">
                <div style="
                    position: absolute;
                    top: -30%;
                    left: 30%;
                    width: 40%;
                    height: 60%;
                    background: linear-gradient(135deg, #444, #777);
                    border-radius: 50%;
                    opacity: 0.8;
                "></div>
            </div>
            <div style="
                position: absolute;
                bottom: -5px;
                left: 10%;
                width: 80%;
                height: 8px;
                background: linear-gradient(90deg, transparent, #0f0, #0f0, #0f0, transparent);
                border-radius: 10px;
                opacity: 0.7;
                animation: ufoLights 0.5s ease-in-out infinite alternate;
            "></div>
        `;
        
        document.body.appendChild(ufo);
        
        // Remove after animation
        setTimeout(() => {
            if (ufo.parentNode) {
                ufo.remove();
            }
        }, 15000);
    }
    
    // Schedule UFO appearances
    function scheduleUFO() {
        setTimeout(() => {
createUFO();
            scheduleUFO(); // Schedule next one
        }, Math.random() * 60000 + 30000); // Between 0.5-1.5 minutes
    }
    
    // Start special effects
    scheduleShootingStar();
    scheduleUFO();
    
    // Initialize with a welcome message
    setTimeout(() => {
        if (!document.querySelector('.planet-modal')) {
            showWelcomeMessage();
        }
    }, 2000);
    
    function showWelcomeMessage() {
        const welcomeModal = document.createElement('div');
        welcomeModal.className = 'planet-modal welcome-modal';
        welcomeModal.innerHTML = `
            <div class="modal-content">
                <span class="close-modal">&times;</span>
                <h2>🌟 Welcome to Our Solar System! 🌟</h2>
                <div class="welcome-content">
                    <p>Explore the wonders of our cosmic neighborhood:</p>
                    <ul>
                        <li>🖱️ <strong>Click on any planet</strong> to learn fascinating facts</li>
                        <li>⏸️ <strong>Spacebar</strong> to pause/resume the animation</li>
                        <li>⚡ <strong>S key</strong> to toggle between normal and fast speed</li>
                        <li>🎯 <strong>Hover over planets</strong> to see their names</li>
                    </ul>
                    <p class="enjoy">Enjoy your journey through space! 🚀</p>
                </div>
            </div>
        `;
        
        document.body.appendChild(welcomeModal);
        
        const closeBtn = welcomeModal.querySelector('.close-modal');
        closeBtn.addEventListener('click', () => welcomeModal.remove());
        
        welcomeModal.addEventListener('click', function(e) {
            if (e.target === welcomeModal) {
                welcomeModal.remove();
            }
        });
        
        // Auto-close after 8 seconds
        setTimeout(() => {
            if (document.body.contains(welcomeModal)) {
                welcomeModal.remove();
            }
        }, 8000);
    }
});

// Add modal styles dynamically
const modalStyles = `
    .planet-modal {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        backdrop-filter: blur(5px);
    }
    
    .modal-content {
        background: linear-gradient(135deg, rgba(0, 50, 100, 0.9), rgba(0, 0, 50, 0.9));
        padding: 30px;
        border-radius: 15px;
        max-width: 500px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
        position: relative;
        border: 2px solid rgba(255, 255, 255, 0.2);
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.5);
        animation: modalAppear 0.3s ease-out;
    }
    
    @keyframes modalAppear {
        from {
            opacity: 0;
            transform: scale(0.8) translateY(-50px);
        }
        to {
            opacity: 1;
            transform: scale(1) translateY(0);
        }
    }
    
    .close-modal {
        position: absolute;
        top: 15px;
        right: 20px;
        font-size: 28px;
        font-weight: bold;
        color: #fff;
        cursor: pointer;
        transition: color 0.3s ease;
    }
    
    .close-modal:hover {
        color: #ff6b6b;
    }
    
    .modal-content h2 {
        color: #ffd700;
        margin-bottom: 15px;
        font-size: 1.8rem;
        text-align: center;
    }
    
    .distance {
        color: #87ceeb;
        font-size: 1.1rem;
        text-align: center;
        margin-bottom: 20px;
        font-style: italic;
    }
    
    .planet-stats {
        background: rgba(255, 255, 255, 0.05);
        border-radius: 10px;
        padding: 15px;
        margin: 15px 0;
        border: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .stat-row {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 8px 0;
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .stat-row:last-child {
        border-bottom: none;
    }
    
    .stat-label {
        color: #87ceeb;
        font-weight: bold;
        flex: 1;
    }
    
    .stat-value {
        color: #fff;
        text-align: right;
        flex: 1;
        font-family: monospace;
    }
    
    .facts {
        list-style: none;
        padding: 0;
    }
    
    .facts li {
        background: rgba(255, 255, 255, 0.1);
        margin: 10px 0;
        padding: 12px 15px;
        border-radius: 8px;
        border-left: 4px solid #ffd700;
        transition: background 0.3s ease;
    }
    
    .facts li:hover {
        background: rgba(255, 255, 255, 0.2);
    }
    
    .welcome-content {
        text-align: left;
    }
    
    .welcome-content ul {
        margin: 20px 0;
        padding-left: 0;
        list-style: none;
    }
    
    .welcome-content li {
        background: rgba(255, 255, 255, 0.1);
        margin: 10px 0;
        padding: 12px 15px;
        border-radius: 8px;
        border-left: 4px solid #4a9eff;
    }
    
    .enjoy {
        text-align: center;
        font-size: 1.1rem;
        color: #ffd700;
        margin-top: 20px;
        font-weight: bold;
    }
    
    @media (max-width: 600px) {
        .modal-content {
            padding: 20px;
            margin: 20px;
        }
        
        .modal-content h2 {
            font-size: 1.5rem;
        }
    }
`;

// Inject modal styles
const styleSheet = document.createElement('style');
styleSheet.textContent = modalStyles;
document.head.appendChild(styleSheet);
