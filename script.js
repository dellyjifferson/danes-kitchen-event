document.addEventListener('DOMContentLoaded', () => {
    const translations = {
        fr: {
            navCatalog: 'Catalogue', navAbout: 'À propos', navServices: 'Nos services', navContact: 'Contact',
            navBook: 'Réserver un événement', orderCta: 'Commander', homeLink: "Dane's Kitchen, accueil",
            featureCakeLink: 'Découvrir nos pâtisseries', featureFoodLink: 'Découvrir notre cuisine',
            featureEventLink: 'Découvrir nos décorations', emailLink: 'Envoyer un e-mail',
            whatsappLink: 'Contacter sur WhatsApp', tiktokLink: 'Voir TikTok',
            navLocation: 'Voir la zone de Port-au-Prince', menuOpen: 'Ouvrir le menu',
            mainNavLabel: 'Navigation principale', accountOpen: 'Ouvrir le compte et les préférences',
            heroImageAlt: 'Une table élégamment préparée pour un événement',
            cakeImageAlt: 'Gâteau de célébration personnalisé', foodImageAlt: 'Cuisine et service traiteur',
            eventImageAlt: 'Décoration événementielle', aboutImageAlt: "Création pâtissière Dane's Kitchen",
            location: 'Port-au-Prince, Haïti',
            accountPanel: 'Compte et préférences', accountTitle: 'Compte et préférences', guestName: 'Visiteur',
            guestStatus: 'Mode visiteur · la connexion n’est pas configurée', languageLabel: 'Langue', themeLabel: 'Thème', themeLight: 'Clair',
            themeDark: 'Sombre', preferencesNote: 'Vos préférences sont enregistrées sur cet appareil.',
            heroEyebrow: 'Pâtisserie · Cuisine · Événements', heroTitle: 'Chaque moment mérite d’être savoureux',
            heroCopy: 'Découvrez une cuisine faite maison, des créations pâtissières sur mesure et une décoration pensée jusqu’au moindre détail.',
            heroCatalog: 'Voir le catalogue', heroBooking: 'Réserver un événement', featuredEyebrow: "Les créations Dane's",
            featuredTitle: 'Une saveur pour chaque occasion', featuredCopy: 'Des réalisations fraîches, élégantes et personnalisées pour vos célébrations.',
            featureCakeTitle: 'Pâtisserie sur mesure', featureCakeCopy: 'Gâteaux, desserts et douceurs personnalisés',
            featureFoodTitle: 'Cuisine & traiteur', featureFoodCopy: 'Des plats généreux pour réunir vos invités',
            featureEventTitle: 'Design événementiel', featureEventCopy: 'Une ambiance unique pour chaque célébration',
            aboutEyebrow: 'Notre savoir-faire', aboutTitle: 'Fait avec passion, servi avec élégance',
            aboutCopy: "Dane's Kitchen & Event Design est spécialisée dans la préparation de délices faits maison et dans l’organisation d’événements sur mesure. Chaque création est pensée avec soin, créativité et amour du détail.",
            flowersCopy: 'Nous créons aussi des bouquets naturels ou artificiels, des centres de table raffinés et des décorations florales personnalisées pour sublimer vos moments les plus importants.',
            serviceCake: 'Pâtisserie', serviceFood: 'Cuisine & traiteur', serviceEvents: "Organisation d'événements",
            serviceFlowers: 'Arrangements floraux', servicePate: 'Pâté Maison', inquiryEyebrow: 'Parlons de votre projet',
            inquiryTitle: 'Planifions quelque chose de délicieux',
            inquiryCopy: 'Mariage, anniversaire, réception professionnelle ou commande spéciale : partagez vos idées et nous créerons une expérience à votre image.',
            firstName: 'Prénom', lastName: 'Nom', emailLabel: 'Adresse électronique',
            emailPlaceholder: 'email@exemple.com', messageLabel: 'Parlez-nous de votre événement',
            messagePlaceholder: "Type d'événement, date, nombre d'invités, préférences...", sendRequest: 'Envoyer ma demande',
            footerQuote: 'Des moments précieux, sublimés avec goût et élégance.',
            footerDescription: 'Pâtisserie, cuisine, fleurs et décoration événementielle sur mesure pour vos célébrations.',
            footerExplore: 'Explorer', footerServices: 'Services', footerCatering: 'Cuisine', footerEvents: 'Événements',
            footerVisit: 'Nous rejoindre', footerByAppointment: 'Sur réservation',
            copyright: "Dane's Kitchen & Event Design. Tous droits réservés.",
            catalogTitle: 'Nos réalisations', catalogIntro: 'Des créations faites maison pour vos repas et vos plus belles célébrations.',
            filterAll: 'Tout', footerHeading: 'Confiez-nous vos moments les plus importants.',
            footerContactCopy: 'Disponible pour anniversaires, mariages, réceptions et commandes spéciales.',
            orderButton: 'Commander', orderTitle: 'Passer une commande', orderPrompt: 'Complétez le formulaire ci-dessous',
            orderSuccess: 'Commande reçue !', orderThanks: 'Merci pour votre commande. Nous vous contacterons sous 24h pour confirmer les détails.',
            phoneLabel: 'Téléphone / WhatsApp', dateLabel: 'Date souhaitée', quantityLabel: 'Quantité / Nombre de personnes',
            detailsLabel: 'Personnalisation & détails', detailsPlaceholder: 'Saveurs, couleurs, allergies, thème...',
            sendOrder: 'Envoyer ma commande', orderGreeting: "Bonjour Dane's Kitchen & Event Design,",
            orderArticle: 'Article', orderCategory: 'Catégorie/Prix', orderFirstName: 'Prénom',
            orderLastName: 'Nom', orderPhone: 'Téléphone/WhatsApp', orderDate: 'Date souhaitée',
            orderQuantity: 'Quantité', orderDetails: 'Détails/personnalisation', notProvided: '(non fourni)',
            closeOrder: 'Fermer la fenêtre de commande',
            requestGreeting: "Bonjour Dane's Kitchen & Event Design,", requestName: 'Nom', requestEmail: 'E-mail', requestProject: 'Projet'
        },
        en: {
            navCatalog: 'Menu', navAbout: 'About', navServices: 'Our services', navContact: 'Contact',
            navBook: 'Book an event', orderCta: 'Order now', homeLink: "Dane's Kitchen, home",
            featureCakeLink: 'Discover our pastries', featureFoodLink: 'Discover our cuisine',
            featureEventLink: 'Discover our event styling', emailLink: 'Send an email',
            whatsappLink: 'Contact us on WhatsApp', tiktokLink: 'Visit TikTok',
            navLocation: 'View our Port-au-Prince service area', menuOpen: 'Open menu',
            mainNavLabel: 'Main navigation', accountOpen: 'Open account and preferences',
            heroImageAlt: 'An elegant table prepared for an event',
            cakeImageAlt: 'Custom celebration cake', foodImageAlt: 'Cuisine and catering service',
            eventImageAlt: 'Event styling', aboutImageAlt: "Dane's Kitchen pastry creation",
            location: 'Port-au-Prince, Haiti',
            accountPanel: 'Account and preferences', accountTitle: 'Account and preferences', guestName: 'Guest',
            guestStatus: 'Guest mode · sign-in is not configured', languageLabel: 'Language', themeLabel: 'Theme', themeLight: 'Light',
            themeDark: 'Dark', preferencesNote: 'Your preferences are saved on this device.',
            heroEyebrow: 'Pastry · Cuisine · Events', heroTitle: 'Every moment deserves something delicious',
            heroCopy: 'Discover homemade cuisine, custom pastry creations, and thoughtful event styling down to the last detail.',
            heroCatalog: 'Explore the menu', heroBooking: 'Book an event', featuredEyebrow: "Dane's creations",
            featuredTitle: 'A flavor for every occasion', featuredCopy: 'Fresh, elegant, personalized creations for your celebrations.',
            featureCakeTitle: 'Custom pastries', featureCakeCopy: 'Custom cakes, desserts, and sweet treats',
            featureFoodTitle: 'Cuisine & catering', featureFoodCopy: 'Generous dishes to bring your guests together',
            featureEventTitle: 'Event design', featureEventCopy: 'A unique atmosphere for every celebration',
            aboutEyebrow: 'Our craft', aboutTitle: 'Made with passion, served with elegance',
            aboutCopy: "Dane's Kitchen & Event Design specializes in homemade delights and tailor-made events. Every creation is thoughtfully designed with care, creativity, and attention to detail.",
            flowersCopy: 'We also create natural or artificial bouquets, elegant centerpieces, and custom floral designs to elevate your most important moments.',
            serviceCake: 'Pastry', serviceFood: 'Cuisine & catering', serviceEvents: 'Event planning',
            serviceFlowers: 'Floral arrangements', servicePate: 'Homemade pâté', inquiryEyebrow: 'Tell us about your plans',
            inquiryTitle: "Let's plan something delicious",
            inquiryCopy: 'A wedding, birthday, business reception, or special order? Share your ideas and we’ll create an experience just for you.',
            firstName: 'First name', lastName: 'Last name', emailLabel: 'Email address',
            emailPlaceholder: 'email@example.com', messageLabel: 'Tell us about your event',
            messagePlaceholder: 'Event type, date, guest count, preferences...', sendRequest: 'Send my request',
            footerQuote: 'Precious moments, made beautiful with taste and elegance.',
            footerDescription: 'Custom pastry, cuisine, flowers, and event styling for your celebrations.',
            footerExplore: 'Explore', footerServices: 'Services', footerCatering: 'Cuisine', footerEvents: 'Events',
            footerVisit: 'Find us', footerByAppointment: 'By appointment',
            copyright: "Dane's Kitchen & Event Design. All rights reserved.",
            catalogTitle: 'Our creations', catalogIntro: 'Homemade creations for your meals and your most memorable celebrations.',
            filterAll: 'All', footerHeading: 'Trust us with your most important moments.',
            footerContactCopy: 'Available for birthdays, weddings, receptions, and special orders.',
            orderButton: 'Order', orderTitle: 'Place an order', orderPrompt: 'Complete the form below',
            orderSuccess: 'Order received!', orderThanks: 'Thank you for your order. We will contact you within 24 hours to confirm the details.',
            phoneLabel: 'Phone / WhatsApp', dateLabel: 'Requested date', quantityLabel: 'Quantity / Number of guests',
            detailsLabel: 'Customization & details', detailsPlaceholder: 'Flavors, colors, allergies, theme...',
            sendOrder: 'Send my order', orderGreeting: "Hello Dane's Kitchen & Event Design,",
            orderArticle: 'Item', orderCategory: 'Category/Price', orderFirstName: 'First name',
            orderLastName: 'Last name', orderPhone: 'Phone/WhatsApp', orderDate: 'Requested date',
            orderQuantity: 'Quantity', orderDetails: 'Customization/details', notProvided: '(not provided)',
            closeOrder: 'Close order dialog',
            requestGreeting: "Hello Dane's Kitchen & Event Design,", requestName: 'Name', requestEmail: 'Email', requestProject: 'Event'
        }
    };

    const languagePreference = document.getElementById('languagePreference');
    const themePreference = document.getElementById('themePreference');
    const accountToggle = document.getElementById('accountToggle');
    const accountPanel = document.getElementById('accountPanel');
    let currentLanguage = localStorage.getItem('language') || 'fr';
    window.getSiteText = key => translations[currentLanguage]?.[key] || key;
    window.getSiteLanguage = () => currentLanguage;

    function translatePage(language) {
        currentLanguage = translations[language] ? language : 'fr';
        document.documentElement.lang = currentLanguage;
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const translation = translations[currentLanguage][element.dataset.i18n];
            if (translation) element.textContent = translation;
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(element => {
            const translation = translations[currentLanguage][element.dataset.i18nPlaceholder];
            if (translation) element.placeholder = translation;
        });
        document.querySelectorAll('[data-i18n-alt]').forEach(element => {
            const translation = translations[currentLanguage][element.dataset.i18nAlt];
            if (translation) element.alt = translation;
        });
        document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
            const translation = translations[currentLanguage][element.dataset.i18nAriaLabel];
            if (translation) element.setAttribute('aria-label', translation);
        });
        const isCatalog = window.location.pathname.endsWith('/catalog.html');
        document.title = isCatalog
            ? `${translations[currentLanguage].catalogTitle} | Dane's Kitchen & Event Design`
            : currentLanguage === 'fr'
                ? "Dane's Kitchen & Event Design"
                : "Dane's Kitchen & Event Design — Catering & Events";
        if (languagePreference) languagePreference.value = currentLanguage;
        document.dispatchEvent(new CustomEvent('site-language-change', { detail: { language: currentLanguage } }));
    }

    function applyTheme(theme) {
        document.body.classList.toggle('dark-theme', theme === 'dark');
        if (themePreference) themePreference.value = theme;
    }

    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
    applyTheme(initialTheme);
    translatePage(currentLanguage);

    languagePreference?.addEventListener('change', () => {
        currentLanguage = languagePreference.value;
        localStorage.setItem('language', currentLanguage);
        translatePage(currentLanguage);
    });

    themePreference?.addEventListener('change', () => {
        localStorage.setItem('theme', themePreference.value);
        applyTheme(themePreference.value);
    });

    if (accountToggle && accountPanel) {
        const closeAccountPanel = () => {
            accountPanel.hidden = true;
            accountToggle.setAttribute('aria-expanded', 'false');
        };
        accountToggle.addEventListener('click', () => {
            accountPanel.hidden = !accountPanel.hidden;
            accountToggle.setAttribute('aria-expanded', String(!accountPanel.hidden));
        });
        document.addEventListener('click', event => {
            if (!accountPanel.contains(event.target) && !accountToggle.contains(event.target)) {
                closeAccountPanel();
            }
        });
        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') closeAccountPanel();
        });
    }
    
    // --- Mobile Menu Logic ---
    const hamburger = document.querySelector('.hamburger');
    const nav = document.querySelector('.main-nav');

    if (hamburger && nav) {
        const closeMenu = () => {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
            document.body.classList.remove('menu-open');
            hamburger.setAttribute('aria-expanded', 'false');
        };

        hamburger.addEventListener('click', () => {
            const isOpen = nav.classList.toggle('active');
            hamburger.classList.toggle('active', isOpen);
            document.body.classList.toggle('menu-open', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
        });

        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', closeMenu);
        });

        document.addEventListener('click', event => {
            if (!nav.contains(event.target) && !hamburger.contains(event.target)) {
                closeMenu();
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closeMenu();
            }
        });
    }

    const year = document.getElementById('year');
    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const inquiryForm = document.getElementById('inquiryForm');
    if (inquiryForm) {
        inquiryForm.addEventListener('submit', event => {
            event.preventDefault();
            if (!inquiryForm.reportValidity()) {
                return;
            }

            const formData = new FormData(inquiryForm);
            const text = window.getSiteText;
            const message = [
                text('requestGreeting'),
                '',
                `${text('requestName')} : ${formData.get('firstName')} ${formData.get('lastName')}`,
                `${text('requestEmail')} : ${formData.get('email')}`,
                `${text('requestProject')} : ${formData.get('message')}`
            ].join('\n');

            window.location.href = `https://wa.me/50933315722?text=${encodeURIComponent(message)}`;
        });
    }

    // --- Carousel Logic ---
    const slidesContainer = document.querySelector('.carousel-slide');
    if (slidesContainer) {
        const slides = document.querySelectorAll('.carousel-slide img');
        const prevBtn = document.querySelector('.prev-btn');
        const nextBtn = document.querySelector('.next-btn');
        const indicatorsContainer = document.querySelector('.carousel-indicators');
        const overlayTitle = document.getElementById('carousel-title');
        const overlayDesc = document.getElementById('carousel-desc');

        let currentSlide = 0;
        const totalSlides = slides.length;

        // Slide data with titles and descriptions
        const slideData = [
            { title: 'Gâteau de mariage', desc: 'Création élégante pour votre journée spéciale' },
            { title: 'Décoration événementielle', desc: 'Transformons vos espaces en univers magiques' },
            { title: 'Buffet Gourmet', desc: 'Une expérience culinaire raffinée' },
            { title: 'Dane\'s Savor Cremas', desc: 'L\'authentique boisson haïtienne artisanale' },
            { title: 'Gâteau d\'anniversaire enfant', desc: 'Magie et douceur pour les petits' },
            { title: 'Gâteau d\'anniversaire', desc: 'Célébrez vos moments avec élégance' },
            { title: 'Pâté Maison', desc: 'Savoureux pâté aux épices locales' },
            { title: 'Arrangements Floraux', desc: 'Fleurs fraîches pour chaque occasion' },
            { title: 'Cornets Sucrés', desc: 'Délices gourmands dans chaque cornet' }
        ];

        function showSlide(index) {
            // Loop back if out of bounds
            if (index >= totalSlides) currentSlide = 0;
            else if (index < 0) currentSlide = totalSlides - 1;
            else currentSlide = index;

            slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;

            // Update overlay text
            if (overlayTitle && slideData[currentSlide]) {
                overlayTitle.textContent = slideData[currentSlide].title;
                if (overlayDesc) {
                    overlayDesc.textContent = slideData[currentSlide].desc;
                }
            }

            // Update indicators
            if (indicatorsContainer) {
                const indicators = indicatorsContainer.querySelectorAll('.indicator');
                indicators.forEach((ind, i) => {
                    ind.classList.toggle('active', i === currentSlide);
                });
            }
        }

        // Create indicators
        if (indicatorsContainer) {
            for (let i = 0; i < totalSlides; i++) {
                const indicator = document.createElement('div');
                indicator.classList.add('indicator');
                if (i === 0) indicator.classList.add('active');
                indicator.addEventListener('click', () => {
                    showSlide(i);
                    resetAutoPlay();
                });
                indicatorsContainer.appendChild(indicator);
            }
        }

        // Auto play (every 5 seconds)
        let autoPlayInterval = setInterval(() => {
            showSlide(currentSlide + 1);
        }, 5000);

        function resetAutoPlay() {
            clearInterval(autoPlayInterval);
            autoPlayInterval = setInterval(() => {
                showSlide(currentSlide + 1);
            }, 5000);
        }

        // Event Listeners
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                showSlide(currentSlide + 1);
                resetAutoPlay();
            });
        }

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                showSlide(currentSlide - 1);
                resetAutoPlay();
            });
        }

        // Pause auto-play on hover
        const carouselWrapper = document.querySelector('.carousel-wrapper');
        if (carouselWrapper) {
            carouselWrapper.addEventListener('mouseenter', () => {
                clearInterval(autoPlayInterval);
            });
            carouselWrapper.addEventListener('mouseleave', () => {
                autoPlayInterval = setInterval(() => {
                    showSlide(currentSlide + 1);
                }, 5000);
            });
        }

        // Touch support for mobile
        let touchStartX = 0;
        let touchEndX = 0;

        slidesContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        slidesContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            handleSwipe();
        }, { passive: true });

        function handleSwipe() {
            const swipeThreshold = 50;
            const diff = touchStartX - touchEndX;

            if (Math.abs(diff) > swipeThreshold) {
                if (diff > 0) {
                    showSlide(currentSlide + 1); // Swipe left = next
                } else {
                    showSlide(currentSlide - 1); // Swipe right = prev
                }
                resetAutoPlay();
            }
        }
    }

    // --- Scroll Animations (Cool Effects) ---
    const faders = document.querySelectorAll('.fade-in');
    
    const appearOptions = {
        threshold: 0.2, // 20% of item visible
        rootMargin: "0px 0px -50px 0px"
    };

    if ('IntersectionObserver' in window) {
        const appearOnScroll = new IntersectionObserver(function(entries, appearOnScroll) {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    return;
                } else {
                    entry.target.classList.add('visible');
                    appearOnScroll.unobserve(entry.target);
                }
            });
        }, appearOptions);

        faders.forEach(fader => {
            appearOnScroll.observe(fader);
        });
    } else {
        // Fallback for older browsers
        faders.forEach(fader => {
            fader.classList.add('visible');
        });
    }
});
