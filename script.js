document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.querySelector('.preloader');
    
    window.addEventListener('load', function() {
        preloader.classList.add('fade-out');
        setTimeout(() => {
            preloader.style.display = 'none';
            // Refresh AOS after preloader hides
            AOS.refresh();
        }, 500);
    });

    // Mobile Navigation
    const hamburger = document.getElementById('hamburger');
    const nav = document.getElementById('nav');
    const navLinks = document.querySelectorAll('.nav-link');
    
    hamburger.addEventListener('click', function() {
        this.classList.toggle('active');
        nav.classList.toggle('active');
    });
    
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            hamburger.classList.remove('active');
            nav.classList.remove('active');
            
            // Remove active class from all links
            navLinks.forEach(item => item.classList.remove('active'));
            
            // Add active class to clicked link
            this.classList.add('active');
        });
    });

    // Sticky Header
    const header = document.getElementById('header');
    const scrollTop = document.getElementById('scrollTop');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            header.classList.add('sticky');
            scrollTop.classList.add('active');
        } else {
            header.classList.remove('sticky');
            scrollTop.classList.remove('active');
        }
    });

    // Scroll To Top
    scrollTop.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Initialize AOS before sliders
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100,
        startEvent: 'load' // Initialize after all assets are loaded
    });

    // Testimonial Slider
    $('.testimonial-slider').slick({
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 5000,
        arrows: false,
        dots: true,
        responsive: [
            {
                breakpoint: 768,
                settings: {
                    dots: false
                }
            }
        ]
    });

    // Client Slider
    $('.client-slider').slick({
        infinite: true,
        slidesToShow: 5,
        slidesToScroll: 1,
        autoplay: true,
        autoplaySpeed: 3000,
        arrows: false,
        responsive: [
            {
                breakpoint: 992,
                settings: {
                    slidesToShow: 4
                }
            },
            {
                breakpoint: 768,
                settings: {
                    slidesToShow: 3
                }
            },
            {
                breakpoint: 576,
                settings: {
                    slidesToShow: 2
                }
            }
        ]
    });

    // Contact Form Submission
   document.querySelector("form").addEventListener("submit", function (e) {
       e.preventDefault(); // Stop default form submission
       const form = e.target;
       const formData = new FormData(form);
            
       fetch(form.action, {
         method: "POST",
         body: formData,
         headers: {
           'Accept': 'application/json'
         }
       }).then(response => {
         if (response.ok) {
           alert("✅ Message Sent Successfully!");
           form.reset(); // Clear the form
         } else {
           alert("❌ Something went wrong. Please try again.");
         }
       }).catch(error => {
         alert("❌ Failed to send message.");
       });
    });
    // Newsletter Form Submission
    const newsletterForm = document.querySelector('.newsletter-form');
    
    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const emailInput = this.querySelector('input[type="email"]');
            const submitBtn = this.querySelector('button[type="submit"]');
            
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i>';
            
            setTimeout(() => {
                submitBtn.innerHTML = '<i class="fas fa-check"></i>';
                emailInput.value = '';
                
                setTimeout(() => {
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = '<i class="fas fa-paper-plane"></i>';
                }, 2000);
            }, 1500);
        });
    }

    // Set active navigation link based on scroll position
    const sections = document.querySelectorAll('section');
    
    function updateActiveNav() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            
            if (pageYOffset >= (sectionTop - 100)) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    }
    
    window.addEventListener('scroll', updateActiveNav);
    updateActiveNav(); // Run once on load
    
    // Portfolio Filter and Show More functionality
    const showMoreBtn = document.getElementById('showMoreBtn');
    let showingAll = false;
    let currentFilter = 'all';

    function filterPortfolio(filter) {
        currentFilter = filter;
        const allItems = document.querySelectorAll('.portfolio-item');
        
        if (filter === 'all') {
            // For "All" filter, show ONLY FIRST ITEM of each category
            const categories = ['design', 'marketing', 'web'];
            categories.forEach(category => {
                const categoryItems = document.querySelectorAll(`.portfolio-item[data-category="${category}"]`);
                categoryItems.forEach((item, index) => {
                    if (index === 0) { // Only show first item
                        item.style.display = 'block';
                        item.classList.add('visible');
                        item.classList.remove('hidden');
                    } else {
                        item.style.display = 'none';
                        item.classList.add('hidden');
                        item.classList.remove('visible');
                    }
                });
            });
            
            showMoreBtn.textContent = 'View More Projects';
            showingAll = false;
            showMoreBtn.style.display = 'block';
        } else {
            // For category filters, show first 3 of that category
            allItems.forEach(item => {
                if (item.getAttribute('data-category') === filter) {
                    // Handle visibility in next step
                } else {
                    item.style.display = 'none';
                    item.classList.add('hidden');
                    item.classList.remove('visible');
                }
            });
            
            const filteredItems = document.querySelectorAll(`.portfolio-item[data-category="${filter}"]`);
            filteredItems.forEach((item, index) => {
                if (index < 3) { // Show first 3 items for category tabs
                    item.style.display = 'block';
                    item.classList.add('visible');
                    item.classList.remove('hidden');
                } else {
                    item.style.display = 'none';
                    item.classList.add('hidden');
                    item.classList.remove('visible');
                }
            });
            
            showMoreBtn.textContent = 'View More Projects';
            showingAll = false;
            showMoreBtn.style.display = filteredItems.length > 3 ? 'block' : 'none';
        }
        
        // Refresh AOS after filtering
        setTimeout(() => AOS.refresh(), 300);
    }

    function toggleShowMore() {
        if (currentFilter === 'all') {
            const allItems = document.querySelectorAll('.portfolio-item');
            
            if (showingAll) {
                // Show only first item of each category
                const categories = ['design', 'marketing', 'web'];
                categories.forEach(category => {
                    const categoryItems = document.querySelectorAll(`.portfolio-item[data-category="${category}"]`);
                    categoryItems.forEach((item, index) => {
                        if (index === 0) {
                            item.style.display = 'block';
                            item.classList.add('visible');
                            item.classList.remove('hidden');
                        } else {
                            item.style.display = 'none';
                            item.classList.add('hidden');
                            item.classList.remove('visible');
                        }
                    });
                });
                
                showMoreBtn.textContent = 'View More Projects';
                showingAll = false;
            } else {
                // Show all items
                allItems.forEach(item => {
                    item.style.display = 'block';
                    item.classList.add('visible');
                    item.classList.remove('hidden');
                });
                
                showMoreBtn.textContent = 'Show Less';
                showingAll = true;
            }
        } else {
            // Handle category-specific tabs
            const categoryItems = document.querySelectorAll(`.portfolio-item[data-category="${currentFilter}"]`);
            
            if (showingAll) {
                // Show first 3 of current category
                categoryItems.forEach((item, index) => {
                    if (index < 3) {
                        item.style.display = 'block';
                        item.classList.add('visible');
                        item.classList.remove('hidden');
                    } else {
                        item.style.display = 'none';
                        item.classList.add('hidden');
                        item.classList.remove('visible');
                    }
                });
                
                showMoreBtn.textContent = 'View More Projects';
                showingAll = false;
            } else {
                // Show all of current category
                categoryItems.forEach(item => {
                    item.style.display = 'block';
                    item.classList.add('visible');
                    item.classList.remove('hidden');
                });
                
                showMoreBtn.textContent = 'Show Less';
                showingAll = true;
            }
        }
        
        // Refresh AOS after showing more/less
        setTimeout(() => AOS.refresh(), 300);
    }

    showMoreBtn.addEventListener('click', function(e) {
        e.preventDefault();
        toggleShowMore();
    });

    // Filter buttons
    const filterBtns = document.querySelectorAll('.filter-btn');
    filterBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            filterBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            filterPortfolio(this.getAttribute('data-filter'));
        });
    });

    // Initialize portfolio - show one from each category
    filterPortfolio('all');
}); // <-- This closes the DOMContentLoaded event listener

// Service Modal Functionality
const serviceModal = document.getElementById('serviceModal');
const modalServiceImage = document.getElementById('modalServiceImage');
const modalServiceTitle = document.getElementById('modalServiceTitle');
const modalServiceDescription = document.getElementById('modalServiceDescription');
const modalServiceDetails = document.getElementById('modalServiceDetails');
const learnMoreBtns = document.querySelectorAll('.learn-more-btn');
const modalClose = document.querySelector('.modal-close');
const modalOverlay = document.querySelector('.modal-overlay');

// Service Data with free Unsplash image URLs
const servicesData = {
    'graphic-design': {
        title: 'Graphic Design',
        description: 'Professional designs that make your brand stand out and communicate your message effectively.',
        image: 'https://images.unsplash.com/photo-1613909207039-6b173b755cc1?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        details: `
            <h3>What We Offer:</h3>
            <ul>
                <li>Logo Design & Brand Identity</li>
                <li>Business Cards & Stationery</li>
                <li>Brochures & Flyers</li>
                <li>Social Media Graphics</li>
                <li>Packaging Design</li>
                <li>Infographics</li>
            </ul>
            <h3>Why Choose Us:</h3>
            <ul>
                <li>4+ years of design experience</li>
                <li>Custom designs tailored to your brand</li>
                <li>Quick turnaround times</li>
                
            </ul>
        `
    },
    'social-media-ads': {
        title: 'Social Media Ads',
        description: 'Eye-catching ads for Facebook, Instagram, and TikTok that drive engagement and conversions.',
        image: 'ser.jpeg',
        details: `
            <h3>What We Offer:</h3>
            <ul>
                <li>Facebook Ads Campaigns</li>
                <li>Instagram Story & Feed Ads</li>
                <li>TikTok Video Ads</li>
                <li>Targeted Audience Research</li>
                <li>Ad Copywriting</li>
                <li>Performance Tracking & Optimization</li>
            </ul>
            <h3>Why Choose Us:</h3>
            <ul>
                <li>Average 3-5x ROI on ad spend</li>
                <li>Creative that converts</li>
                <li>Data-driven strategies</li>
                
            </ul>
        `
    },
    'web-development': {
        title: 'Web Development',
        description: 'Custom websites that are fast, responsive, and optimized for conversions and user experience.',
        image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        details: `
            <h3>What We Offer:</h3>
            <ul>
                <li>Custom Website Design</li>
                <li>E-commerce Development</li>
                <li>WordPress Websites</li>
                <li>Mobile Responsive Design</li>
                <li>SEO Optimization</li>
                <li>Website Maintenance</li>
            </ul>
            <h3>Why Choose Us:</h3>
            <ul>
                <li>100% custom coded solutions</li>
                <li>Fast loading speeds (90+ Google PageSpeed)</li>
                <li>Mobile-first approach</li>
                <li>Ongoing support & maintenance</li>
            </ul>
        `
    },
    'marketing-strategy': {
        title: 'Marketing Strategy',
        description: 'Data-driven marketing plans tailored to your business goals and target audience.',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        details: `
            <h3>What We Offer:</h3>
            <ul>
                <li>Comprehensive Market Research</li>
                <li>Competitor Analysis</li>
                <li>Customer Persona Development</li>
                <li>Omnichannel Strategy</li>
                <li>Content Marketing Plan</li>
                <li>Performance Metrics & KPIs</li>
            </ul>
            <h3>Why Choose Us:</h3>
            <ul>
                <li>1+ years marketing experience</li>
                <li>Proven frameworks that work</li>
                <li>Customized for your industry</li>
                <li>Clear roadmap to success</li>
            </ul>
        `
    },
    'video-editing': {
        title: 'Video Editing',
        description: 'Professional video editing services for ads, social media content, and promotional videos.',
        image: 'https://images.unsplash.com/photo-1579389083078-4e7018379f7e?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80',
        details: `
            <h3>What We Offer:</h3>
            <ul>
                <li>Commercial Video Editing</li>
                <li>Social Media Video Clips</li>
                <li>YouTube Video Production</li>
                <li>Motion Graphics & Animation</li>
                <li>Color Correction & Grading</li>
                <li>Audio Enhancement</li>
            </ul>
            <h3>Why Choose Us:</h3>
            <ul>
                <li>High-level editing</li>
                <li>Fast turnaround (as quick as 24 hours)</li>
               
                <li>All file formats supported</li>
            </ul>
        `
    },
    'voiceover-services': {
        title: 'Voiceover Services',
        description: 'High-quality voiceovers for your videos, ads, and presentations in multiple languages.',
        image: 'ser1.jpeg',
        details: `
            <h3>What We Offer:</h3>
            <ul>
                <li>Commercial Voiceovers</li>
                <li>Explainer Video Narration</li>
                <li>eLearning Content</li>
                <li>Character Voices</li>
                <li>Multilingual Voiceovers</li>
                <li>Audio Book Narration</li>
            </ul>
            <h3>Why Choose Us:</h3>
            <ul>
                <li>Professional studio quality</li>
               
                <li>12+ languages supported</li>
                <li>Quick 24-48 hour delivery</li>
            </ul>
        `
    }
};

// Open Modal
learnMoreBtns.forEach(btn => {
    btn.addEventListener('click', function() {
        const serviceId = this.getAttribute('data-service');
        const serviceData = servicesData[serviceId];
        
        modalServiceImage.src = serviceData.image;
        modalServiceImage.alt = serviceData.title;
        modalServiceTitle.textContent = serviceData.title;
        modalServiceDescription.textContent = serviceData.description;
        modalServiceDetails.innerHTML = serviceData.details;
        
        serviceModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

// Close Modal
function closeModal() {
    serviceModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// Close modal when pressing Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && serviceModal.classList.contains('active')) {
        closeModal();
    }
});