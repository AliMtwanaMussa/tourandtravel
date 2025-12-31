window.addEventListener("scroll", function () {
    const navbar = document.querySelector(".navbar-scroll");
    if (window.scrollY > 80) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }
});


// Tours Section Smooth Scroll
document.addEventListener('DOMContentLoaded', function() {
    const toursScroll = document.getElementById('toursScroll');
    const scrollLeft = document.getElementById('scrollLeft');
    const scrollRight = document.getElementById('scrollRight');
    const indicators = document.querySelectorAll('.indicator');
    
    if (toursScroll) {
        const cardWidth = 320; // Card width + gap
        const totalCards = 5;
        
        // Scroll Left
        scrollLeft.addEventListener('click', () => {
            toursScroll.scrollBy({
                left: -cardWidth,
                behavior: 'smooth'
            });
        });
        
        // Scroll Right
        scrollRight.addEventListener('click', () => {
            toursScroll.scrollBy({
                left: cardWidth,
                behavior: 'smooth'
            });
        });
        
        // Update indicators on scroll
        toursScroll.addEventListener('scroll', () => {
            const scrollPosition = toursScroll.scrollLeft;
            const activeIndex = Math.round(scrollPosition / cardWidth);
            
            indicators.forEach((indicator, index) => {
                if (index === activeIndex) {
                    indicator.classList.add('active');
                } else {
                    indicator.classList.remove('active');
                }
            });
        });
        
        // Click on indicators
        indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => {
                toursScroll.scrollTo({
                    left: index * cardWidth,
                    behavior: 'smooth'
                });
            });
        });
        
        // Auto scroll for better UX
        let autoScrollInterval;
        
        function startAutoScroll() {
            autoScrollInterval = setInterval(() => {
                if (toursScroll.scrollLeft + toursScroll.clientWidth >= toursScroll.scrollWidth - 10) {
                    toursScroll.scrollTo({
                        left: 0,
                        behavior: 'smooth'
                    });
                } else {
                    toursScroll.scrollBy({
                        left: cardWidth,
                        behavior: 'smooth'
                    });
                }
            }, 5000); // Scroll every 5 seconds
        }
        
        function stopAutoScroll() {
            clearInterval(autoScrollInterval);
        }
        
        // Start auto-scroll
        startAutoScroll();
        
        // Pause on hover
        toursScroll.addEventListener('mouseenter', stopAutoScroll);
        toursScroll.addEventListener('mouseleave', startAutoScroll);
        
        // Pause on touch
        toursScroll.addEventListener('touchstart', stopAutoScroll);
        toursScroll.addEventListener('touchend', startAutoScroll);
        
        // Keyboard navigation
        document.addEventListener('keydown', (e) => {
            if (document.activeElement.closest('.tours-section')) {
                if (e.key === 'ArrowLeft') {
                    toursScroll.scrollBy({
                        left: -cardWidth,
                        behavior: 'smooth'
                    });
                    e.preventDefault();
                } else if (e.key === 'ArrowRight') {
                    toursScroll.scrollBy({
                        left: cardWidth,
                        behavior: 'smooth'
                    });
                    e.preventDefault();
                }
            }
        });
    }
});