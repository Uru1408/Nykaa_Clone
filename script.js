const carousel = {
    track: document.querySelector('.carousel-track'),
    items: Array.from(document.querySelectorAll('.carousel-item')),
    prevBtn: document.querySelector('.carousel-btn.prev'),
    nextBtn: document.querySelector('.carousel-btn.next'),
    itemWidth: 170, // Adjust if your actual item width + margin differs
    position: 0,
    visibleItems: 0,

    init() {
        if (!this.track || this.items.length === 0) return;

        this.updateVisibleItems();
        this.moveToPosition(0);

        window.addEventListener('resize', () => {
            this.updateVisibleItems();
            this.moveToPosition(this.position);
        });

        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());

        // Optional: touch support
        let startX, isDragging = false;

        this.track.addEventListener('touchstart', (e) => {
            startX = e.touches[0].pageX;
            isDragging = true;
        }, { passive: true });

        this.track.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            const currentX = e.touches[0].pageX;
            const diff = startX - currentX;

            if (Math.abs(diff) > 50) {
                if (diff > 0) this.next();
                else this.prev();
                isDragging = false;
            }
        }, { passive: true });

        this.track.addEventListener('touchend', () => {
            isDragging = false;
        });
    },

    updateVisibleItems() {
        const containerWidth = this.track.parentElement.offsetWidth;
        this.visibleItems = Math.floor(containerWidth / this.itemWidth);
    },

    updateButtonsVisibility() {
        const maxPosition = Math.max(0, this.items.length - this.visibleItems);
        this.prevBtn.style.display = this.position <= 0 ? 'none' : 'flex';
        this.nextBtn.style.display = this.position >= maxPosition ? 'none' : 'flex';
    },

    moveToPosition(position) {
        const maxPosition = this.items.length - this.visibleItems;
        this.position = Math.max(0, Math.min(position, maxPosition));
        const offset = this.position * this.itemWidth;
        this.track.style.transform = `translateX(-${offset}px)`;
        this.updateButtonsVisibility();
    },

    prev() {
        this.moveToPosition(this.position - 1);
    },

    next() {
        this.moveToPosition(this.position + 1);
    }
};

// Initialize after DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    carousel.init();
});

const carousel1 = {
    track: document.querySelector('.carousel-track1'),
    items: Array.from(document.querySelectorAll('.carousel-item1')),
    prevBtn: document.querySelector('.carousel-btn.prev1'),
    nextBtn: document.querySelector('.carousel-btn.next1'),
    itemWidth: 170, // Width + gap
    position: 0,
    visibleItems: 0,

    init() {
        this.updateVisibleItems();
        this.updateButtonsVisibility();

        window.addEventListener('resize', () => {
            this.updateVisibleItems();
            this.updateButtonsVisibility();
            this.moveToPosition(this.position);
        });

        this.prevBtn.addEventListener('click', () => this.prev());
        this.nextBtn.addEventListener('click', () => this.next());
    },

    updateVisibleItems() {
        const containerWidth = this.track.offsetWidth;
        this.visibleItems = Math.floor(containerWidth / this.itemWidth);
    },

    updateButtonsVisibility() {
        this.prevBtn.style.display = this.position === 0 ? 'none' : 'block';
        this.nextBtn.style.display = 
            this.position >= this.items.length - this.visibleItems ? 'none' : 'block';
    },

    moveToPosition(position) {
        this.position = Math.max(0, Math.min(position, this.items.length - this.visibleItems));
        const offset = -(this.position * this.itemWidth);
        this.track.style.transform = `translateX(${offset}px)`;
        this.updateButtonsVisibility();
    },

    prev() {
        this.moveToPosition(this.position - 1);
    },

    next() {
        this.moveToPosition(this.position + 1);
    }
}
