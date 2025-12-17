/**
 * Preloader functionality for Blog Build theme
 */
(function() {
    // Hide preloader when page is fully loaded
    window.addEventListener('load', function() {
        const preloader = document.getElementById('preloader');
        if (preloader) {
            preloader.classList.add('hidden');
            
            // Remove preloader from DOM after transition completes
            setTimeout(function() {
                if (preloader.parentNode) {
                    preloader.parentNode.removeChild(preloader);
                }
            }, 500);
        }
    });
})();