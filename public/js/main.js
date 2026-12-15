// Anchor links scroll natively: css/kit.css sets scroll-behavior and scroll-padding-top for the sticky header.

// Mobile device detection for download button visibility
(function() {
    if (window.MorpheDevice && window.MorpheDevice.isMobile) {
        if (document.body) {
            document.body.classList.add('is-mobile-detected');
        } else {
            document.addEventListener('DOMContentLoaded', function() {
                document.body.classList.add('is-mobile-detected');
            });
        }
    }
})();
