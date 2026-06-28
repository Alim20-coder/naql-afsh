
 
document.addEventListener('DOMContentLoaded', () => {
 
    // ===========================
    // 1. Set current year in footer
    // ===========================
    const yearEl = document.getElementById('current-year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();
 
 
    // ===========================
    // 2. Hamburger Menu
    // ===========================
    const hamburger = document.querySelector('.hamburger-menu');
    const navWrapper = document.querySelector('.main-nav-wrapper');
 
    if (hamburger && navWrapper) {
        hamburger.addEventListener('click', () => {
            navWrapper.classList.toggle('open');
            hamburger.classList.toggle('open');
            document.body.style.overflow = navWrapper.classList.contains('open') ? 'hidden' : '';
        });
 
        // Close on nav link click
        navWrapper.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navWrapper.classList.remove('open');
                hamburger.classList.remove('open');
                document.body.style.overflow = '';
            });
        });
 
        // Close on outside click
        document.addEventListener('click', (e) => {
            if (!navWrapper.contains(e.target) && !hamburger.contains(e.target)) {
                navWrapper.classList.remove('open');
                hamburger.classList.remove('open');
                document.body.style.overflow = '';
            }
        });
    }
 
 
    // ===========================
    // 3. Header Scroll Effect
    // ===========================
    const header = document.getElementById('main-header');
    let lastScroll = 0;
 
    window.addEventListener('scroll', () => {
        const currentScroll = window.pageYOffset;
 
        if (currentScroll > 80) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
 
        lastScroll = currentScroll;
    }, { passive: true });
 
 
    // ===========================
    // 4. Active Nav Link on Scroll
    // ===========================
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
 
    function setActiveLink() {
        const scrollPos = window.scrollY + 120;
        let activeSet = false;
 
        sections.forEach(section => {
            const top = section.offsetTop;
            const bottom = top + section.offsetHeight;
            const id = section.getAttribute('id');
 
            if (scrollPos >= top && scrollPos < bottom && !activeSet) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === '#' + id) {
                        link.classList.add('active');
                        activeSet = true;
                    }
                });
            }
        });
    }
 
    window.addEventListener('scroll', setActiveLink, { passive: true });
    setActiveLink();
 
 
    // ===========================
    // 5. Smooth Scroll for all anchor links
    // ===========================
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const headerH = header ? header.offsetHeight : 75;
                const targetTop = target.getBoundingClientRect().top + window.pageYOffset - headerH;
                window.scrollTo({ top: targetTop, behavior: 'smooth' });
            }
        });
    });
 
 
    // ===========================
    // 6. Intersection Observer – Fade-In Animations
    // ===========================
    const animateEls = document.querySelectorAll(
        '.feature-item, .service-card, .step-item, .work-item, .review-card, .material-item, .location-main-card, .loc-tag, .about-feat-item'
    );
 
    const fadeOpts = {
        threshold: 0.12,
        rootMargin: '0px 0px -40px 0px'
    };
 
    const fadeObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.style.opacity = '1';
                    entry.target.style.transform = 'translateY(0)';
                }, delay * 1000);
                fadeObserver.unobserve(entry.target);
            }
        });
    }, fadeOpts);
 
    animateEls.forEach((el, idx) => {
        if (!el.classList.contains('feature-item')) {
            el.style.opacity = '0';
            el.style.transform = 'translateY(28px)';
            el.style.transition = 'opacity 0.55s ease, transform 0.55s ease';
            el.dataset.delay = (idx % 4) * 0.08;
        }
        fadeObserver.observe(el);
    });
 
 
    // ===========================
    // 7. Counter Animation for Hero Stats
    // ===========================
    const counters = document.querySelectorAll('.stat-num');
    let countersAnimated = false;
 
    function animateCounters() {
        if (countersAnimated) return;
        countersAnimated = true;
 
        counters.forEach(counter => {
            const rawText = counter.textContent.trim();
            const hasPlus = rawText.includes('+');
            const hasSlash = rawText.includes('/');
            const hasPercent = rawText.includes('%');
            if (hasSlash) return; // Skip "24/7"
 
            const numMatch = rawText.match(/[\d.]+/);
            if (!numMatch) return;
            const target = parseFloat(numMatch[0]);
            const suffix = hasPlus ? '+' : hasPercent ? '%' : '';
            const duration = 1800;
            const step = 16;
            const steps = duration / step;
            let current = 0;
            const increment = target / steps;
 
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                counter.textContent = (target % 1 === 0 ? Math.floor(current) : current.toFixed(1)) + suffix;
            }, step);
        });
    }
 
    const heroStats = document.querySelector('.hero-stats');
    if (heroStats) {
        const statsObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) animateCounters();
        }, { threshold: 0.5 });
        statsObserver.observe(heroStats);
    }
 
 
    // ===========================
    // 8. Reviews Summary Counter
    // ===========================
    function animateSummaryCounters() {
        document.querySelectorAll('.summary-item strong').forEach(el => {
            const raw = el.textContent;
            if (raw.includes('/')) return;
            const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
            const suffix = raw.replace(/[0-9.]/g, '');
            if (!num) return;
            let cur = 0;
            const inc = num / 60;
            const timer = setInterval(() => {
                cur += inc;
                if (cur >= num) { cur = num; clearInterval(timer); }
                el.textContent = (raw.includes('.') ? cur.toFixed(1) : Math.floor(cur)) + suffix;
            }, 16);
        });
    }
 
    const reviewsSummary = document.querySelector('.reviews-summary');
    if (reviewsSummary) {
        const summaryObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                animateSummaryCounters();
                summaryObserver.disconnect();
            }
        }, { threshold: 0.5 });
        summaryObserver.observe(reviewsSummary);
    }
 
 
    // ===========================
    // 9. WhatsApp Form Submission
    // ===========================
    const sendBtn = document.getElementById('sendWhatsapp');
    if (sendBtn) {
        sendBtn.addEventListener('click', () => {
            const name = document.getElementById('name')?.value.trim() || '';
            const phone = document.getElementById('phone')?.value.trim() || '';
            const city = document.getElementById('city')?.value.trim() || '';
            const service = document.getElementById('service')?.value || '';
            const message = document.getElementById('message')?.value.trim() || '';
 
            if (!name) {
                showAlert('يرجى كتابة اسمك الكريم');
                document.getElementById('name')?.focus();
                return;
            }
            if (!phone || phone.length < 10) {
                showAlert('يرجى كتابة رقم جوال صحيح');
                document.getElementById('phone')?.focus();
                return;
            }
            if (!service) {
                showAlert('يرجى اختيار الخدمة المطلوبة');
                document.getElementById('service')?.focus();
                return;
            }
 
            const waNumber = '966530896496';
            const waText = encodeURIComponent(
`🚛 *طلب جديد - شركة النقل السريع*
 
👤 *الاسم:* ${name}
📱 *الجوال:* ${phone}
📍 *المدينة/الحي:* ${city || 'لم يُحدد'}
🔧 *الخدمة المطلوبة:* ${service}
📝 *تفاصيل إضافية:* ${message || 'لا يوجد'}
 
_تم إرسال الطلب من موقع شركة النقل السريع_`
            );
 
            window.open(`https://wa.me/${waNumber}?text=${waText}`, '_blank');
 
            // Animate button
            sendBtn.innerHTML = '<i class="fas fa-check-circle"></i> تم الإرسال بنجاح!';
            sendBtn.style.background = '#1a7a3c';
            setTimeout(() => {
                sendBtn.innerHTML = '<i class="fab fa-whatsapp"></i> إرسال عبر واتساب الآن';
                sendBtn.style.background = '';
            }, 4000);
        });
    }
 
    function showAlert(msg) {
        // Remove existing
        const old = document.querySelector('.form-alert');
        if (old) old.remove();
 
        const alert = document.createElement('div');
        alert.className = 'form-alert';
        alert.innerHTML = `<i class="fas fa-exclamation-circle"></i> ${msg}`;
        alert.style.cssText = `
            background: #fff3f3;
            border: 1px solid #e53e3e;
            color: #c53030;
            padding: 10px 16px;
            border-radius: 8px;
            margin-bottom: 14px;
            font-size: 0.93em;
            font-weight: 700;
            display: flex;
            align-items: center;
            gap: 8px;
            animation: fadeInUp 0.3s ease;
        `;
        sendBtn.parentElement.insertBefore(alert, sendBtn);
        setTimeout(() => alert.remove(), 4000);
    }
 
 
    // ===========================
    // 10. Input Focus Effects
    // ===========================
    document.querySelectorAll('.form-group input, .form-group select, .form-group textarea').forEach(el => {
        el.addEventListener('focus', () => {
            el.closest('.form-group').querySelector('label')?.classList.add('focused-label');
        });
        el.addEventListener('blur', () => {
            el.closest('.form-group').querySelector('label')?.classList.remove('focused-label');
        });
    });
 
 
    // ===========================
    // 11. Ticker Scroll Pause on Hover
    // ===========================
    const ticker = document.querySelector('.ticker-content');
    if (ticker) {
        ticker.addEventListener('mouseenter', () => {
            ticker.style.animationPlayState = 'paused';
        });
        ticker.addEventListener('mouseleave', () => {
            ticker.style.animationPlayState = 'running';
        });
    }
 
 
    // ===========================
    // 12. Work Gallery Lightbox (simple)
    // ===========================
    const workItems = document.querySelectorAll('.work-item');
    workItems.forEach(item => {
        item.addEventListener('click', () => {
            const img = item.querySelector('img');
            const caption = item.querySelector('.work-overlay span')?.textContent || '';
            if (!img) return;
 
            const overlay = document.createElement('div');
            overlay.style.cssText = `
                position:fixed; inset:0; background:rgba(0,0,0,0.92);
                z-index:9999; display:flex; flex-direction:column; align-items:center; 
                justify-content:center; padding:20px; cursor:zoom-out;
                animation: fadeInDown 0.25s ease;
            `;
            const imgEl = document.createElement('img');
            imgEl.src = img.src;
            imgEl.style.cssText = `
                max-width:92%; max-height:82vh; border-radius:12px;
                box-shadow: 0 20px 60px rgba(0,0,0,0.7);
            `;
            const cap = document.createElement('p');
            cap.textContent = caption;
            cap.style.cssText = `color:#fff; margin-top:16px; font-size:1.1em; font-weight:700; font-family:'Cairo',sans-serif;`;
            const closeBtn = document.createElement('button');
            closeBtn.innerHTML = '<i class="fas fa-times"></i>';
            closeBtn.style.cssText = `
                position:absolute; top:20px; right:20px; background:rgba(255,255,255,0.15);
                border:none; color:#fff; width:44px; height:44px; border-radius:50%;
                font-size:1.2em; cursor:pointer;
            `;
            overlay.appendChild(imgEl);
            overlay.appendChild(cap);
            overlay.appendChild(closeBtn);
            document.body.appendChild(overlay);
            document.body.style.overflow = 'hidden';
 
            const close = () => {
                overlay.remove();
                document.body.style.overflow = '';
            };
            overlay.addEventListener('click', close);
            closeBtn.addEventListener('click', close);
            document.addEventListener('keydown', function esc(e) {
                if (e.key === 'Escape') { close(); document.removeEventListener('keydown', esc); }
            });
        });
    });
 
 
    // ===========================
    // 13. Scroll to Top on Logo Click
    // ===========================
    const logoLink = document.querySelector('.logo-link');
    if (logoLink) {
        logoLink.addEventListener('click', (e) => {
            if (window.location.pathname === '/' || window.location.pathname.includes('index')) {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    }
 
 
    // ===========================
    // 14. Add JSON-LD Schema for SEO
    // ===========================
    const schema = {
        "@context": "https://schema.org",
        "@type": "MovingCompany",
        "name": "شركة النقل السريع لنقل العفش",
        "description": "أفضل شركة نقل اثاث في الدمام والخبر والجبيل والقطيف والاحساء والمنطقة الشرقية",
        "telephone": "+966530896496",
        "address": {
            "@type": "PostalAddress",
            "addressLocality": "الدمام",
            "addressRegion": "المنطقة الشرقية",
            "addressCountry": "SA"
        },
        "areaServed": ["الدمام", "الخبر", "الجبيل", "القطيف", "الاحساء", "بقيق", "الظهران", "سيهات", "الهفوف"],
        "openingHours": "Mo-Su 00:00-23:59",
        "priceRange": "$$",
        "aggregateRating": {
            "@type": "AggregateRating",
            "ratingValue": "4.9",
            "reviewCount": "1200",
            "bestRating": "5"
        }
    };
 
    const schemaScript = document.createElement('script');
    schemaScript.type = 'application/ld+json';
    schemaScript.textContent = JSON.stringify(schema);
    document.head.appendChild(schemaScript);
 
 
    // ===========================
    // 15. Phone Number Click Tracking
    // ===========================
    document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', () => {
            console.log('Phone call initiated:', link.href);
            // Pulse effect on click
            link.style.transform = 'scale(0.95)';
            setTimeout(() => link.style.transform = '', 200);
        });
    });
 
 
    // ===========================
    // 16. Floating Buttons Pulse Animation
    // ===========================
    const whatsappBtn = document.querySelector('.whatsapp-btn.floating-btn');
    if (whatsappBtn) {
        let pulseTimer = setInterval(() => {
            whatsappBtn.style.boxShadow = '0 0 0 0 rgba(37,211,102,0.6)';
            whatsappBtn.style.animation = 'waPulse 1s ease';
        }, 4000);
 
        const pulseCss = document.createElement('style');
        pulseCss.textContent = `
            @keyframes waPulse {
                0% { box-shadow: 0 0 0 0 rgba(37,211,102,0.6); }
                70% { box-shadow: 0 0 0 16px rgba(37,211,102,0); }
                100% { box-shadow: 0 0 0 0 rgba(37,211,102,0); }
            }
            .floating-btn.whatsapp-btn { animation: waPulse 3s infinite; }
            .focused-label { color: #C9A227 !important; }
        `;
        document.head.appendChild(pulseCss);
    }
 
 
    // ===========================
    // 17. Lazy load images
    // ===========================
    if ('IntersectionObserver' in window) {
        const imgObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.style.opacity = '1';
                    imgObserver.unobserve(img);
                }
            });
        }, { threshold: 0.1 });
 
        document.querySelectorAll('img').forEach(img => {
            img.style.transition = 'opacity 0.4s ease';
            img.style.opacity = img.complete ? '1' : '0';
            img.addEventListener('load', () => { img.style.opacity = '1'; });
            imgObserver.observe(img);
        });
    }
 
 
    // ===========================
    // 18. Section reveal on scroll with stagger
    // ===========================
    const sectionHeaders = document.querySelectorAll('.section-header');
    const headerObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                headerObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.2 });
 
    sectionHeaders.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        headerObserver.observe(el);
    });
 
});