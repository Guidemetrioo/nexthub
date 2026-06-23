document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // 1. SCROLL EFFECT ON HEADER
    // ==========================================================================
    const header = document.getElementById('header');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // ==========================================================================
    // 2. MOBILE MENU TOGGLE
    // ==========================================================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const btnCloseMenu = document.querySelector('.btn-close-menu');

    const toggleMenu = () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.classList.toggle('no-scroll');
    };

    const closeMenu = () => {
        menuToggle.classList.remove('active');
        navMenu.classList.remove('active');
        document.body.classList.remove('no-scroll');
    };

    menuToggle.addEventListener('click', toggleMenu);
    
    // Close menu when clicking links
    navLinks.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    if (btnCloseMenu) {
        btnCloseMenu.addEventListener('click', closeMenu);
    }

    // ==========================================================================
    // 3. FAQ ACCORDION LOGIC
    // ==========================================================================
    const faqQuestions = document.querySelectorAll('.faq-question');

    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            const faqItem = question.parentElement;
            const faqAnswer = faqItem.querySelector('.faq-answer');
            const isActive = faqItem.classList.contains('active');
            
            // Close all other active items
            document.querySelectorAll('.faq-item.active').forEach(item => {
                if (item !== faqItem) {
                    item.classList.remove('active');
                    item.querySelector('.faq-answer').style.maxHeight = null;
                }
            });

            // Toggle current item
            if (isActive) {
                faqItem.classList.remove('active');
                faqAnswer.style.maxHeight = null;
            } else {
                faqItem.classList.add('active');
                faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
            }
        });
    });

    // ==========================================================================
    // 4. INTERACTIVE ROI CALCULATOR
    // ==========================================================================
    const adSpendInput = document.getElementById('ad-spend');
    const adSpendNum = document.getElementById('ad-spend-num');
    
    const currentCrInput = document.getElementById('current-cr');
    const currentCrNum = document.getElementById('current-cr-num');
    
    const leadValueInput = document.getElementById('lead-value');
    
    const currentLeadsEl = document.getElementById('current-leads');
    const nexthubLeadsEl = document.getElementById('nexthub-leads');
    const lostRevenueEl = document.getElementById('lost-revenue');
    const nexthubCrValEl = document.getElementById('nexthub-cr-val');

    // Sync input range with text number inputs
    const syncAndCalculate = (source, target, isAdSpend = false, isCr = false) => {
        target.value = source.value;
        calculateROI();
    };

    // Listeners for Ad Spend
    adSpendInput.addEventListener('input', () => syncAndCalculate(adSpendInput, adSpendNum));
    adSpendNum.addEventListener('input', () => {
        // Enforce limits on text input
        let val = parseInt(adSpendNum.value) || 0;
        if (val < 500) val = 500;
        if (val > 500000) val = 500000;
        adSpendInput.value = val;
        calculateROI();
    });

    // Listeners for Conversion Rate
    currentCrInput.addEventListener('input', () => syncAndCalculate(currentCrInput, currentCrNum));
    currentCrNum.addEventListener('input', () => {
        let val = parseFloat(currentCrNum.value) || 0;
        if (val < 0.1) val = 0.1;
        if (val > 25) val = 25;
        currentCrInput.value = val;
        calculateROI();
    });

    // Listener for Lead Value
    leadValueInput.addEventListener('input', calculateROI);

    // ROI Calculator Formula
    function calculateROI() {
        const adSpend = parseFloat(adSpendInput.value) || 0;
        const currentCR = parseFloat(currentCrInput.value) || 0;
        const leadValue = parseFloat(leadValueInput.value) || 0;

        // Assumptions
        const averageCPC = 1.50; // R$ 1.50 cost per click average
        const visitors = adSpend / averageCPC;

        // Next Hub CR is set to either 5.0% or 2.5 times the current CR (up to a max of 12%)
        const nextHubCR = Math.min(12.0, Math.max(5.0, currentCR * 2.5));

        // Calculate Leads
        const currentLeads = Math.round(visitors * (currentCR / 100));
        const nextHubLeads = Math.round(visitors * (nextHubCR / 100));

        // Calculate Revenue
        const currentRevenue = currentLeads * leadValue;
        const nextHubRevenue = nextHubLeads * leadValue;

        // Lost revenue
        const lostRevenue = nextHubRevenue - currentRevenue;

        // Update UI
        if (nexthubCrValEl) {
            nexthubCrValEl.textContent = nextHubCR.toLocaleString('pt-BR', {minimumFractionDigits: 0, maximumFractionDigits: 1});
        }
        currentLeadsEl.innerHTML = `${currentLeads} leads / <span style="opacity: 0.8">R$ ${currentRevenue.toLocaleString('pt-BR')}</span>`;
        nexthubLeadsEl.innerHTML = `${nextHubLeads} leads / <span style="opacity: 0.9">R$ ${nextHubRevenue.toLocaleString('pt-BR')}</span>`;
        
        if (lostRevenue > 0) {
            lostRevenueEl.textContent = `R$ ${lostRevenue.toLocaleString('pt-BR')} / mês`;
            lostRevenueEl.style.color = '#ef4444';
        } else {
            lostRevenueEl.textContent = `R$ 0 / mês`;
            lostRevenueEl.style.color = '#10b981';
        }
    }

    // Initial calculation
    calculateROI();

    // ==========================================================================
    // 5. LEAD FORM SUBMISSION SIMULATION
    // ==========================================================================
    const leadForm = document.getElementById('lead-form');
    const formSuccess = document.getElementById('form-success');

    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const submitBtn = leadForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.textContent;
            
            // Show loading state
            submitBtn.disabled = true;
            submitBtn.textContent = 'Enviando...';

            // Gather values
            const formData = {
                name: document.getElementById('client-name').value,
                phone: document.getElementById('client-phone').value,
                site: document.getElementById('client-site').value,
                need: document.getElementById('client-need').value,
                timestamp: new Date().toISOString()
            };

            // Log details in console mimicking backend API capture
            console.log('Lead Captured Successfully:', formData);

            // Simulate server network delay
            setTimeout(() => {
                // Hide form, show success message
                leadForm.style.display = 'none';
                formSuccess.style.display = 'flex';
                
                // Track simulated pixel events
                if (typeof window.fbq === 'function') {
                    window.fbq('track', 'Lead');
                }
                if (typeof window.gtag === 'function') {
                    window.gtag('event', 'generate_lead', {
                        'value': parseFloat(adSpendInput.value) || 0,
                        'currency': 'BRL'
                    });
                }
            }, 1200);
        });
    }

    // ==========================================================================
    // 6. SCROLL ANIMATION EFFECTS
    // ==========================================================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const animateOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Apply animation targets - expanded to cover all new sections
    const animationTargets = document.querySelectorAll(
        '.service-card, .manifesto-intro-box, .manifesto-details-box, ' +
        '.calc-card, .contact-card, .erro-card, .erro-bottom-message, ' +
        '.diferencial-main-card, .diferencial-compare-card, .delivery-summary-box, ' +
        '.eco-step-card, .dashboard-highlight-box, .solutions-tabs, ' +
        '.solutions-content-wrapper, .package-card, .closing-banner-card'
    );
    animationTargets.forEach((target, index) => {
        target.style.opacity = '0';
        target.style.transform = 'translateY(20px)';
        target.style.transition = `opacity 0.6s ease-out ${index * 0.08}s, transform 0.6s ease-out ${index * 0.08}s`;
        animateOnScroll.observe(target);
    });

    // Custom CSS style block for fade-in scroll animation
    const styleSheet = document.createElement('style');
    styleSheet.innerText = `
        .in-view {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
    `;
    document.head.appendChild(styleSheet);

    // ==========================================================================
    // 7. SCROLL PROGRESS BAR LOGIC
    // ==========================================================================
    const scrollProgress = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
        if (scrollProgress) {
            scrollProgress.style.width = scrolled + '%';
        }
    });

    // ==========================================================================
    // 8. WHATSAPP PHONE MASK LOGIC
    // ==========================================================================
    const phoneInput = document.getElementById('client-phone');
    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let input = e.target.value.replace(/\D/g, '');
            if (input.length > 11) input = input.slice(0, 11);
            
            if (input.length === 0) {
                e.target.value = '';
            } else if (input.length <= 2) {
                e.target.value = `(${input}`;
            } else if (input.length <= 7) {
                e.target.value = `(${input.slice(0, 2)}) ${input.slice(2)}`;
            } else {
                e.target.value = `(${input.slice(0, 2)}) ${input.slice(2, 7)}-${input.slice(7)}`;
            }
        });
    }

    // ==========================================================================
    // 9. SERVICE TABS SWITCHING LOGIC (PITCH DECK)
    // ==========================================================================
    const tabBtns = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');

    tabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            tabBtns.forEach(b => b.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            const targetEl = document.getElementById(`tab-${targetTab}`);
            if (targetEl) {
                targetEl.classList.add('active');
            }

            // Se for a aba de automação, reinicia a simulação do chat
            if (targetTab === 'automacao') {
                if (typeof window.restartWhatsAppSimulation === 'function') {
                    window.restartWhatsAppSimulation();
                }
            }
        });
    });

    // ==========================================================================
    // 10. WHATSAPP BOT CHAT SIMULATOR
    // ==========================================================================
    const chatBody = document.getElementById('whatsapp-chat-body');
    
    function appendMessage(text, sender) {
        if (!chatBody) return;
        const msgEl = document.createElement('div');
        msgEl.className = `whatsapp-msg ${sender}`;
        msgEl.innerText = text;
        chatBody.appendChild(msgEl);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function appendOptions(options) {
        if (!chatBody) return;
        const optContainer = document.createElement('div');
        optContainer.className = 'whatsapp-options';
        options.forEach(opt => {
            const btn = document.createElement('button');
            btn.className = 'chat-btn-opt';
            btn.innerText = opt.text;
            btn.addEventListener('click', () => {
                optContainer.remove();
                appendMessage(opt.text, 'outgoing');
                setTimeout(() => {
                    showTypingAndRespond(opt.nextState);
                }, 600);
            });
            optContainer.appendChild(btn);
        });
        chatBody.appendChild(optContainer);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function showTypingAndRespond(nextStateFunc) {
        if (!chatBody) return;
        const typingEl = document.createElement('div');
        typingEl.className = 'typing-indicator';
        typingEl.innerHTML = `
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
            <span class="typing-dot"></span>
        `;
        chatBody.appendChild(typingEl);
        chatBody.scrollTop = chatBody.scrollHeight;

        setTimeout(() => {
            typingEl.remove();
            nextStateFunc();
        }, 1000);
    }

    function startSimulation() {
        if (!chatBody) return;
        chatBody.innerHTML = '';
        appendMessage("Olá! Seja bem-vindo à Next.Hub 🚀", "incoming");
        setTimeout(() => {
            appendMessage("Sou o robô inteligente integrado ao sistema de gestão. Como posso te ajudar hoje?", "incoming");
            appendOptions([
                { text: "Quero ver os Serviços 🌐", nextState: stateServicos },
                { text: "Quero agendar uma reunião 📅", nextState: stateAgendar },
                { text: "Falar com suporte técnico ⚙️", nextState: stateSuporte }
            ]);
        }, 500);
    }

    function stateServicos() {
        appendMessage("Excelente! Nós criamos sua infraestrutura digital completa: \n\n1. Site com foco em SEO\n2. Sistema de gestão (CRM/ERP)\n3. Automação e Bot de WhatsApp\n4. Suporte & Manutenção\n\nTudo integrado no mesmo banco de dados. Qual te interessa mais?", "incoming");
        appendOptions([
            { text: "Sistemas de Gestão 📊", nextState: () => {
                appendMessage("Nossos sistemas gerenciam financeiro, agenda, clientes e equipe em tempo real com acesso direto no celular.", "incoming");
                appendOptions([{ text: "Voltar ao início ↩️", nextState: startSimulation }]);
            }},
            { text: "Automação e Bots 💬", nextState: () => {
                appendMessage("Nossos bots realizam triagem e agendam clientes diretamente no WhatsApp, salvando tudo no seu painel.", "incoming");
                appendOptions([{ text: "Voltar ao início ↩️", nextState: startSimulation }]);
            }},
            { text: "Voltar ao início ↩️", nextState: startSimulation }
        ]);
    }

    function stateAgendar() {
        appendMessage("Perfeito! Vamos agendar seu diagnóstico gratuito. Qual o melhor horário para você?", "incoming");
        appendOptions([
            { text: "Amanhã às 14:00h", nextState: stateConfirmarAgendamento },
            { text: "Amanhã às 16:00h", nextState: stateConfirmarAgendamento },
            { text: "Outro horário", nextState: () => {
                appendMessage("Sem problemas! Digite seus dados no formulário de contato abaixo que definimos o melhor horário pelo WhatsApp.", "incoming");
                appendOptions([{ text: "Voltar ao início ↩️", nextState: startSimulation }]);
            }}
        ]);
    }

    function stateConfirmarAgendamento() {
        appendMessage("Confirmado! 🎉 Agendamento realizado com sucesso e salvo no painel administrativo do gestor.", "incoming");
        appendMessage("Nosso sistema enviará um lembrete automático 1 hora antes pelo WhatsApp para evitar faltas. Obrigado!", "incoming");
        appendOptions([
            { text: "Voltar ao início ↩️", nextState: startSimulation }
        ]);
    }

    function stateSuporte() {
        appendMessage("O suporte Next.Hub é direto e sem burocracia de tickets. Um técnico especialista entrará em contato em instantes.", "incoming");
        appendOptions([
            { text: "Voltar ao início ↩️", nextState: startSimulation }
        ]);
    }

    // Expor globalmente para reiniciar quando a aba for selecionada
    window.restartWhatsAppSimulation = startSimulation;

    // Iniciar a simulação no carregamento inicial da página
    if (chatBody) {
        startSimulation();
    }

    // ==========================================================================
    // 11. PITCH DECK PRESENTATION MODE ENGINE
    // ==========================================================================
    let currentSlideIndex = 0;
    let pitchModeActive = false;
    const slides = document.querySelectorAll('.pitch-slide');
    const startPitchBtn = document.getElementById('start-pitch-btn');
    const pitchControls = document.getElementById('pitch-controls');
    const prevBtn = document.getElementById('pitch-prev-btn');
    const nextBtn = document.getElementById('pitch-next-btn');
    const exitBtn = document.getElementById('pitch-exit-btn');
    const currentIndicator = document.getElementById('pitch-current-indicator');
    const totalIndicator = document.getElementById('pitch-total-indicator');

    if (totalIndicator) {
        totalIndicator.innerText = slides.length;
    }

    function updateSlideVisibility() {
        slides.forEach((slide, index) => {
            if (index === currentSlideIndex) {
                slide.classList.add('active-slide');
                slide.classList.add('in-view');
                
                // Forçar a exibição instantânea dos cards internos do slide ativo
                slide.querySelectorAll(
                    '.service-card, .erro-card, .calc-card, .contact-card, ' +
                    '.diferencial-main-card, .diferencial-compare-card, ' +
                    '.eco-step-card, .dashboard-highlight-box, .package-card'
                ).forEach(el => {
                    el.classList.add('in-view');
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0)';
                });
            } else {
                slide.classList.remove('active-slide');
            }
        });

        if (currentIndicator) {
            currentIndicator.innerText = currentSlideIndex + 1;
        }

        // Se for o slide do WhatsApp (id="solucoes"), forçar o reinício da simulação se a aba de automação estiver ativa
        const currentSlide = slides[currentSlideIndex];
        if (currentSlide && currentSlide.id === 'solucoes') {
            const activeTab = currentSlide.querySelector('.tab-btn.active');
            if (activeTab && activeTab.getAttribute('data-tab') === 'automacao') {
                if (typeof window.restartWhatsAppSimulation === 'function') {
                    window.restartWhatsAppSimulation();
                }
            }
        }
    }

    function enterPitchMode() {
        pitchModeActive = true;
        document.body.classList.add('pitch-mode-active');
        currentSlideIndex = 0;
        updateSlideVisibility();
    }

    function exitPitchMode() {
        pitchModeActive = false;
        document.body.classList.remove('pitch-mode-active');
        slides.forEach(slide => {
            slide.classList.remove('active-slide');
        });
        window.scrollTo(0, 0);
    }

    function nextSlide() {
        if (currentSlideIndex < slides.length - 1) {
            currentSlideIndex++;
            updateSlideVisibility();
        }
    }

    function prevSlide() {
        if (currentSlideIndex > 0) {
            currentSlideIndex--;
            updateSlideVisibility();
        }
    }

    // Event listeners
    if (startPitchBtn) {
        startPitchBtn.addEventListener('click', enterPitchMode);
    }

    if (nextBtn) {
        nextBtn.addEventListener('click', nextSlide);
    }

    if (prevBtn) {
        prevBtn.addEventListener('click', prevSlide);
    }

    if (exitBtn) {
        exitBtn.addEventListener('click', exitPitchMode);
    }

    // Teclas de atalho para a apresentação
    document.addEventListener('keydown', (e) => {
        if (!pitchModeActive) return;

        if (e.key === 'ArrowRight' || e.key === ' ') {
            e.preventDefault();
            nextSlide();
        } else if (e.key === 'ArrowLeft') {
            e.preventDefault();
            prevSlide();
        } else if (e.key === 'Escape') {
            e.preventDefault();
            exitPitchMode();
        }
    });
});

