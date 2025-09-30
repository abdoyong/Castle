// Global variables
let currentLanguage = 'ar';
let charts = {};

// Product data
// Product data
const products = [
    {
        name_ar: "المثلثي الكلاسيكي",
        name_en: "Classic Triangle",
        size: "8x8 cm",
        price: "15 SAR",
        target_ar: "السيارات والاستخدام اليومي",
        target_en: "Cars & Daily use",
        image_file: "3.jpg" // تم التعديل ليطابق index.html
    },
    {
        name_ar: "المستطيل الأنيق",
        name_en: "Elegant Rectangle",
        size: "10x6 cm",
        price: "15 SAR",
        target_ar: "المكاتب والسيارات",
        target_en: "Offices & Cars",
        image_file: "2.jpg" // تم التعديل ليطابق index.html
    },
    {
        name_ar: "الدائري العصري",
        name_en: "Modern Circle",
        size: "8 cm diameter",
        price: "17 SAR",
        target_ar: "المنازل والديكور",
        target_en: "Homes & Decoration",
        image_file: "4.jpg" // تم التعديل ليطابق index.html
    },
    {
        name_ar: "المعيني المميز",
        name_en: "Unique Diamond",
        size: "8x8 cm",
        price: "18 SAR",
        target_ar: "الشباب والتصاميم المميزة",
        target_en: "Youth & Unique designs",
        image_file: "5.jpg" // تم التعديل ليطابق index.html
    },
    {
        name_ar: "السداسي العصري",
        name_en: "Contemporary Hexagon",
        size: "7 cm diameter",
        price: "18 SAR",
        target_ar: "المساحات العصرية",
        target_en: "Modern spaces",
        image_file: "6.jpg" // تم التعديل ليطابق index.html
    },
    {
        name_ar: "الشماغ المصغر التقليدي",
        name_en: "Mini Traditional Shemagh",
        size: "8x8 cm",
        price: "20 SAR",
        target_ar: "التراث والهدايا التذكارية",
        target_en: "Heritage & Souvenirs",
        image_file: "1.jpg" // تم التعديل ليطابق index.html
    },
    {
        name_ar: "القلبي للهدايا",
        name_en: "Gift Heart Shape",
        size: "8x7 cm",
        price: "20 SAR",
        target_ar: "المناسبات الخاصة",
        target_en: "Special occasions",
        image_file: "7.jpg" // تم التعديل ليطابق index.html
    },
    {
        name_ar: "مجموعات الهدايا الفاخرة",
        name_en: "Luxury Gift Sets",
        size: "Multiple pieces",
        price: "50 SAR",
        target_ar: "الشركات والهدايا الراقية",
        target_en: "Corporate & Premium gifts",
        image_file: "8.jpg" // تم التعديل ليطابق index.html
    }
];

// Initialize application
document.addEventListener('DOMContentLoaded', function () {
    initializeApp();
});

function initializeApp() {
    setupLanguageToggle();
    setupMobileNavigation();
    setupSmoothScrolling();
    generateProductsGrid();
    initializeCharts();
    setupIntersectionObserver();
}

// Language switching functionality
function toggleLanguage() {
    currentLanguage = currentLanguage === 'ar' ? 'en' : 'ar';

    // Update HTML attributes
    document.documentElement.lang = currentLanguage;
    document.documentElement.dir = currentLanguage === 'ar' ? 'rtl' : 'ltr';

    // Get all Arabic and English elements
    const arElements = document.querySelectorAll('.title-ar, .subtitle-ar, .desc-ar, .btn-ar, .label-ar, .tagline-ar, .text-ar, .target-ar');
    const enElements = document.querySelectorAll('.title-en, .subtitle-en, .desc-en, .btn-en, .label-en, .tagline-en, .text-en, .target-en');

    if (currentLanguage === 'ar') {
        // Show Arabic, hide English
        arElements.forEach(el => el.classList.remove('hidden'));
        enElements.forEach(el => el.classList.add('hidden'));
        document.querySelector('.lang-toggle').textContent = 'EN';
    } else {
        // Show English, hide Arabic
        arElements.forEach(el => el.classList.add('hidden'));
        enElements.forEach(el => el.classList.remove('hidden'));
        document.querySelector('.lang-toggle').textContent = 'AR';
    }

    // Update charts with new language
    updateChartsLanguage();

    // Regenerate products grid with new language
    generateProductsGrid();
}

function setupLanguageToggle() {
    const langToggle = document.querySelector('.lang-toggle');
    if (langToggle) {
        langToggle.addEventListener('click', toggleLanguage);
    }
}

// Mobile navigation
function toggleMobileNav() {
    const navLinks = document.querySelector('.nav-links');
    navLinks.classList.toggle('active');
}

function setupMobileNavigation() {
    const navToggle = document.querySelector('.nav-toggle');
    if (navToggle) {
        navToggle.addEventListener('click', toggleMobileNav);
    }

    // Close mobile nav when clicking on links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            const navLinksContainer = document.querySelector('.nav-links');
            navLinksContainer.classList.remove('active');
        });
    });
}

// Smooth scrolling
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        const headerOffset = 80;
        const elementPosition = section.offsetTop;
        const offsetPosition = elementPosition - headerOffset;

        window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth'
        });
    }
}

function setupSmoothScrolling() {
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            scrollToSection(targetId);
        });
    });
}

// Products grid generation
function generateProductsGrid() {
    const productsGrid = document.getElementById('productsGrid');
    if (!productsGrid) return;

    productsGrid.innerHTML = '';

    products.forEach((product, index) => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        const nameAr = `<span class="title-ar ${currentLanguage === 'en' ? 'hidden' : ''}">${product.name_ar}</span>`;
        const nameEn = `<span class="title-en ${currentLanguage === 'ar' ? 'hidden' : ''}">${product.name_en}</span>`;

        const labelArSize = `<span class="label-ar ${currentLanguage === 'en' ? 'hidden' : ''}">الحجم:</span>`;
        const labelEnSize = `<span class="label-en ${currentLanguage === 'ar' ? 'hidden' : ''}">Size:</span>`;

        const targetAr = `<span class="target-ar ${currentLanguage === 'en' ? 'hidden' : ''}">${product.target_ar}</span>`;
        const targetEn = `<span class="target-en ${currentLanguage === 'ar' ? 'hidden' : ''}">${product.target_en}</span>`;

        productCard.innerHTML = `
            ${product.image_file ? `<img src="${product.image_file}" alt="${product.name_en}" class="product-image">` : ''} 
            <h4 class="product-name">
                ${nameAr}
                ${nameEn}
            </h4>
            <div class="product-details">
                <div class="product-detail">
                    <strong>
                        ${labelArSize}
                        ${labelEnSize}
                    </strong> ${product.size}
                </div>
                <div class="product-detail">
                    <div class="product-price">${product.price}</div>
                </div>
            </div>
            <div class="product-target">
                ${targetAr}
                ${targetEn}
            </div>
        `;

        productsGrid.appendChild(productCard);
    });
}

// Chart initialization and management
function initializeCharts() {
    initializeWasteChart();
    initializeMarketChart();
    initializePricingChart();
}

function initializeWasteChart() {
    const ctx = document.getElementById('wasteChart');
    if (!ctx) return;

    const wasteData = {
        labels: currentLanguage === 'ar'
            ? ['نفايات الخيوط', 'انبعاثات CO2', 'تكلفة التخلص']
            : ['Thread Waste', 'CO2 Emissions', 'Disposal Cost'],
        datasets: [{
            label: currentLanguage === 'ar' ? 'التأثير البيئي' : 'Environmental Impact',
            data: [5, 15, 25000],
            backgroundColor: ['#DB4545', '#D2BA4C', '#944454'],
            borderColor: ['#DB4545', '#D2BA4C', '#944454'],
            borderWidth: 2
        }]
    };

    charts.wasteChart = new Chart(ctx, {
        type: 'doughnut',
        data: wasteData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

function initializeMarketChart() {
    const ctx = document.getElementById('marketChart');
    if (!ctx) return;

    const marketData = {
        labels: currentLanguage === 'ar'
            ? ['رجال 25-50 سنة', 'العائلات', 'الشركات', 'الهدايا']
            : ['Men 25-50', 'Families', 'Corporate', 'Gifts'],
        datasets: [{
            label: currentLanguage === 'ar' ? 'الشرائح المستهدفة' : 'Target Segments',
            data: [35, 30, 20, 15],
            backgroundColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'],
            borderColor: ['#1FB8CD', '#FFC185', '#B4413C', '#5D878F'],
            borderWidth: 2
        }]
    };

    charts.marketChart = new Chart(ctx, {
        type: 'pie',
        data: marketData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'right',
                    labels: {
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function (context) {
                            return context.label + ': ' + context.parsed + '%';
                        }
                    }
                }
            }
        }
    });
}

function initializePricingChart() {
    const ctx = document.getElementById('pricingChart');
    if (!ctx) return;

    const pricingData = {
        labels: currentLanguage === 'ar'
            ? ['المثلثي', 'المستطيل', 'الدائري', 'المعيني', 'السداسي', 'الشماغ المصغر', 'القلبي', 'مجموعات فاخرة']
            : ['Triangle', 'Rectangle', 'Circle', 'Diamond', 'Hexagon', 'Mini Shemagh', 'Heart', 'Luxury Sets'],
        datasets: [{
            label: currentLanguage === 'ar' ? 'السعر (ريال)' : 'Price (SAR)',
            // تم تحديث القيم هنا:
            data: [15, 15, 17, 18, 18, 20, 20, 50],
            backgroundColor: '#1FB8CD',
            borderColor: '#1FB8CD',
            borderWidth: 1
        }]
    };

    charts.pricingChart = new Chart(ctx, {
        type: 'bar',
        data: pricingData,
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    beginAtZero: true,
                    title: {
                        display: true,
                        text: currentLanguage === 'ar' ? 'السعر (ريال سعودي)' : 'Price (Saudi Riyal)'
                    }
                },
                x: {
                    title: {
                        display: true,
                        text: currentLanguage === 'ar' ? 'المنتجات' : 'Products'
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        padding: 20,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

function updateChartsLanguage() {
    // Destroy existing charts and recreate with new language
    Object.values(charts).forEach(chart => {
        if (chart && typeof chart.destroy === 'function') {
            chart.destroy();
        }
    });

    // Clear charts object
    charts = {};

    // Reinitialize charts with new language
    setTimeout(() => {
        initializeCharts();
    }, 100);
}

// Intersection Observer for animations
function setupIntersectionObserver() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);

    // Observe sections for animation
    const sections = document.querySelectorAll('.section');
    sections.forEach(section => {
        observer.observe(section);
    });

    // Observe cards and interactive elements
    const cards = document.querySelectorAll('.product-card, .benefit-item, .marketing-channel');
    cards.forEach(card => {
        observer.observe(card);
    });
}

// Utility functions
function formatNumber(num) {
    return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

function animateCounter(element, target, duration = 2000) {
    let start = 0;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
        start += increment;
        element.textContent = Math.floor(start);

        if (start >= target) {
            element.textContent = target;
            clearInterval(timer);
        }
    }, 16);
}

// Handle hero button clicks
document.addEventListener('DOMContentLoaded', function () {
    const heroButtons = document.querySelectorAll('.hero-buttons .btn');
    heroButtons.forEach(button => {
        button.addEventListener('click', function () {
            const targetSection = this.getAttribute('onclick')?.match(/scrollToSection\('(.+)'\)/)?.[1];
            if (targetSection) {
                scrollToSection(targetSection);
            }
        });
    });

    // Handle CTA buttons
    const ctaButtons = document.querySelectorAll('.contact-buttons .btn');
    ctaButtons.forEach(button => {
        button.addEventListener('click', function () {
            // Simulate contact form or redirect
            const isArabic = currentLanguage === 'ar';
            const message = isArabic
                ? 'شكراً لاهتمامك! سيتم التواصل معك قريباً.'
                : 'Thank you for your interest! We will contact you soon.';

            alert(message);
        });
    });
});

// Handle window resize for responsive charts
window.addEventListener('resize', function () {
    Object.values(charts).forEach(chart => {
        if (chart && typeof chart.resize === 'function') {
            chart.resize();
        }
    });
});

// Scroll to top functionality
let scrollToTopButton = null;

function createScrollToTopButton() {
    scrollToTopButton = document.createElement('button');
    scrollToTopButton.innerHTML = '↑';
    scrollToTopButton.className = 'scroll-to-top';
    scrollToTopButton.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        width: 50px;
        height: 50px;
        border-radius: 50%;
        background: var(--color-primary);
        color: var(--color-btn-primary-text);
        border: none;
        font-size: 20px;
        cursor: pointer;
        opacity: 0;
        visibility: hidden;
        transition: all 0.3s ease;
        z-index: 1000;
    `;

    scrollToTopButton.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    document.body.appendChild(scrollToTopButton);
}

// Show/hide scroll to top button
window.addEventListener('scroll', function () {
    if (!scrollToTopButton) {
        createScrollToTopButton();
    }

    if (window.pageYOffset > 300) {
        scrollToTopButton.style.opacity = '1';
        scrollToTopButton.style.visibility = 'visible';
    } else {
        scrollToTopButton.style.opacity = '0';
        scrollToTopButton.style.visibility = 'hidden';
    }
});

// Performance optimization: Throttle scroll events
function throttle(func, limit) {
    let inThrottle;
    return function () {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    }
}

// Apply throttling to scroll events
const throttledScrollHandler = throttle(function () {
    // Handle any scroll-based animations or updates here
}, 16);

window.addEventListener('scroll', throttledScrollHandler);

// Accessibility improvements
document.addEventListener('keydown', function (e) {
    // Handle keyboard navigation
    if (e.key === 'Tab') {
        document.body.classList.add('keyboard-navigation');
    }

    // Handle escape key for mobile nav
    if (e.key === 'Escape') {
        const navLinks = document.querySelector('.nav-links');
        if (navLinks.classList.contains('active')) {
            navLinks.classList.remove('active');
        }
    }
});

document.addEventListener('mousedown', function () {
    document.body.classList.remove('keyboard-navigation');
});

// Error handling for charts
window.addEventListener('error', function (e) {
    console.error('Application error:', e.error);

    // Fallback for chart initialization failures
    if (e.error && e.error.message && e.error.message.includes('Chart')) {
        console.warn('Chart initialization failed, attempting retry...');
        setTimeout(() => {
            try {
                initializeCharts();
            } catch (retryError) {
                console.error('Chart retry failed:', retryError);
            }
        }, 1000);
    }
});

// Export functions for global access
window.toggleLanguage = toggleLanguage;
window.toggleMobileNav = toggleMobileNav;
window.scrollToSection = scrollToSection;