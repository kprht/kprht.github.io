document.addEventListener('DOMContentLoaded', () => {
    // Check if portfolio data is loaded
    if (typeof window.portfolioData === 'undefined') {
        console.error('Portfolio data is not loaded. Make sure data.js is loaded first.');
        return;
    }

    const data = window.portfolioData;

    // Render all structural components
    renderHero(data.profile);
    renderFeaturedInitiative(); 
    renderProjects(data.projects);    // All projects in grid
    renderHonors(data.honors);
    renderExperience(data.experience);
    renderEducation(data.education);

    // Setup interactive features
    setupFeaturedSlides();
    setupHeaderScroll();
    setupMobileMenu();
    setupActiveLinkHighlight();
    setupThemeToggle();
    setupScrollTracker();
    setupEmailObfuscation(data.profile.email);
});

/* ==========================================================================
   RENDER FUNCTIONS
   ========================================================================== */

function renderHero(profile) {
    const headlineContainer = document.getElementById('hero-headline');
    if (headlineContainer) {
        headlineContainer.innerHTML = profile.headline;
    }

    const resumeBtn = document.getElementById('hero-resume-btn');
    if (resumeBtn) {
        resumeBtn.setAttribute('href', profile.resumeUrl || '#');
    }
}

function renderFeaturedInitiative() {
    const slideContainer = document.getElementById('slide-container');
    if (!slideContainer) return;

    const slides = [
        {
            title: "Infinity: Bootstrapped E-Commerce",
            text: "Co-founded and launched a bootstrapped astronomy-themed D2C gifting startup under severe rural resource constraints. Validated product-market fit via pre-orders with zero upfront capital, managing user discovery, supply chain logistics, and word-of-mouth marketing.",
            metrics: [
                { label: "Upfront Capital", value: "₹0" },
                { label: "Customers", value: "100+" },
                { label: "Financial Status", value: "Profitable" }
            ]
        },
        {
            title: "Stegra (Patent Filed)",
            text: "Conceptualized a novel steganography algorithm featuring dynamic LLM cover text generation for enhanced data security. Prototyped a functional demo application using Claude with automated, zero-effort text encryption and decryption workflows, eliminating manual user friction and reporting real-time metrics.",
            metrics: [
                { label: "Algorithm Status", value: "Patent Filed" },
                { label: "Prototyped With", value: "Claude & LLMs" }
            ]
        },
        {
            title: "Excellent Academic Record",
            text: "Demonstrated consistent academic excellence and leadership, graduating with top honors. Ranked 1st overall, combining both executive and regular cohorts in advanced computing.",
            metrics: [
                { label: "Academic Honors", value: "3 Gold Medals" }
            ],
            bullets: [
                "IIT (ISM) Dhanbad: Department Gold Medallist (M.Tech CSE)",
                "NIT Nagaland: 2x Gold Medallist (Institute & Department)"
            ]
        },
        {
            title: "Recognitions at Work",
            text: "Awarded outstanding peer and corporate honors for cross-functional engineering delivery, customer escalation leadership, and roadmap ownership of Network Security IPS features.",
            metrics: [
                { label: "Corporate Honors", value: "10x Awards" }
            ],
            bullets: [
                "Selected for Trellix AI Champion Program",
                "Corporate Sponsored (GERP) for MTech at IIT Dhanbad",
                "Awarded 2026 Corporate Award for outstanding cross-functional delivery"
            ]
        },
        {
            title: "Atelier, NIT Nagaland",
            text: "Spearheaded the 0-to-1 launch of the official campus magazine from concept to publication, scaling distribution to 25K+ students in 9 regional colleges leading to a 27% website and 30% LinkedIn traffic surge. Led cross-functional teams of 30+ members across content, design, and journalism.",
            metrics: [
                { label: "Student Reach", value: "25,000+" },
                { label: "Website Traffic", value: "+27%" },
                { label: "LinkedIn Growth", value: "+30%" }
            ]
        }
    ];

    slideContainer.innerHTML = slides.map((slide, index) => {
        const activeClass = index === 0 ? 'active' : '';
        
        let inlineStyle = '';
        if (slide.bgImage) {
            inlineStyle = `style="background-image: linear-gradient(rgba(12, 12, 12, 0.85), rgba(12, 12, 12, 0.85)), url('${slide.bgImage}'); background-size: cover; background-position: center;"`;
        }
        
        let rightColHTML = '';
        if (slide.bullets) {
            rightColHTML = `
                <div style="display: flex; flex-direction: column; gap: 8px;">
                    ${slide.metrics.map(m => `
                        <div style="display: flex; flex-direction: column; margin-bottom: 8px;">
                            <span class="slide-metric-val">${m.value}</span>
                            <span class="slide-metric-lbl">${m.label}</span>
                        </div>
                    `).join('')}
                    ${slide.bullets.map(b => `
                        <div class="slide-spec-item" style="font-size: 14px;">
                            <div class="slide-spec-bullet"></div>
                            <span>${b}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            rightColHTML = `
                <div style="display: flex; flex-direction: column; gap: 16px;">
                    ${slide.metrics.map(m => `
                        <div style="display: flex; flex-direction: column;">
                            <span class="slide-metric-val">${m.value}</span>
                            <span class="slide-metric-lbl">${m.label}</span>
                        </div>
                    `).join('')}
                </div>
            `;
        }

        return `
            <div class="slide-deck-slide ${activeClass} ${slide.bgImage ? 'has-bg' : ''}" data-slide="${index}" ${inlineStyle}>
                <div class="slide-content-layout">
                    <div class="slide-text-col">
                        <h3>${slide.title}</h3>
                        <p>${slide.text}</p>
                        <div class="slide-scroll-hint" style="margin-top: 24px; font-size: 13px; opacity: 0.6; display: flex; align-items: center; gap: 6px;">
                            <span class="material-icons-round" style="font-size: 16px; animation: bounce 2s infinite;">arrow_downward</span>
                            <span>Scroll down to know more</span>
                        </div>
                    </div>
                    <div class="slide-graphic-col">
                        ${rightColHTML}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderProjects(projects) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    // Render remaining projects as file cards
    grid.innerHTML = projects.map((p, index) => {
        const gradients = [
            'var(--project-grad-1)',
            'var(--project-grad-2)',
            'var(--project-grad-3)',
            'var(--project-grad-4)'
        ];
        const gradient = gradients[index % gradients.length];
        
        const hiddenClass = '';

        const isAtelier = p.id === 'atelier-media';
        const isInfinity = p.id === 'infinity-startup';
        const isStegra = p.id === 'stegra-crypto';
        const pdfBadge = '';

        let coverStyle = `background: ${gradient};`;
        let textStyle = ``;

        if (isAtelier) {
            coverStyle = `background-image: linear-gradient(rgba(12, 12, 12, 0.45), rgba(12, 12, 12, 0.45)), url('assets/atelier-bg-featured.jpg'); background-size: cover; background-position: center; filter: grayscale(100%);`;
            textStyle = `style="color: #ffffff; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);"`;
        } else if (isInfinity) {
            coverStyle = `background-image: linear-gradient(rgba(12, 12, 12, 0.45), rgba(12, 12, 12, 0.45)), url('assets/infinity-poster-wide.jpg'); background-size: cover; background-position: top; filter: grayscale(100%);`;
            textStyle = `style="color: #ffffff; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);"`;
        } else if (isStegra) {
            coverStyle = `background-image: linear-gradient(rgba(12, 12, 12, 0.45), rgba(12, 12, 12, 0.45)), url('assets/stego-poster.jpg'); background-size: cover; background-position: center; filter: grayscale(100%);`;
            textStyle = `style="color: #ffffff; text-shadow: 0 1px 4px rgba(0, 0, 0, 0.8);"`;
        }

        return `
            <div class="dynamic-width-grid-single-item ${hiddenClass}" data-id="${p.id}" style="position: relative;">
                ${pdfBadge}
                <div class="project-cover-wrapper" style="${coverStyle}">
                    <div class="project-cover-gradient" ${textStyle}></div>
                </div>
                <div class="image-footer-card-footer-container">
                    <div class="image-footer-card-footer-text">${p.title}</div>
                </div>
            </div>
        `;
    }).join('');

    // Setup Modal Open events
    const items = grid.querySelectorAll('.dynamic-width-grid-single-item');
    items.forEach(item => {
        item.addEventListener('click', () => {
            const id = item.getAttribute('data-id');
            const project = window.portfolioData.projects.find(p => p.id === id);
            if (project) {
                openProjectModal(project);
            }
        });
    });


}

function renderHonors(honors) {
    const grid = document.getElementById('honors-grid');
    if (!grid) return;

    // Define themes based on keywords to match NextLeap Publications design
    grid.innerHTML = honors.map(honor => {
        let themeClass = 'honor-theme-award';
        const titleLower = honor.title.toLowerCase();
        if (titleLower.includes('topper') || titleLower.includes('rank 1')) {
            themeClass = 'honor-theme-topper';
        } else if (titleLower.includes('gold medal')) {
            themeClass = 'honor-theme-gold';
        } else if (titleLower.includes('scholarship') || titleLower.includes('shefi')) {
            themeClass = 'honor-theme-scholar';
        }

        // Extract category badge text
        let badgeText = 'Award';
        if (themeClass === 'honor-theme-topper') badgeText = 'Academic Rank';
        else if (themeClass === 'honor-theme-gold') badgeText = 'Gold Medalist';
        else if (themeClass === 'honor-theme-scholar') badgeText = 'Scholarship';

        return `
            <div class="honor-card-nl ${themeClass}">
                <div class="honor-info-container">
                    <span class="honor-type-badge">${badgeText}</span>
                    <h3 class="honor-card-title">${honor.title}</h3>
                </div>
                <div class="honor-footer-source">${honor.issuer} • ${honor.date}</div>
            </div>
        `;
    }).join('');

    // Clicking an honor card triggers a simple alert/modal detailing the award context
    const cards = grid.querySelectorAll('.honor-card-nl');
    cards.forEach((card, index) => {
        card.addEventListener('click', () => {
            const honor = honors[index];
            const fakeProject = {
                title: honor.title,
                category: honor.issuer,
                summary: honor.description,
                description: honor.description,
                metrics: [
                    { label: "Recipient", value: "Kritika Purohit" },
                    { label: "Date Awarded", value: honor.date },
                    { label: "Issuer", value: honor.issuer }
                ],
                tags: ["Credential", "Honor", "Executive Recognition"]
            };
            openProjectModal(fakeProject);
        });
    });
}

function renderExperience(experience) {
    const container = document.getElementById('experience-container');
    if (!container) return;

    // Group experience by company to support nested roles (NextLeap style)
    const grouped = {};
    experience.forEach(exp => {
        let displayCompany = exp.company;
        let groupKey = exp.company;
        
        // Normalize Trellix variations to a single timeline card
        if (exp.company.toLowerCase().includes('trellix') || exp.company.toLowerCase().includes('mcafee')) {
            groupKey = 'Trellix';
            displayCompany = 'Trellix (Formerly McAfee & FireEye)';
        }

        if (!grouped[groupKey]) {
            grouped[groupKey] = {
                company: displayCompany,
                location: exp.location,
                roles: []
            };
        }
        grouped[groupKey].roles.push({
            role: exp.role,
            duration: exp.duration,
            bullets: exp.bullets
        });
    });

    container.innerHTML = Object.values(grouped).map(group => {
        // Collect all related skill tags from window.portfolioData.skills mapping
        // We will match skills relevant to SDE/PM experience
        let skillTags = [];
        if (group.company.toLowerCase().includes('trellix') || group.company.toLowerCase().includes('mcafee')) {
            // Trellix SDE Skills
            skillTags = [
                "Trellix Network Security Suite",
                "C/C++",
                "Python",
                "Bash",
                "Network & Data Security",
                "AI/ML",
                "Agentic AI Development",
                "Prioritization",
                "Cross-Functional Communication",
                "Technical Documentation"
            ];
        } else {
            // General PM/Startup skills
            skillTags = [
                "0-to-1 Product",
                "Prioritization",
                "Cross-Functional Communication",
                "Prototyping",
                "Figma",
                "Canva"
            ];
        }

        return `
            <div class="user-experience-list">
                <div class="user-experience-logo-wrapper">
                    <span class="company-avatar-placeholder">${group.company.charAt(0)}</span>
                </div>
                <div class="user-experience-content-wrapper">
                    <h3 class="user-experience-company-title">${group.company}</h3>
                    
                    <div class="user-experience-details-list">
                        ${group.roles.map(r => `
                            <div class="user-experience-role-item">
                                <div class="user-experience-bullet"></div>
                                <div class="user-experience-role-title">${r.role}</div>
                                <div class="user-experience-role-duration">${r.duration} • ${group.location}</div>
                                <ul class="user-experience-role-bullets">
                                    ${r.bullets.map(b => `<li>${b}</li>`).join('')}
                                </ul>
                            </div>
                        `).join('')}
                    </div>

                    <div class="user-experience-tag-container">
                        ${skillTags.map(t => `<span class="user-experience-single-tag">${t}</span>`).join('')}
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderEducation(education) {
    const container = document.getElementById('education-container');
    if (!container) return;

    container.innerHTML = education.map(edu => {
        return `
            <div class="user-experience-list">
                <div class="user-experience-logo-wrapper">
                    <span class="company-avatar-placeholder" style="color: var(--accent-secondary);">${edu.school.charAt(0)}</span>
                </div>
                <div class="user-experience-content-wrapper">
                    <h3 class="user-experience-company-title">${edu.school}</h3>
                    
                    <div class="user-experience-details-list">
                        <div class="user-experience-role-item" style="padding-bottom: 0;">
                            <div class="user-experience-bullet" style="border-color: var(--accent-secondary);"></div>
                            <div class="user-experience-role-title">${edu.degree}</div>
                            <div class="user-experience-role-duration">${edu.duration}</div>
                            <p style="font-size: 13px; opacity: 0.8; margin-top: 10px; line-height: 1.5;">${edu.details}</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

/* ==========================================================================
   INTERACTIVE LOGIC HELPERS
   ========================================================================== */

function setupFeaturedSlides() {
    const container = document.getElementById('slide-container');
    const prevBtn = document.getElementById('slide-prev');
    const nextBtn = document.getElementById('slide-next');
    const indicator = document.getElementById('slide-indicator');
    if (!container || !prevBtn || !nextBtn || !indicator) return;

    let currentSlide = 0;
    const slides = container.querySelectorAll('.slide-deck-slide');
    const totalSlides = slides.length;

    function showSlide(index) {
        slides.forEach(s => s.classList.remove('active'));
        slides[index].classList.add('active');
        indicator.textContent = `${index + 1} / ${totalSlides}`;
        currentSlide = index;
    }

    function nextSlide() {
        let index = currentSlide + 1;
        if (index >= totalSlides) index = 0;
        showSlide(index);
    }

    // Auto rotate every 5 seconds
    let slideInterval = setInterval(nextSlide, 5000);

    function resetTimer() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }

    prevBtn.addEventListener('click', () => {
        let index = currentSlide - 1;
        if (index < 0) index = totalSlides - 1;
        showSlide(index);
        resetTimer();
    });

    nextBtn.addEventListener('click', () => {
        nextSlide();
        resetTimer();
    });

    // Touch gesture support for mobile
    let startX = 0;
    container.addEventListener('touchstart', (e) => {
        startX = e.touches[0].clientX;
    }, { passive: true });

    container.addEventListener('touchend', (e) => {
        const diffX = e.changedTouches[0].clientX - startX;
        if (Math.abs(diffX) > 50) {
            if (diffX > 0) {
                // Swipe right -> prev
                let index = currentSlide - 1;
                if (index < 0) index = totalSlides - 1;
                showSlide(index);
            } else {
                // Swipe left -> next
                nextSlide();
            }
            resetTimer();
        }
    }, { passive: true });

    // Initialize slide indicator and active classes on load
    showSlide(0);
}

function setupHeaderScroll() {
    const header = document.getElementById('header');
    if (!header) return;

    window.addEventListener('scroll', () => {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });
}

function setupMobileMenu() {
    const toggle = document.getElementById('menu-toggle');
    const linksContainer = document.getElementById('nav-links');
    if (!toggle || !linksContainer) return;

    toggle.addEventListener('click', () => {
        toggle.classList.toggle('open');
        linksContainer.classList.toggle('open');
    });

    // Close menu when clicking navigation links
    const links = linksContainer.querySelectorAll('.nav-link');
    links.forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('open');
            linksContainer.classList.remove('open');
        });
    });
}

function setupActiveLinkHighlight() {
    const sections = document.querySelectorAll('.right-pane section');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const isAtBottom = (scrollTop + window.innerHeight) >= (document.documentElement.scrollHeight - 50);
        
        let current = '';
        if (isAtBottom) {
            current = 'education';
        } else {
            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                if (scrollTop >= (sectionTop - 140)) {
                    current = section.getAttribute('id');
                }
            });
        }

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });
}

function setupThemeToggle() {
    const toggle = document.getElementById('theme-toggle');
    if (!toggle) return;

    const icon = toggle.querySelector('.theme-icon');

    // Retrieve saved preference or default to dark
    const savedTheme = localStorage.getItem('theme');
    const systemPrefersLight = window.matchMedia('(prefers-color-scheme: light)').matches;

    if (savedTheme === 'light' || (!savedTheme && systemPrefersLight)) {
        document.body.classList.add('light-theme');
        if (icon) icon.textContent = 'dark_mode'; // Moon in light mode to switch to dark
    } else {
        document.body.classList.remove('light-theme');
        if (icon) icon.textContent = 'light_mode'; // Sun in dark mode to switch to light
    }

    toggle.addEventListener('click', () => {
        const isLight = document.body.classList.toggle('light-theme');
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
        if (icon) icon.textContent = isLight ? 'dark_mode' : 'light_mode';
    });
}

/* ==========================================================================
   MODAL OVERLAY POPUP HANDLERS
   ========================================================================== */

const modal = document.getElementById('project-modal');
const modalContent = document.getElementById('modal-content');
const modalClose = document.getElementById('modal-close');

if (modalClose) {
    modalClose.addEventListener('click', closeProjectModal);
}
if (modal) {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeProjectModal();
    });
    // Escape key listener
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('open')) {
            closeProjectModal();
        }
    });
}

function openProjectModal(project) {
    if (!modal || !modalContent) return;

    const isAtelier = project.id === 'atelier-media';
    const categoryHTML = '';
    
    const titleHTML = isAtelier 
        ? `<div style="display: flex; align-items: center; gap: 16px; margin-bottom: 24px; flex-wrap: wrap;">
            <h2 class="modal-title" style="margin: 0; line-height: 1.2;">${project.title}</h2>
            <button class="btn-read-atelier" id="read-atelier-btn" style="height: 36px; padding: 0 16px; font-size: 14px; display: inline-flex; align-items: center; justify-content: center; gap: 8px;">
                <span class="material-icons-round" style="font-size: 18px;">chrome_reader_mode</span>
                <span>Read Atelier</span>
            </button>
           </div>`
        : `<h2 class="modal-title">${project.title}</h2>`;

    modalContent.innerHTML = `
        ${categoryHTML}
        ${titleHTML}
        
        <div class="modal-metrics">
            ${project.metrics.map(m => `
                <div class="metric-box">
                    <div class="metric-value">${m.value}</div>
                    <div class="metric-label">${m.label}</div>
                </div>
            `).join('')}
        </div>
        
        <div class="modal-body">
            <h4>Context & Feature Details</h4>
            <p>${project.description}</p>
        </div>
        
        <div class="modal-tags">
            ${project.tags.map(t => `<span class="modal-tag">${t}</span>`).join('')}
        </div>
    `;

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden'; // Disable page scrolling

    if (project.id === 'atelier-media') {
        const readBtn = document.getElementById('read-atelier-btn');
        if (readBtn) {
            readBtn.addEventListener('click', () => {
                openAtelierReader('assets/atelier-issue1.pdf');
            });
        }
    }
}

function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = ''; // Re-enable page scrolling
    if (typeof window.activePdfBookCleanup === 'function') {
        window.activePdfBookCleanup();
        window.activePdfBookCleanup = null;
    }
}

function openAtelierReader(pdfUrl) {
    if (typeof pdfjsLib === 'undefined') {
        console.error('PDF.js is not loaded.');
        return;
    }

    const readerOverlay = document.getElementById('atelier-reader');
    if (!readerOverlay) return;

    const canvas = document.getElementById('reader-pdf-canvas');
    const ctx = canvas.getContext('2d');
    const prevBtn = document.getElementById('reader-prev');
    const nextBtn = document.getElementById('reader-next');
    const closeBtn = document.getElementById('reader-close');
    const indicator = document.getElementById('reader-page-indicator');
    const controls = document.getElementById('reader-controls');
    const pagesContainer = document.getElementById('reader-pages-container');

    let pdfDoc = null;
    let currentPageNum = 1;
    let totalPages = 0;
    let renderTask = null;

    // Load PDF
    pdfjsLib.getDocument(pdfUrl).promise.then(pdf => {
        pdfDoc = pdf;
        totalPages = pdf.numPages;
        currentPageNum = 1;
        
        // Open overlay
        readerOverlay.classList.add('open');
        readerOverlay.setAttribute('aria-hidden', 'false');
        
        // Render first page
        renderPage(currentPageNum);
        
        // Show controls initially
        showControls();
        resetFadeTimer();
    }).catch(err => {
        console.error('Error loading PDF in reader:', err);
    });

    function renderPage(pageNum) {
        if (!pdfDoc) return;
        
        if (renderTask) {
            renderTask.cancel();
            renderTask = null;
        }

        pdfDoc.getPage(pageNum).then(page => {
            const viewport = page.getViewport({ scale: 1.0 });
            
            // Calculate scale to fit page container
            const containerWidth = window.innerWidth;
            const containerHeight = window.innerHeight;
            
            const scaleX = containerWidth / viewport.width;
            const scaleY = containerHeight / viewport.height;
            const scale = Math.min(scaleX, scaleY);

            const scaledViewport = page.getViewport({ scale: scale });

            canvas.width = scaledViewport.width;
            canvas.height = scaledViewport.height;

            const renderContext = {
                canvasContext: ctx,
                viewport: scaledViewport
            };

            renderTask = page.render(renderContext);
            renderTask.promise.then(() => {
                renderTask = null;
            }).catch(err => {
                if (err.name !== 'RenderingCancelledException') {
                    console.error('Error rendering page:', err);
                }
            });

            // Update controls disabled state
            if (prevBtn) prevBtn.disabled = pageNum <= 1;
            if (nextBtn) nextBtn.disabled = pageNum >= totalPages;
            if (indicator) indicator.textContent = `Page ${pageNum} / ${totalPages}`;
        });
    }

    let isFlipping = false;

    function goPrev() {
        if (isFlipping || currentPageNum <= 1 || !pdfDoc) return;
        isFlipping = true;
        
        canvas.classList.add('page-flip-out-right');
        setTimeout(() => {
            currentPageNum--;
            renderPage(currentPageNum);
            
            canvas.classList.remove('page-flip-out-right');
            canvas.classList.add('page-flip-in-left');
            canvas.offsetHeight; // force reflow
            
            canvas.classList.remove('page-flip-in-left');
            isFlipping = false;
        }, 200);
    }

    function goNext() {
        if (isFlipping || currentPageNum >= totalPages || !pdfDoc) return;
        isFlipping = true;
        
        canvas.classList.add('page-flip-out-left');
        setTimeout(() => {
            currentPageNum++;
            renderPage(currentPageNum);
            
            canvas.classList.remove('page-flip-out-left');
            canvas.classList.add('page-flip-in-right');
            canvas.offsetHeight; // force reflow
            
            canvas.classList.remove('page-flip-in-right');
            isFlipping = false;
        }, 200);
    }

    // Set up button actions
    if (prevBtn) prevBtn.onclick = (e) => { e.stopPropagation(); goPrev(); };
    if (nextBtn) nextBtn.onclick = (e) => { e.stopPropagation(); goNext(); };
    
    // Page click logic (right side next, left side prev)
    pagesContainer.onclick = (e) => {
        const clickX = e.clientX;
        const width = window.innerWidth;
        if (clickX > width / 2) {
            goNext();
        } else {
            goPrev();
        }
    };

    function closeReader() {
        readerOverlay.classList.remove('open');
        readerOverlay.setAttribute('aria-hidden', 'true');
        
        // Remove event listeners
        document.removeEventListener('keydown', handleKeydown);
        readerOverlay.removeEventListener('mousemove', resetFadeTimer);
        readerOverlay.removeEventListener('click', resetFadeTimer);
        window.removeEventListener('resize', handleResize);
        
        if (fadeTimer) {
            clearTimeout(fadeTimer);
            fadeTimer = null;
        }

        if (renderTask) {
            renderTask.cancel();
            renderTask = null;
        }
        pdfDoc = null;
    }

    if (closeBtn) closeBtn.onclick = (e) => { e.stopPropagation(); closeReader(); };

    // Keyboard handlers
    function handleKeydown(e) {
        if (e.key === 'Escape') {
            closeReader();
        } else if (e.key === 'ArrowRight') {
            goNext();
        } else if (e.key === 'ArrowLeft') {
            goPrev();
        }
    }
    document.addEventListener('keydown', handleKeydown);

    // Resize handler
    function handleResize() {
        renderPage(currentPageNum);
    }
    window.addEventListener('resize', handleResize);

    // Controls fading logic
    let fadeTimer = null;

    function showControls() {
        if (controls) {
            controls.classList.add('visible');
        }
    }

    function hideControls() {
        if (controls) {
            controls.classList.remove('visible');
        }
    }

    function resetFadeTimer() {
        showControls();
        if (fadeTimer) {
            clearTimeout(fadeTimer);
        }
        fadeTimer = setTimeout(hideControls, 3000);
    }

    // Bind mousemove and click to keep controls visible
    readerOverlay.addEventListener('mousemove', resetFadeTimer);
    readerOverlay.addEventListener('click', resetFadeTimer);
}

function initPdfBookViewer(pdfUrl) {
    if (typeof pdfjsLib === 'undefined') {
        console.error('PDF.js is not loaded.');
        return;
    }
    
    // Set worker
    pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.4.120/pdf.worker.min.js';
    
    let pdfDoc = null;
    let totalPageCount = 0;
    let leafCount = 0;
    let currentLeaf = 0;
    let renderTasks = {}; // pageNum -> RenderTask
    const renderedPages = new Set();
    
    // Register cleanup function
    window.activePdfBookCleanup = () => {
        for (const pageNum in renderTasks) {
            if (renderTasks[pageNum]) {
                renderTasks[pageNum].cancel();
            }
        }
        renderTasks = {};
        renderedPages.clear();
        pdfDoc = null;
    };
    
    pdfjsLib.getDocument(pdfUrl).promise.then(pdf => {
        pdfDoc = pdf;
        totalPageCount = pdf.numPages;
        leafCount = Math.ceil(totalPageCount / 2);
        
        const spinner = document.getElementById('book-loading-spinner');
        const wrapper = document.getElementById('book-preview-wrapper');
        if (spinner) spinner.classList.add('d-none');
        if (wrapper) wrapper.classList.remove('d-none');
        
        buildBookDOM();
        updateBookState();
        setupControls();
    }).catch(err => {
        console.error('Error loading PDF: ', err);
        const spinner = document.getElementById('book-loading-spinner');
        if (spinner) {
            spinner.innerHTML = `
                <span class="material-icons-round" style="color: #ef4444; font-size: 40px;">error</span>
                <p style="margin-top: 8px;">Failed to load PDF preview.</p>
            `;
        }
    });
    
    function buildBookDOM() {
        const book = document.getElementById('pdf-book');
        if (!book) return;
        
        let html = '';
        for (let i = 0; i < leafCount; i++) {
            const frontPageNum = 2 * i + 1;
            const backPageNum = 2 * i + 2;
            
            let frontHTML = '';
            if (frontPageNum <= totalPageCount) {
                frontHTML = `
                    <div class="book-page page-front" data-page="${frontPageNum}">
                        <canvas id="pdf-canvas-${frontPageNum}"></canvas>
                        <div class="page-loading-status" id="status-${frontPageNum}" style="position: absolute; font-size: 11px; opacity: 0.5;">Loading...</div>
                    </div>
                `;
            } else {
                frontHTML = `
                    <div class="book-page page-front">
                        <div class="empty-page">End of Document</div>
                    </div>
                `;
            }
            
            let backHTML = '';
            if (backPageNum <= totalPageCount) {
                backHTML = `
                    <div class="book-page page-back" data-page="${backPageNum}">
                        <canvas id="pdf-canvas-${backPageNum}"></canvas>
                        <div class="page-loading-status" id="status-${backPageNum}" style="position: absolute; font-size: 11px; opacity: 0.5;">Loading...</div>
                    </div>
                `;
            } else {
                backHTML = `
                    <div class="book-page page-back">
                        <div class="empty-page">End of Document</div>
                    </div>
                `;
            }
            
            html += `
                <div class="book-leaf" id="leaf-${i}">
                    ${frontHTML}
                    ${backHTML}
                </div>
            `;
        }
        book.innerHTML = html;
        
        // Add click events to pages for direct flips
        for (let i = 0; i < leafCount; i++) {
            const leaf = document.getElementById(`leaf-${i}`);
            if (!leaf) continue;
            
            const front = leaf.querySelector('.page-front');
            if (front) {
                front.addEventListener('click', () => {
                    if (currentLeaf === i) {
                        flipNext();
                    }
                });
            }
            
            const back = leaf.querySelector('.page-back');
            if (back) {
                back.addEventListener('click', () => {
                    if (currentLeaf === i + 1) {
                        flipPrev();
                    }
                });
            }
        }
    }
    
    function flipNext() {
        if (currentLeaf < leafCount) {
            currentLeaf++;
            updateBookState();
        }
    }
    
    function flipPrev() {
        if (currentLeaf > 0) {
            currentLeaf--;
            updateBookState();
        }
    }
    
    function setupControls() {
        const prevBtn = document.getElementById('book-prev');
        const nextBtn = document.getElementById('book-next');
        
        if (prevBtn) {
            const newPrevBtn = prevBtn.cloneNode(true);
            prevBtn.parentNode.replaceChild(newPrevBtn, prevBtn);
            newPrevBtn.addEventListener('click', flipPrev);
        }
        if (nextBtn) {
            const newNextBtn = nextBtn.cloneNode(true);
            nextBtn.parentNode.replaceChild(newNextBtn, nextBtn);
            newNextBtn.addEventListener('click', flipNext);
        }
        
        // Touch gesture support on book container
        const bookContainer = document.querySelector('.book-container');
        if (bookContainer) {
            let startX = 0;
            bookContainer.addEventListener('touchstart', (e) => {
                startX = e.touches[0].clientX;
            }, { passive: true });
            
            bookContainer.addEventListener('touchend', (e) => {
                const diffX = e.changedTouches[0].clientX - startX;
                if (Math.abs(diffX) > 50) {
                    if (diffX > 0) {
                        flipPrev();
                    } else {
                        flipNext();
                    }
                }
            }, { passive: true });
        }
    }
    
    function updateBookState() {
        for (let i = 0; i < leafCount; i++) {
            const leaf = document.getElementById(`leaf-${i}`);
            if (!leaf) continue;
            
            if (i < currentLeaf) {
                leaf.classList.add('flipped');
                leaf.style.zIndex = i;
            } else {
                leaf.classList.remove('flipped');
                leaf.style.zIndex = leafCount - i;
            }
            
            if (i === currentLeaf || i === currentLeaf - 1) {
                leaf.classList.add('active');
            } else {
                leaf.classList.remove('active');
            }
        }
        
        const prevBtn = document.getElementById('book-prev');
        const nextBtn = document.getElementById('book-next');
        const indicator = document.getElementById('book-page-indicator');
        
        if (prevBtn) prevBtn.disabled = (currentLeaf === 0);
        if (nextBtn) nextBtn.disabled = (currentLeaf === leafCount);
        
        if (indicator) {
            if (currentLeaf === 0) {
                indicator.textContent = `Page 1 / ${totalPageCount}`;
            } else if (currentLeaf === leafCount) {
                indicator.textContent = `Page ${totalPageCount} / ${totalPageCount}`;
            } else {
                const startPage = 2 * currentLeaf;
                const endPage = Math.min(2 * currentLeaf + 1, totalPageCount);
                indicator.textContent = `Pages ${startPage}-${endPage} / ${totalPageCount}`;
            }
        }
        
        const visiblePages = [];
        if (currentLeaf > 0) visiblePages.push(2 * currentLeaf);
        if (currentLeaf < leafCount) visiblePages.push(2 * currentLeaf + 1);
        
        const preloadPages = [];
        if (currentLeaf + 1 <= leafCount) {
            if (2 * (currentLeaf + 1) <= totalPageCount) preloadPages.push(2 * (currentLeaf + 1));
            if (2 * (currentLeaf + 1) + 1 <= totalPageCount) preloadPages.push(2 * (currentLeaf + 1) + 1);
        }
        if (currentLeaf - 1 > 0) {
            if (2 * (currentLeaf - 1) <= totalPageCount) preloadPages.push(2 * (currentLeaf - 1));
            if (2 * (currentLeaf - 1) + 1 <= totalPageCount) preloadPages.push(2 * (currentLeaf - 1) + 1);
        }
        
        const neededPages = new Set([...visiblePages, ...preloadPages]);
        
        for (const pageNum in renderTasks) {
            const p = parseInt(pageNum);
            if (!neededPages.has(p)) {
                if (renderTasks[p]) {
                    renderTasks[p].cancel();
                    delete renderTasks[p];
                }
            }
        }
        
        visiblePages.forEach(ensurePageRendered);
        preloadPages.forEach(ensurePageRendered);
    }
    
    function ensurePageRendered(pageNum) {
        if (pageNum > totalPageCount || pageNum < 1) return;
        if (renderedPages.has(pageNum)) return;
        if (renderTasks[pageNum]) return;
        
        pdfDoc.getPage(pageNum).then(page => {
            const canvas = document.getElementById(`pdf-canvas-${pageNum}`);
            const statusLabel = document.getElementById(`status-${pageNum}`);
            if (!canvas) return;
            
            const ctx = canvas.getContext('2d');
            const viewport = page.getViewport({ scale: 1.5 });
            
            canvas.width = viewport.width;
            canvas.height = viewport.height;
            
            const renderContext = {
                canvasContext: ctx,
                viewport: viewport
            };
            
            const renderTask = page.render(renderContext);
            renderTasks[pageNum] = renderTask;
            
            renderTask.promise.then(() => {
                delete renderTasks[pageNum];
                renderedPages.add(pageNum);
                if (statusLabel) statusLabel.classList.add('d-none');
            }).catch(err => {
                delete renderTasks[pageNum];
                if (err.name !== 'RenderingCancelledException') {
                    console.error(`Page ${pageNum} render error: `, err);
                }
            });
        });
    }
}

function setupScrollTracker() {
    const trackerSteps = document.querySelectorAll('.tracker-step');
    const bead = document.getElementById('tracker-bead');
    const progress = document.getElementById('tracker-progress');
    const rightPane = document.querySelector('.right-pane');
    if (trackerSteps.length === 0 || !rightPane) return;
    
    // Add smooth scrolling to tracker clicks
    trackerSteps.forEach(step => {
        step.addEventListener('click', () => {
            const targetId = step.getAttribute('data-target');
            const target = document.querySelector(targetId);
            if (target) {
                const offset = window.innerWidth > 991 ? 60 : 40;
                window.scrollTo({
                    top: target.offsetTop - offset,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Intercept Header Navigation Links to scroll with offset
    const navLinks = document.querySelectorAll('.nav-link, .logo');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (!href) return;
            
            if (href === '#' || href.startsWith('#')) {
                e.preventDefault();
                let targetTop = 0;
                if (href !== '#') {
                    const target = document.querySelector(href);
                    if (target) {
                        const offset = window.innerWidth > 991 ? 60 : 40;
                        targetTop = target.offsetTop - offset;
                    }
                }
                
                window.scrollTo({
                    top: targetTop,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Scroll handler for updating line and bead positions
    function onScroll() {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        
        // Calculate total scroll range
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        
        // Update vertical bead and progress track percentage height
        if (bead) bead.style.top = `${scrollPercent}%`;
        if (progress) progress.style.height = `${scrollPercent}%`;
        
        // Detect which section is active in right pane
        let activeSectionId = '';
        const sections = rightPane.querySelectorAll('section');
        const offset = window.innerWidth > 991 ? 80 : 60;
        
        sections.forEach(section => {
            if (scrollTop >= (section.offsetTop - offset)) {
                activeSectionId = '#' + section.getAttribute('id');
            }
        });
        
        // Handle bottom edge case
        const isAtBottom = (scrollTop + window.innerHeight) >= (document.documentElement.scrollHeight - 50);
        if (isAtBottom) {
            activeSectionId = '#education';
        }
        
        // Highlight active step dots
        trackerSteps.forEach(step => {
            if (step.getAttribute('data-target') === activeSectionId) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });
    }

    window.addEventListener('scroll', onScroll);
    window.addEventListener('resize', onScroll);
    onScroll(); // Run once to align positions
}

function setupEmailObfuscation(obfuscatedEmail) {
    const emailBtn = document.getElementById('email-btn');
    if (!emailBtn) return;

    emailBtn.addEventListener('click', (e) => {
        e.preventDefault();
        try {
            const email = atob(obfuscatedEmail);
            window.open(`mailto:${email}`, '_blank');
        } catch (err) {
            console.error('Failed to decode email:', err);
        }
    });
}


