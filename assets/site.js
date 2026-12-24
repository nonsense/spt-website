(function () {
    // Hamburger menu toggle
    var btn = document.getElementById('menuBtn');
    var dropdown = document.getElementById('headerDropdown');
    if (btn && dropdown) {
        btn.addEventListener('click', function (e) {
            e.stopPropagation();
            this.classList.toggle('open');
            dropdown.classList.toggle('open');
        });
        dropdown.querySelectorAll('.site-nav a').forEach(function (link) {
            link.addEventListener('click', function () {
                btn.classList.remove('open');
                dropdown.classList.remove('open');
            });
        });
        document.addEventListener('click', function (e) {
            if (!btn.contains(e.target) && !dropdown.contains(e.target)) {
                btn.classList.remove('open');
                dropdown.classList.remove('open');
            }
        });
    }

    // Draggable + arrow-navigable screenshot carousels
    document.querySelectorAll('.screenshots-carousel').forEach(function (carousel) {
        var strip = carousel.querySelector('.screenshots-scroll');
        var prev = carousel.querySelector('[data-scroll-screenshots="prev"]');
        var next = carousel.querySelector('[data-scroll-screenshots="next"]');
        if (!strip) return;

        var isDown = false;
        var startX = 0;
        var scrollLeft = 0;

        function updateArrows() {
            var maxScroll = strip.scrollWidth - strip.clientWidth;
            if (prev) prev.disabled = strip.scrollLeft <= 2;
            if (next) next.disabled = strip.scrollLeft >= maxScroll - 2;
        }

        function scrollScreenshots(direction) {
            var firstSlide = strip.querySelector('.shot-slide');
            var gap = parseFloat(getComputedStyle(strip).gap) || 0;
            var perClick = window.matchMedia('(max-width: 680px)').matches ? 1 : 2;
            var step = firstSlide ? (firstSlide.offsetWidth + gap) * perClick : strip.clientWidth * 0.5;
            strip.scrollBy({ left: direction * step, behavior: 'smooth' });
        }

        if (prev) prev.addEventListener('click', function () { scrollScreenshots(-1); });
        if (next) next.addEventListener('click', function () { scrollScreenshots(1); });

        strip.addEventListener('scroll', updateArrows, { passive: true });
        window.addEventListener('resize', updateArrows);
        updateArrows();

        strip.addEventListener('dragstart', function (e) { e.preventDefault(); });

        strip.addEventListener('pointerdown', function (e) {
            if (e.pointerType !== 'mouse') return;
            if (e.target && e.target.closest('a, button')) return;
            e.preventDefault();
            isDown = true;
            startX = e.clientX;
            scrollLeft = strip.scrollLeft;
            strip.setPointerCapture(e.pointerId);
        });

        strip.addEventListener('pointermove', function (e) {
            if (!isDown) return;
            e.preventDefault();
            strip.scrollLeft = scrollLeft - (e.clientX - startX);
        });

        function stopDrag(e) {
            isDown = false;
            updateArrows();
            if (strip.hasPointerCapture && strip.hasPointerCapture(e.pointerId)) {
                strip.releasePointerCapture(e.pointerId);
            }
        }

        strip.addEventListener('pointerup', stopDrag);
        strip.addEventListener('pointercancel', stopDrag);
        strip.addEventListener('pointerleave', function (e) {
            if (isDown) stopDrag(e);
        });
    });
})();
