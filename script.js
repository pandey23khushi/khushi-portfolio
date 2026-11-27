<<<<<<< HEAD
/**
 * Portfolio UI Renderers & Interactive Behaviors
 * Consumes PORTFOLIO_DATA from data.js
 */

document.addEventListener('DOMContentLoaded', () => {
    const data = window.PORTFOLIO_DATA || (typeof PORTFOLIO_DATA !== 'undefined' ? PORTFOLIO_DATA : null);

    /* =========================================
       HELPERS
       ========================================= */
    function escapeHtml(str) {
        return String(str ?? '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    /* =========================================
       REUSABLE SECTION RENDERERS
       ========================================= */
    function renderAboutSection() {
        if (!data) return;

        const pillsEl = document.getElementById('about-highlights-pills');
        if (pillsEl) {
            pillsEl.innerHTML = data.aboutHighlights.map(item => `
                <span class="highlight-pill">
                    <i class="${escapeHtml(item.icon)}"></i>
                    <span>${escapeHtml(item.label)}</span>
                </span>
            `).join('');
        }

        const statsEl = document.getElementById('about-stats');
        if (statsEl) {
            statsEl.innerHTML = data.stats.map(stat => `
                <div class="stat-card glass-panel">
                    <h4>${escapeHtml(stat.value)}</h4>
                    <p>${escapeHtml(stat.label)}</p>
                </div>
            `).join('');
        }

        const eduEl = document.getElementById('education-timeline-list');
        if (eduEl) {
            eduEl.innerHTML = data.education.map(item => `
                <div class="timeline-item">
                    <div class="timeline-dot"><i class="${escapeHtml(item.icon)}"></i></div>
                    <div class="timeline-content glass-card">
                        <div class="timeline-meta-row">
                            <span class="timeline-date">${escapeHtml(item.duration)}</span>
                            <span class="status-pill status-completed">
                                <i class="fas fa-check-circle"></i> ${escapeHtml(item.status)}
                            </span>
                        </div>
                        <h4>${escapeHtml(item.degree)}</h4>
                        <p class="institution">${escapeHtml(item.institution)}</p>
                        <p class="timeline-achievement">${escapeHtml(item.achievement)}</p>
                        <p class="timeline-desc">${escapeHtml(item.description)}</p>
                    </div>
                </div>
            `).join('');
        }
    }

    function renderHighlightsSection() {
        if (!data) return;
        const grid = document.getElementById('highlights-grid');
        if (!grid) return;

        grid.innerHTML = data.professionalHighlights.map(item => `
            <article class="highlight-card glass-panel">
                <div class="highlight-icon-box">
                    <i class="${escapeHtml(item.icon)}"></i>
                </div>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.description)}</p>
            </article>
        `).join('');
    }

    function renderSkillsSection() {
        if (!data) return;
        const grid = document.getElementById('skills-grid');
        if (!grid) return;

        grid.innerHTML = data.skillCategories.map(cat => `
            <article class="skill-category glass-panel">
                <div class="category-header">
                    <div class="category-icon"><i class="${escapeHtml(cat.icon)}"></i></div>
                    <h3>${escapeHtml(cat.title)}</h3>
                </div>
                ${cat.note ? `<p class="category-note">${escapeHtml(cat.note)}</p>` : ''}
                <div class="skill-tags">
                    ${cat.skills.map(skill => `
                        <span class="skill-tag level-${escapeHtml(skill.level)}" title="${escapeHtml(skill.note || skill.level)}">
                            <span>${escapeHtml(skill.name)}</span>
                            ${skill.note ? `<span class="skill-sub-badge">${escapeHtml(skill.note)}</span>` : ''}
                        </span>
                    `).join('')}
                </div>
            </article>
        `).join('');
    }

    function renderExperienceSection() {
        if (!data) return;
        const container = document.getElementById('experience-timeline');
        if (!container) return;

        container.innerHTML = data.experience.map(exp => `
            <article class="exp-item">
                <div class="exp-dot">
                    <i class="fas fa-briefcase"></i>
                </div>
                <div class="exp-card">
                    <div class="exp-header">
                        <h3>${escapeHtml(exp.role)}</h3>
                        <div class="exp-badges">
                            ${exp.current ? `<span class="exp-current-badge">Current Role</span>` : ''}
                            <span class="exp-date">${escapeHtml(exp.duration)}</span>
                        </div>
                    </div>
                    <div class="exp-meta">
                        <span class="exp-company">${escapeHtml(exp.company)}</span>
                        <span class="exp-location"><i class="fas fa-map-marker-alt"></i> ${escapeHtml(exp.location)}</span>
                    </div>
                    <ul class="exp-responsibilities">
                        ${exp.responsibilities.map(resp => `
                            <li><i class="fas fa-check-circle"></i><span>${escapeHtml(resp)}</span></li>
                        `).join('')}
                    </ul>
                </div>
            </article>
        `).join('');
    }

    function renderProjectsSection(filterKey = 'all') {
        if (!data) return;
        const grid = document.getElementById('projects-grid');
        if (!grid) return;

        const filtered = filterKey === 'all'
            ? data.projects
            : data.projects.filter(p => p.filterKey === filterKey);

        grid.innerHTML = filtered.map(project => {
            const statusClass = project.inProgress
                ? 'in-progress'
                : (project.liveUrl ? 'live' : 'standard');

            return `
                <article class="project-card glass-panel">
                    <div class="project-visual ${escapeHtml(project.themeClass)}">
                        <div class="project-top-badges">
                            <span class="project-category-pill">${escapeHtml(project.category)}</span>
                            <span class="project-status-badge ${statusClass}">${escapeHtml(project.status)}</span>
                        </div>
                        <i class="${escapeHtml(project.icon)} project-icon" aria-hidden="true"></i>
                    </div>
                    <div class="project-content">
                        <h3>${escapeHtml(project.title)}</h3>
                        <p>${escapeHtml(project.description)}</p>
                        <div class="project-tags">
                            ${project.technologies.map(tech => `<span>${escapeHtml(tech)}</span>`).join('')}
                        </div>
                        <div class="project-actions">
                            ${project.liveUrl ? `
                                <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary">
                                    <i class="fas fa-external-link-alt"></i> Live Project
                                </a>
                            ` : ''}
                            ${project.githubUrl ? `
                                <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-outline">
                                    <i class="fab fa-github"></i> GitHub
                                </a>
                            ` : ''}
                            <button type="button" class="btn btn-sm btn-outline project-detail-btn" data-project-id="${escapeHtml(project.id)}">
                                <i class="fas fa-circle-info"></i> View Details
                            </button>
                        </div>
                    </div>
                </article>
            `;
        }).join('');

        grid.querySelectorAll('.project-detail-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const project = data.projects.find(p => p.id === btn.dataset.projectId);
                if (project) openProjectModal(project);
            });
        });
    }

    function renderEarlierProjectsSection() {
        if (!data) return;
        const grid = document.getElementById('earlier-projects-grid');
        if (!grid) return;

        grid.innerHTML = data.earlierProjects.map(item => `
            <article class="earlier-card">
                <span class="earlier-category">${escapeHtml(item.category)}</span>
                <h4>${escapeHtml(item.title)}</h4>
                <p>${escapeHtml(item.summary)}</p>
                <div class="project-tags">
                    ${item.stack.map(s => `<span>${escapeHtml(s)}</span>`).join('')}
                </div>
            </article>
        `).join('');
    }

    function renderCertificationFilters() {
        if (!data) return;
        const filterContainer = document.getElementById('cert-filters');
        if (!filterContainer) return;

        const categories = ['All', ...new Set(data.certifications.map(c => c.category))];
        filterContainer.innerHTML = categories.map((cat, idx) => `
            <button type="button" class="filter-btn ${idx === 0 ? 'active' : ''}" data-cert-category="${escapeHtml(cat)}">
                ${escapeHtml(cat)}
            </button>
        `).join('');

        filterContainer.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                filterContainer.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderCertificationsGrid(btn.dataset.certCategory);
            });
        });
    }

    function renderCertificationsGrid(selectedCategory = 'All') {
        if (!data) return;
        const grid = document.getElementById('certs-grid');
        if (!grid) return;

        const items = selectedCategory === 'All'
            ? data.certifications
            : data.certifications.filter(c => c.category === selectedCategory);

        grid.innerHTML = items.map(cert => `
            <article class="cert-card glass-panel" tabindex="0" role="button" data-cert-id="${escapeHtml(cert.id)}" aria-label="View details for ${escapeHtml(cert.title)}">
                <div class="cert-card-top">
                    <div class="cert-icon-box">
                        <i class="${escapeHtml(cert.icon)}"></i>
                    </div>
                    <span class="cert-type-badge">${escapeHtml(cert.type)}</span>
                </div>
                <div>
                    <h3>${escapeHtml(cert.title)}</h3>
                    <p class="cert-issuer">${escapeHtml(cert.issuer)}</p>
                </div>
                <div class="cert-meta-footer">
                    <span class="cert-date-tag">
                        <i class="far fa-calendar-alt"></i> ${escapeHtml(cert.date)}
                    </span>
                    ${cert.badge ? `<span class="cert-extra-badge">${escapeHtml(cert.badge)}</span>` : ''}
                    <span class="cert-view-link">Details <i class="fas fa-arrow-right"></i></span>
                </div>
            </article>
        `).join('');

        grid.querySelectorAll('.cert-card').forEach(card => {
            const openHandler = () => {
                const cert = data.certifications.find(c => c.id === card.dataset.certId);
                if (cert) openCertModal(cert);
            };
            card.addEventListener('click', openHandler);
            card.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openHandler();
                }
            });
        });
    }

    /* =========================================
       REUSABLE DETAIL MODAL
       ========================================= */
    const detailModal = document.getElementById('detail-modal');
    const modalBody = document.getElementById('modal-body');
    const modalClose = document.getElementById('modal-close');
    const modalBackdrop = document.getElementById('modal-backdrop');

    function openModal(htmlContent) {
        if (!detailModal || !modalBody) return;
        modalBody.innerHTML = htmlContent;
        detailModal.classList.add('active');
        detailModal.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal() {
        if (!detailModal) return;
        detailModal.classList.remove('active');
        detailModal.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function openProjectModal(project) {
        openModal(`
            <span class="modal-kicker">${escapeHtml(project.category)} &bull; ${escapeHtml(project.status)}</span>
            <h3 class="modal-title" id="modal-title">${escapeHtml(project.title)}</h3>
            <p class="modal-subtitle">${escapeHtml(project.description)}</p>
            <div class="modal-section-label">Key Implemented Areas</div>
            <ul class="modal-feature-list">
                ${project.features.map(f => `<li><i class="fas fa-check-circle"></i><span>${escapeHtml(f)}</span></li>`).join('')}
            </ul>
            <div class="modal-section-label">Technologies &amp; Stack</div>
            <div class="project-tags">
                ${project.technologies.map(t => `<span>${escapeHtml(t)}</span>`).join('')}
            </div>
            <div class="modal-actions">
                ${project.liveUrl ? `
                    <a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">
                        <i class="fas fa-external-link-alt"></i> Visit Live Website
                    </a>
                ` : ''}
                ${project.githubUrl ? `
                    <a href="${escapeHtml(project.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">
                        <i class="fab fa-github"></i> View Repository
                    </a>
                ` : ''}
            </div>
        `);
    }

    function openCertModal(cert) {
        openModal(`
            <span class="modal-kicker">${escapeHtml(cert.category)} &bull; ${escapeHtml(cert.type)}</span>
            <h3 class="modal-title" id="modal-title">${escapeHtml(cert.title)}</h3>
            <p class="modal-subtitle">Issued by <strong>${escapeHtml(cert.issuer)}</strong></p>
            <ul class="modal-feature-list">
                <li><i class="far fa-calendar-alt"></i><span><strong>Date / Year:</strong> ${escapeHtml(cert.date)}</span></li>
                <li><i class="fas fa-certificate"></i><span><strong>Credential Type:</strong> ${escapeHtml(cert.type)}</span></li>
                ${cert.badge ? `<li><i class="fas fa-award"></i><span><strong>Result / Note:</strong> ${escapeHtml(cert.badge)}</span></li>` : ''}
            </ul>
            <div class="modal-section-label">Details</div>
            <p class="modal-subtitle">${escapeHtml(cert.description)}</p>
        `);
    }

    if (modalClose) modalClose.addEventListener('click', closeModal);
    if (modalBackdrop) modalBackdrop.addEventListener('click', closeModal);
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && detailModal && detailModal.classList.contains('active')) {
            closeModal();
        }
    });

    /* =========================================
       INITIALIZE RENDERED SECTIONS & FILTERS
       ========================================= */
    renderAboutSection();
    renderHighlightsSection();
    renderSkillsSection();
    renderExperienceSection();
    renderProjectsSection('all');
    renderEarlierProjectsSection();
    renderCertificationFilters();
    renderCertificationsGrid('All');

    const projectFilters = document.getElementById('project-filters');
    if (projectFilters) {
        projectFilters.querySelectorAll('.filter-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                projectFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                renderProjectsSection(btn.dataset.filter);
            });
        });
    }
=======
// Wait for DOM to load
document.addEventListener('DOMContentLoaded', () => {
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04

    /* =========================================
       PRELOADER
       ========================================= */
    const preloader = document.getElementById('preloader');
<<<<<<< HEAD
    let preloaderHidden = false;
    function hidePreloader() {
        if (preloaderHidden || !preloader) return;
        preloaderHidden = true;
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
            initScrollReveal();
        }, 350);
    }

    window.addEventListener('load', () => {
        setTimeout(hidePreloader, 350);
    });
    setTimeout(hidePreloader, 1200);

    /* =========================================
       CUSTOM CURSOR (DESKTOP ONLY)
       ========================================= */
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');

    if (cursor && cursorFollower && window.innerWidth > 992 && window.matchMedia('(pointer: fine)').matches) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = `${e.clientX}px`;
            cursor.style.top = `${e.clientY}px`;
            cursorFollower.style.left = `${e.clientX}px`;
            cursorFollower.style.top = `${e.clientY}px`;
        });

        document.addEventListener('mouseover', (e) => {
            if (e.target.closest('a, button, .project-card, .cert-card')) {
                document.body.classList.add('cursor-hover');
            } else {
                document.body.classList.remove('cursor-hover');
            }
=======
    window.addEventListener('load', () => {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
                // Trigger initial animations after preloader
                initScrollReveal();
            }, 500);
        }, 1000);
    });

    /* =========================================
       CUSTOM CURSOR
       ========================================= */
    const cursor = document.querySelector('.cursor');
    const cursorFollower = document.querySelector('.cursor-follower');
    
    if (window.innerWidth > 768) {
        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX + 'px';
            cursor.style.top = e.clientY + 'px';
            
            // Add a slight delay to the follower
            setTimeout(() => {
                cursorFollower.style.left = e.clientX + 'px';
                cursorFollower.style.top = e.clientY + 'px';
            }, 50);
        });

        // Hover effects on interactive elements
        const interactives = document.querySelectorAll('a, button, .project-card, .cert-card');
        interactives.forEach(el => {
            el.addEventListener('mouseenter', () => {
                document.body.classList.add('cursor-hover');
            });
            el.addEventListener('mouseleave', () => {
                document.body.classList.remove('cursor-hover');
            });
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04
        });
    }

    /* =========================================
<<<<<<< HEAD
       SCROLL PROGRESS, NAVBAR & BACK TO TOP
=======
       SCROLL PROGRESS & BACK TO TOP
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04
       ========================================= */
    const scrollProgress = document.getElementById('scroll-progress');
    const backToTop = document.getElementById('back-to-top');
    const navbar = document.querySelector('.navbar');
<<<<<<< HEAD
    const sections = document.querySelectorAll('section[id]');
=======

    window.addEventListener('scroll', () => {
        // Scroll Progress
        const totalScroll = document.documentElement.scrollTop;
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scroll = `${totalScroll / windowHeight * 100}%`;
        scrollProgress.style.width = scroll;

        // Navbar stickiness
        if (totalScroll > 50) {
            navbar.classList.add('scrolled');
            backToTop.classList.add('active');
        } else {
            navbar.classList.remove('scrolled');
            backToTop.classList.remove('active');
        }

        // Active Link Highlighting
        highlightNav();
    });

    // Active Navigation Highlighting
    const sections = document.querySelectorAll('section');
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04
    const navLinks = document.querySelectorAll('.nav-link');

    function highlightNav() {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
<<<<<<< HEAD
            if (window.scrollY >= (sectionTop - Math.max(sectionHeight / 3, 180))) {
=======
            if (scrollY >= (sectionTop - sectionHeight / 3)) {
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
<<<<<<< HEAD
            link.classList.toggle('active', link.getAttribute('href') === `#${current}`);
        });
    }

    window.addEventListener('scroll', () => {
        const totalScroll = document.documentElement.scrollTop;
        const windowHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (scrollProgress && windowHeight > 0) {
            scrollProgress.style.width = `${(totalScroll / windowHeight) * 100}%`;
        }

        if (navbar) navbar.classList.toggle('scrolled', totalScroll > 40);
        if (backToTop) backToTop.classList.toggle('active', totalScroll > 300);
        highlightNav();
    }, { passive: true });

    /* =========================================
       DARK / LIGHT MODE TOGGLE (SYNCED)
       ========================================= */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const mobileThemeToggleBtn = document.getElementById('mobile-theme-toggle');
    const htmlElement = document.documentElement;

    function syncThemeIcons(isDark) {
        [themeToggleBtn, mobileThemeToggleBtn].forEach(btn => {
            if (!btn) return;
            const icon = btn.querySelector('i');
            if (!icon) return;
            icon.classList.toggle('fa-sun', isDark);
            icon.classList.toggle('fa-moon', !isDark);
        });
    }

    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        htmlElement.classList.remove('dark');
        syncThemeIcons(false);
    } else {
        syncThemeIcons(true);
    }

    function toggleTheme() {
        htmlElement.classList.toggle('dark');
        const isDark = htmlElement.classList.contains('dark');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
        syncThemeIcons(isDark);
        updateParticles(isDark ? 'dark' : 'light');
    }

    if (themeToggleBtn) themeToggleBtn.addEventListener('click', toggleTheme);
    if (mobileThemeToggleBtn) mobileThemeToggleBtn.addEventListener('click', toggleTheme);
=======
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }

    /* =========================================
       DARK/LIGHT MODE TOGGLE
       ========================================= */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;
    const themeIcon = themeToggleBtn.querySelector('i');

    // Check local storage for theme
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme === 'light') {
        htmlElement.classList.remove('dark');
        themeIcon.classList.replace('fa-sun', 'fa-moon');
    }

    themeToggleBtn.addEventListener('click', () => {
        htmlElement.classList.toggle('dark');
        if (htmlElement.classList.contains('dark')) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'dark');
            updateParticles('dark');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'light');
            updateParticles('light');
        }
    });
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04

    /* =========================================
       MOBILE MENU
       ========================================= */
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
<<<<<<< HEAD
    const mobileMenu = document.getElementById('mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    if (mobileMenuBtn && mobileMenu) {
        const menuIcon = mobileMenuBtn.querySelector('i');
        mobileMenuBtn.addEventListener('click', () => {
            const isActive = mobileMenu.classList.toggle('active');
            mobileMenuBtn.setAttribute('aria-expanded', String(isActive));
            if (menuIcon) {
                menuIcon.classList.toggle('fa-bars', !isActive);
                menuIcon.classList.toggle('fa-times', isActive);
            }
        });

        mobileLinks.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
                if (menuIcon) {
                    menuIcon.classList.add('fa-bars');
                    menuIcon.classList.remove('fa-times');
                }
            });
        });
    }
=======
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    const menuIcon = mobileMenuBtn.querySelector('i');

    mobileMenuBtn.addEventListener('click', () => {
        mobileMenu.classList.toggle('active');
        if (mobileMenu.classList.contains('active')) {
            menuIcon.classList.replace('fa-bars', 'fa-times');
        } else {
            menuIcon.classList.replace('fa-times', 'fa-bars');
        }
    });

    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.remove('active');
            menuIcon.classList.replace('fa-times', 'fa-bars');
        });
    });
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04

    /* =========================================
       TYPED.JS INIT
       ========================================= */
<<<<<<< HEAD
    if (document.querySelector('.typing') && typeof Typed !== 'undefined' && data) {
        new Typed('.typing', {
            strings: data.profile.typedRoles,
            typeSpeed: 48,
            backSpeed: 28,
            backDelay: 1600,
=======
    if (document.querySelector('.typing')) {
        new Typed('.typing', {
            strings: [
                'AI Automation Developer',
                'Python Developer',
                'Full Stack Developer',
                'Workflow Automation Enthusiast'
            ],
            typeSpeed: 50,
            backSpeed: 30,
            backDelay: 1500,
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04
            loop: true,
            cursorChar: '|',
            autoInsertCss: true
        });
    }

    /* =========================================
<<<<<<< HEAD
       PARTICLES.JS INIT
       ========================================= */
    function initParticles(color) {
        if (typeof particlesJS === 'undefined' || !document.getElementById('particles-js')) return;

        particlesJS('particles-js', {
            particles: {
                number: { value: 45, density: { enable: true, value_area: 900 } },
                color: { value: color },
                shape: { type: 'circle' },
                opacity: { value: 0.4, random: true },
                size: { value: 2.5, random: true },
                line_linked: { enable: true, distance: 145, color, opacity: 0.16, width: 1 },
                move: { enable: true, speed: 1.2, direction: 'none', random: true, out_mode: 'out' }
            },
            interactivity: {
                detect_on: 'canvas',
                events: {
                    onhover: { enable: true, mode: 'grab' },
                    onclick: { enable: false },
                    resize: true
                },
                modes: {
                    grab: { distance: 130, line_linked: { opacity: 0.35 } }
                }
            },
            retina_detect: true
=======
       COUNTER ANIMATION
       ========================================= */
    const counters = document.querySelectorAll('.counter');
    let counterActivated = false;

    window.addEventListener('scroll', () => {
        const statsSection = document.querySelector('.about-stats');
        if (!statsSection) return;
        
        const sectionPos = statsSection.getBoundingClientRect().top;
        const screenPos = window.innerHeight / 1.3;

        if (sectionPos < screenPos && !counterActivated) {
            counters.forEach(counter => {
                counter.innerText = '0';
                const updateCounter = () => {
                    const target = +counter.getAttribute('data-target');
                    const c = +counter.innerText;
                    const increment = target / 50;

                    if (c < target) {
                        counter.innerText = `${Math.ceil(c + increment)}`;
                        setTimeout(updateCounter, 30);
                    } else {
                        counter.innerText = target + '+';
                    }
                };
                updateCounter();
            });
            counterActivated = true;
        }
    });

    /* =========================================
       SWIPER JS (CERTIFICATIONS)
       ========================================= */
    if (document.querySelector('.cert-slider')) {
        new Swiper('.cert-slider', {
            slidesPerView: 1,
            spaceBetween: 20,
            loop: true,
            autoplay: {
                delay: 3000,
                disableOnInteraction: false,
            },
            pagination: {
                el: '.swiper-pagination',
                clickable: true,
            },
            navigation: {
                nextEl: '.swiper-button-next',
                prevEl: '.swiper-button-prev',
            },
            breakpoints: {
                640: { slidesPerView: 2, spaceBetween: 20 },
                1024: { slidesPerView: 3, spaceBetween: 30 },
            }
        });
    }

    /* =========================================
       PARTICLES.JS INIT
       ========================================= */
    function initParticles(color) {
        if(typeof particlesJS === 'undefined') return;
        
        particlesJS('particles-js', {
            "particles": {
                "number": {
                    "value": 60,
                    "density": { "enable": true, "value_area": 800 }
                },
                "color": { "value": color },
                "shape": { "type": "circle" },
                "opacity": {
                    "value": 0.5,
                    "random": true,
                    "anim": { "enable": true, "speed": 1, "opacity_min": 0.1, "sync": false }
                },
                "size": {
                    "value": 3,
                    "random": true,
                    "anim": { "enable": true, "speed": 2, "size_min": 0.1, "sync": false }
                },
                "line_linked": {
                    "enable": true,
                    "distance": 150,
                    "color": color,
                    "opacity": 0.2,
                    "width": 1
                },
                "move": {
                    "enable": true,
                    "speed": 1.5,
                    "direction": "none",
                    "random": true,
                    "straight": false,
                    "out_mode": "out",
                    "bounce": false,
                }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": { "enable": true, "mode": "grab" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04
        });
    }

    function updateParticles(theme) {
        const color = theme === 'dark' ? '#00E5FF' : '#B026FF';
        initParticles(color);
    }

<<<<<<< HEAD
    setTimeout(() => {
        updateParticles(htmlElement.classList.contains('dark') ? 'dark' : 'light');
    }, 300);
=======
    // Initialize with correct color based on theme
    setTimeout(() => {
        updateParticles(htmlElement.classList.contains('dark') ? 'dark' : 'light');
    }, 500);

>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04

    /* =========================================
       SCROLL REVEAL ANIMATIONS
       ========================================= */
    function initScrollReveal() {
<<<<<<< HEAD
        if (typeof ScrollReveal === 'undefined') return;

        const sr = ScrollReveal({
            distance: '32px',
            duration: 900,
            delay: 100,
            reset: false,
            mobile: true
        });

        sr.reveal('.section-header', { origin: 'top' });
        sr.reveal('.about-card', { origin: 'left' });
        sr.reveal('.about-stats', { origin: 'right' });
        sr.reveal('.education-timeline', { origin: 'bottom' });
        sr.reveal('.experience-container', { origin: 'bottom' });
=======
        if(typeof ScrollReveal === 'undefined') return;
        
        const sr = ScrollReveal({
            distance: '60px',
            duration: 2000,
            delay: 200,
            reset: false // only animate once
        });

        // Hero
        sr.reveal('.hero-greeting', { origin: 'top' });
        sr.reveal('.hero-title', { origin: 'left', delay: 300 });
        sr.reveal('.hero-subtitle', { origin: 'left', delay: 400 });
        sr.reveal('.hero-desc', { origin: 'left', delay: 500 });
        sr.reveal('.hero-actions', { origin: 'bottom', delay: 600 });
        sr.reveal('.hero-socials', { origin: 'bottom', delay: 700 });
        sr.reveal('.profile-container', { origin: 'right', delay: 400 });

        // Sections Global
        sr.reveal('.section-header', { origin: 'top' });

        // About
        sr.reveal('.about-card', { origin: 'left' });
        sr.reveal('.stat-card', { origin: 'bottom', interval: 100 });
        sr.reveal('.education-timeline', { origin: 'bottom', delay: 300 });

        // Skills
        sr.reveal('.skill-category', { origin: 'bottom', interval: 200 });

        // Projects
        sr.reveal('.project-card', { origin: 'bottom', interval: 200 });

        // Experience
        sr.reveal('.exp-item', { origin: 'left', interval: 200 });

        // Contact
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04
        sr.reveal('.contact-info', { origin: 'left' });
        sr.reveal('.contact-form-container', { origin: 'right' });
    }

    /* =========================================
       CONTACT FORM SUBMISSION
       ========================================= */
    const contactForm = document.getElementById('premium-contact-form');
    const formLoading = document.getElementById('form-loading');
    const successPopup = document.getElementById('success-popup');
    const closePopupBtn = document.getElementById('close-popup');

    if (contactForm) {
<<<<<<< HEAD
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            if (formLoading) formLoading.classList.add('active');

            const formData = new FormData(contactForm);

            fetch('https://formsubmit.co/ajax/pandeykhushi1231@gmail.com', {
                method: 'POST',
                headers: { Accept: 'application/json' },
                body: formData
            })
                .then(response => response.json())
                .then(() => {
                    if (formLoading) formLoading.classList.remove('active');
                    if (successPopup) successPopup.classList.add('active');
                    contactForm.reset();
                })
                .catch(error => {
                    console.error('Contact form submission error:', error);
                    if (formLoading) formLoading.classList.remove('active');
                    alert('Unable to send message right now. Please email pandeykhushi1231@gmail.com directly.');
                });
        });
    }

    if (closePopupBtn && successPopup) {
=======
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Show loading
            formLoading.classList.add('active');
            
            // Prepare FormData
            const formData = new FormData(contactForm);
            
            // Send using fetch
            fetch('https://formsubmit.co/ajax/pandeykhushi1231@gmail.com', {
                method: 'POST',
                headers: {
                    'Accept': 'application/json'
                },
                body: formData
            })
            .then(response => response.json())
            .then(data => {
                // Hide loading
                formLoading.classList.remove('active');
                
                // Show success popup
                successPopup.classList.add('active');
                
                // Reset form
                contactForm.reset();
            })
            .catch(error => {
                console.error('Error:', error);
                formLoading.classList.remove('active');
                alert('Oops! Something went wrong. Please try again later.');
            });
        });
    }

    if (closePopupBtn) {
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04
        closePopupBtn.addEventListener('click', () => {
            successPopup.classList.remove('active');
        });
    }
<<<<<<< HEAD
=======

    // Initialize contact section particles
    if(typeof particlesJS !== 'undefined' && document.getElementById('contact-particles')) {
        particlesJS('contact-particles', {
            "particles": {
                "number": { "value": 30, "density": { "enable": true, "value_area": 800 } },
                "color": { "value": "#B026FF" },
                "shape": { "type": "circle" },
                "opacity": { "value": 0.3, "random": true },
                "size": { "value": 3, "random": true },
                "line_linked": { "enable": true, "distance": 150, "color": "#00E5FF", "opacity": 0.2, "width": 1 },
                "move": { "enable": true, "speed": 1, "direction": "top", "random": true, "straight": false, "out_mode": "out", "bounce": false }
            },
            "interactivity": {
                "detect_on": "canvas",
                "events": {
                    "onhover": { "enable": true, "mode": "bubble" },
                    "onclick": { "enable": true, "mode": "push" },
                    "resize": true
                },
                "modes": {
                    "bubble": { "distance": 200, "size": 6, "duration": 2, "opacity": 0.8, "speed": 3 },
                    "push": { "particles_nb": 4 }
                }
            },
            "retina_detect": true
        });
    }
>>>>>>> 9c953129b79951a64b286b3a64914aeb3d366e04
});
