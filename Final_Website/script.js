document.addEventListener('DOMContentLoaded', () => {
    // --- 1. INTRO & AUDIO ---
    const introOverlay = document.getElementById('intro-overlay');
    const startBtn = document.getElementById('start-btn');
    const bgMusic = document.getElementById('bg-music');
    const musicToggle = document.getElementById('music-toggle');
    let musicPlaying = false;

    startBtn.addEventListener('click', () => {
        introOverlay.style.opacity = '0';
        setTimeout(() => introOverlay.style.display = 'none', 1000);
        
        bgMusic.play().catch(e => console.log("Audio play blocked", e));
        musicPlaying = true;
        
        // Start animations
        initHeroSlideshow();
        initTypeWriter();
    });

    musicToggle.addEventListener('click', () => {
        if (musicPlaying) {
            bgMusic.pause();
            musicToggle.querySelector('.icon').textContent = '🔇';
        } else {
            bgMusic.play();
            musicToggle.querySelector('.icon').textContent = '🎵';
        }
        musicPlaying = !musicPlaying;
    });

    // --- 2. THREE.JS BACKGROUND PARTICLES ---
    const canvas = document.getElementById('bg-canvas');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);

    const particlesCount = 150;
    const posArray = new Float32Array(particlesCount * 3);

    for (let i = 0; i < particlesCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 10;
    }

    const particlesGeometry = new THREE.BufferGeometry();
    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.02,
        color: 0xff4d6d,
        transparent: true,
        opacity: 0.8
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    camera.position.z = 3;

    function animateParticles() {
        requestAnimationFrame(animateParticles);
        particlesMesh.rotation.y += 0.001;
        particlesMesh.rotation.x += 0.0005;
        renderer.render(scene, camera);
    }
    animateParticles();

    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

    // --- 3. HERO SLIDESHOW ---
    function initHeroSlideshow() {
        const slides = document.querySelectorAll('.hero-bg-slideshow .slide');
        let currentSlide = 0;
        setInterval(() => {
            slides[currentSlide].classList.remove('active');
            currentSlide = (currentSlide + 1) % slides.length;
            slides[currentSlide].classList.add('active');
        }, 5000);
    }

    // --- 4. TYPEWRITER EFFECT ---
    function initTypeWriter() {
        gsap.to("#typing-name", {
            duration: 2,
            text: "HARISHSELVAN ❤️",
            ease: "none",
            delay: 0.5
        });
    }

    // --- 5. GSAP SCROLL TRIGGER ANIMATIONS ---
    gsap.registerPlugin(ScrollTrigger);

    // Fade in sections
    gsap.utils.toArray('.panel').forEach(section => {
        gsap.from(section.querySelector('.section-header'), {
            scrollTrigger: {
                trigger: section,
                start: "top 80%",
            },
            opacity: 0,
            y: 50,
            duration: 1,
            ease: "power2.out"
        });
    });

    // Polaroid animations
    gsap.from('.polaroid-frame.p1', {
        scrollTrigger: { trigger: '#childhood', start: "top 60%" },
        x: -100,
        opacity: 0,
        rotation: -20,
        duration: 1.5
    });

    gsap.from('.polaroid-frame.p2', {
        scrollTrigger: { trigger: '#childhood', start: "top 60%" },
        x: 100,
        opacity: 0,
        rotation: 20,
        duration: 1.5
    });

    // Timeline steps
    gsap.utils.toArray('.timeline-step').forEach((step, i) => {
        gsap.from(step, {
            scrollTrigger: {
                trigger: step,
                start: "top 85%",
            },
            opacity: 0,
            x: i % 2 === 0 ? 50 : -50,
            duration: 1,
            ease: "power2.out"
        });
    });

    // Gallery items reveal
    gsap.utils.toArray('.gallery-item').forEach((item, i) => {
        gsap.from(item, {
            scrollTrigger: {
                trigger: item,
                start: "top 90%",
            },
            opacity: 0,
            scale: 0.8,
            duration: 0.8,
            delay: i % 3 * 0.2
        });
    });

    // --- 6. CAKE BLOWING INTERACTION ---
    const cakeWrapper = document.getElementById('cake-wrapper');
    const flames = document.querySelectorAll('.candle-flame');
    const cakeReveal = document.getElementById('cake-reveal');
    let candlesBlown = false;

    cakeWrapper.addEventListener('click', () => {
        if (!candlesBlown) {
            // Blow out flames
            flames.forEach(flame => {
                gsap.to(flame, { opacity: 0, scale: 0, duration: 0.5 });
            });
            
            // Interaction effects
            document.body.style.backgroundColor = '#000';
            
            // Show reveal
            setTimeout(() => {
                cakeReveal.classList.remove('hidden');
                gsap.from('.reveal-content', { opacity: 0, y: 30, duration: 1 });
                
                // Fireworks burst!
                confetti({
                    particleCount: 150,
                    spread: 70,
                    origin: { y: 0.6 },
                    colors: ['#ff4d6d', '#ffd700', '#ffffff']
                });
            }, 1000);

            candlesBlown = true;
        }
    });

    // --- 7. FINALE FIREWORKS ---
    ScrollTrigger.create({
        trigger: "#finale",
        start: "top center",
        onEnter: () => {
            const end = Date.now() + (15 * 1000);

            const colors = ['#ff4d6d', '#ffd700', '#ffffff'];

            (function frame() {
                confetti({
                    particleCount: 3,
                    angle: 60,
                    spread: 55,
                    origin: { x: 0 },
                    colors: colors
                });
                confetti({
                    particleCount: 3,
                    angle: 120,
                    spread: 55,
                    origin: { x: 1 },
                    colors: colors
                });

                if (Date.now() < end) {
                    requestAnimationFrame(frame);
                }
            }());
        }
    });

});
