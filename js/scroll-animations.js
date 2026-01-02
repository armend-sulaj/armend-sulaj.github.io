// Scroll-triggered animations
document.addEventListener('DOMContentLoaded', function() {
    // Add fade-section class to all sections except home
    const sections = document.querySelectorAll('section:not(.home)');
    sections.forEach(section => {
        section.classList.add('fade-section');
    });
    
    // Intersection Observer for scroll animations
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1 // Trigger when 10% of section is visible
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, observerOptions);
    
    // Observe all fade-sections
    const fadeSections = document.querySelectorAll('.fade-section');
    fadeSections.forEach(section => {
        observer.observe(section);
    });
    
    // Optional: Trigger animations on load for any visible sections
    window.addEventListener('load', function() {
        fadeSections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.9) {
                section.classList.add('active');
            }
        });
    });
});