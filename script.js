document.addEventListener('DOMContentLoaded', function() {

    // Theme Switcher
    var themeToggle = document.getElementById('themeToggle');
    var themeDropdown = document.getElementById('themeDropdown');
    var themeOptions = document.querySelectorAll('.theme-option');

    // Theme icons
    var themeIcons = {
        light: 'fa-sun',
        dark: 'fa-moon',
        blue: 'fa-tint',
        green: 'fa-terminal',
        orange: 'fa-fire',
        pink: 'fa-heart'
    };

    // Set theme function
    function setTheme(theme) {
        document.documentElement.setAttribute('data-theme', theme);

        // Update toggle button icon
        if (themeToggle) {
            var icon = themeToggle.querySelector('i');
            if (icon) {
                icon.className = 'fas ' + (themeIcons[theme] || 'fa-moon');
            }
        }

        // Highlight active theme option
        themeOptions.forEach(function(opt) {
            if (opt.getAttribute('data-theme') === theme) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
        });

        // Toggle Matrix rain for cyber hacker theme
        if (theme === 'green') {
            startMatrixRain();
        } else {
            stopMatrixRain();
        }
    }

    // Load saved theme
    var savedTheme = 'dark';
    try {
        savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
    } catch(e) {}
    setTheme(savedTheme);

    // Toggle theme dropdown
    if (themeToggle) {
        themeToggle.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            if (themeDropdown) {
                themeDropdown.classList.toggle('active');
            }
        });
    }

    // Close dropdown when clicking outside
    document.addEventListener('click', function(e) {
        if (themeDropdown && themeToggle) {
            if (!themeToggle.contains(e.target) && !themeDropdown.contains(e.target)) {
                themeDropdown.classList.remove('active');
            }
        }
    });

    // Theme option click handlers
    themeOptions.forEach(function(option) {
        option.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            var theme = this.getAttribute('data-theme');
            if (theme) {
                setTheme(theme);
                try {
                    localStorage.setItem('portfolio-theme', theme);
                } catch(err) {}
                setTimeout(function() {
                    if (themeDropdown) {
                        themeDropdown.classList.remove('active');
                    }
                }, 150);
            }
        });
    });

    // ===== Matrix Digital Rain Effect =====
    var matrixCanvas = null;
    var matrixCtx = null;
    var matrixAnimationId = null;
    var matrixDrops = [];
    var matrixResizeHandler = null;

    function startMatrixRain() {
        if (matrixCanvas) return;

        matrixCanvas = document.createElement('canvas');
        matrixCanvas.id = 'matrixRain';
        matrixCanvas.style.position = 'fixed';
        matrixCanvas.style.top = '0';
        matrixCanvas.style.left = '0';
        matrixCanvas.style.width = '100%';
        matrixCanvas.style.height = '100%';
        matrixCanvas.style.zIndex = '0';
        matrixCanvas.style.pointerEvents = 'none';
        matrixCanvas.style.opacity = '1';
        document.body.insertBefore(matrixCanvas, document.body.firstChild);

        matrixCtx = matrixCanvas.getContext('2d');

        var chars = '01$01$01$01$10$10$';
        var fontSize = 16;

        function initDrops() {
            var columns = Math.floor(matrixCanvas.width / 18);
            matrixDrops = [];
            for (var i = 0; i < columns; i++) {
                matrixDrops[i] = Math.random() * -100;
            }
        }

        function resizeCanvas() {
            matrixCanvas.width = window.innerWidth;
            matrixCanvas.height = window.innerHeight;
            initDrops();
        }

        function drawMatrix() {
            matrixCtx.fillStyle = 'rgba(0, 0, 0, 0.08)';
            matrixCtx.fillRect(0, 0, matrixCanvas.width, matrixCanvas.height);

            for (var i = 0; i < matrixDrops.length; i++) {
                var charIndex = Math.floor(Math.random() * chars.length);
                var c = chars[charIndex];
                var x = i * 18;
                var y = matrixDrops[i] * fontSize;
                var brightness = Math.random() * 0.5 + 0.5;

                if (c === '$') {
                    matrixCtx.fillStyle = 'rgba(0, 255, 100, ' + (brightness * 0.9 + 0.1) + ')';
                    matrixCtx.font = 'bold ' + fontSize + 'px Courier New';
                    matrixCtx.shadowColor = '#00ff41';
                    matrixCtx.shadowBlur = 8;
                } else {
                    matrixCtx.fillStyle = 'rgba(0, 255, 65, ' + (brightness * 0.8 + 0.2) + ')';
                    matrixCtx.font = fontSize + 'px Courier New';
                    matrixCtx.shadowColor = '#00ff41';
                    matrixCtx.shadowBlur = 4;
                }

                matrixCtx.fillText(c, x, y);
                matrixCtx.shadowBlur = 0;

                if (Math.random() > 0.92) {
                    matrixCtx.fillStyle = 'rgba(200, 255, 200, 1)';
                    matrixCtx.shadowColor = '#ffffff';
                    matrixCtx.shadowBlur = 12;
                    matrixCtx.fillText(c, x, y);
                    matrixCtx.shadowBlur = 0;
                }

                if (y > matrixCanvas.height && Math.random() > 0.975) {
                    matrixDrops[i] = 0;
                }
                matrixDrops[i] += 0.6 + Math.random() * 0.4;
            }

            matrixAnimationId = requestAnimationFrame(drawMatrix);
        }

        resizeCanvas();
        matrixResizeHandler = resizeCanvas;
        window.addEventListener('resize', matrixResizeHandler);
        drawMatrix();
    }

    function stopMatrixRain() {
        if (matrixAnimationId) {
            cancelAnimationFrame(matrixAnimationId);
            matrixAnimationId = null;
        }
        if (matrixCanvas && matrixCanvas.parentNode) {
            if (matrixResizeHandler) {
                window.removeEventListener('resize', matrixResizeHandler);
                matrixResizeHandler = null;
            }
            matrixCanvas.parentNode.removeChild(matrixCanvas);
            matrixCanvas = null;
            matrixCtx = null;
            matrixDrops = [];
        }
    }

    // Mobile Navigation Toggle
    var hamburger = document.querySelector('.hamburger');
    var navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            if (navLinks) navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking a link
    document.querySelectorAll('.nav-links a').forEach(function(link) {
        link.addEventListener('click', function() {
            if (hamburger) hamburger.classList.remove('active');
            if (navLinks) navLinks.classList.remove('active');
        });
    });

    // Smooth scroll for navigation links
    document.querySelectorAll('a[href^="#"]').forEach(function(anchor) {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            var targetSelector = this.getAttribute('href');
            var target = document.querySelector(targetSelector);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Form submission
    var contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            alert('Thank you for your message! I will get back to you soon.');
            this.reset();
        });
    }

    // Add animation on scroll
    function animateOnScroll() {
        var elements = document.querySelectorAll('.skill-card, .project-card, .timeline-content');
        elements.forEach(function(element) {
            var elementTop = element.getBoundingClientRect().top;
            var windowHeight = window.innerHeight;
            if (elementTop < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Set initial styles for animation
    document.querySelectorAll('.skill-card, .project-card, .timeline-content').forEach(function(element) {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });

    window.addEventListener('scroll', animateOnScroll);
    animateOnScroll();

    // Active navigation link on scroll
    var sections = document.querySelectorAll('section[id]');

    window.addEventListener('scroll', function() {
        var current = '';
        sections.forEach(function(section) {
            var sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });
        document.querySelectorAll('.nav-links a').forEach(function(link) {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) {
                link.classList.add('active');
            }
        });
    });

});
