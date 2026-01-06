// Daily Deals Navigation and Filtering
document.addEventListener('DOMContentLoaded', function() {
    const dealsGrid = document.querySelector('.deals-grid');
    const prevButton = document.querySelector('.nav-arrow.prev');
    const nextButton = document.querySelector('.nav-arrow.next');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // Scroll Navigation
    let scrollAmount = 0;
    const cardWidth = 260; // card width + gap

    nextButton.addEventListener('click', () => {
        scrollAmount += cardWidth * 3;
        if (scrollAmount > dealsGrid.scrollWidth - dealsGrid.clientWidth) {
            scrollAmount = dealsGrid.scrollWidth - dealsGrid.clientWidth;
        }
        dealsGrid.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
        updateArrowVisibility();
    });

    prevButton.addEventListener('click', () => {
        scrollAmount -= cardWidth * 3;
        if (scrollAmount < 0) {
            scrollAmount = 0;
        }
        dealsGrid.scrollTo({
            left: scrollAmount,
            behavior: 'smooth'
        });
        updateArrowVisibility();
    });

    function updateArrowVisibility() {
        prevButton.style.opacity = scrollAmount <= 0 ? '0.5' : '1';
        prevButton.style.cursor = scrollAmount <= 0 ? 'not-allowed' : 'pointer';
        
        const maxScroll = dealsGrid.scrollWidth - dealsGrid.clientWidth;
        nextButton.style.opacity = scrollAmount >= maxScroll ? '0.5' : '1';
        nextButton.style.cursor = scrollAmount >= maxScroll ? 'not-allowed' : 'pointer';
    }

    // Filter Functionality
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active class from all buttons
            filterButtons.forEach(btn => btn.classList.remove('active'));
            // Add active class to clicked button
            button.classList.add('active');
            
            const filterValue = button.textContent.toLowerCase();
            const cards = document.querySelectorAll('.deal-card');
            
            if (filterValue === 'all') {
                cards.forEach(card => card.style.display = 'block');
            } else {
                cards.forEach(card => {
                    const productName = card.querySelector('.product-name').textContent.toLowerCase();
                    if (productName.includes(filterValue)) {
                        card.style.display = 'block';
                    } else {
                        card.style.display = 'none';
                    }
                });
            }

            // Reset scroll position after filtering
            scrollAmount = 0;
            dealsGrid.onclick({
                left: 0,
                behavior: 'smooth'
            });
            updateArrowVisibility();
        });
    });

    // Initialize arrow visibility
    updateArrowVisibility();

    // Update arrow visibility on scroll
    dealsGrid.addEventListener('scroll', () => {
        scrollAmount = dealsGrid.scrollLeft;
        updateArrowVisibility();
    });
}); 