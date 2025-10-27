window.addEventListener('DOMContentLoaded', event => {

    const sidebarWrapper = document.getElementById('sidebar-wrapper');
    const menuToggle = document.body.querySelector('.menu-toggle');
    const scrollToTop = document.body.querySelector('.scroll-to-top');

    menuToggle.addEventListener('click', event => {
        event.preventDefault();
        sidebarWrapper.classList.toggle('active');
        menuToggle.classList.toggle('active');
        _toggleMenuIcon();
    });

    const navLinks = document.querySelectorAll('#sidebar-wrapper a');
    navLinks.forEach(navLink => {
        navLink.addEventListener('click', () => {
            sidebarWrapper.classList.remove('active');
            menuToggle.classList.remove('active');
            _toggleMenuIcon();
        });
    });

    function _toggleMenuIcon() {
        const menuToggleIcon = document.body.querySelector('.menu-toggle > .fas');
        
        if (menuToggle.classList.contains('active')) {
            menuToggleIcon.classList.remove('fa-bars');
            menuToggleIcon.classList.add('fa-xmark');
        } else {
            menuToggleIcon.classList.remove('fa-xmark');
            menuToggleIcon.classList.add('fa-bars');
        }
    }

    document.addEventListener('scroll', () => {
        if (document.documentElement.scrollTop > 100) {
            fadeIn(scrollToTop);
        } else {
            fadeOut(scrollToTop);
        }
    });
});

function changeMainImage(imagePath, clickedElement) {
    const mainImage = document.getElementById('mainImage');
    const thumbnails = document.querySelectorAll('.thumbnail-item');

    if (mainImage) {
        mainImage.src = imagePath;
        
        thumbnails.forEach(thumb => {
            thumb.classList.remove('active');
            thumb.querySelector('img').style.border = '1px solid #ddd';
        });

        clickedElement.classList.add('active');
        clickedElement.querySelector('img').style.border = '3px solid #ff00ff';
    }
}

function fadeOut(el) {
    if (el.style.display === "none") return;
    el.style.opacity = 1;
    (function fade() {
        if ((el.style.opacity -= .1) < 0) {
            el.style.display = "none";
        } else {
            requestAnimationFrame(fade);
        }
    })();
}

function fadeIn(el, display) {
    if (el.style.display !== "none" && el.style.opacity > 0) return;
    el.style.opacity = 0;
    el.style.display = display || "block";
    (function fade() {
        var val = parseFloat(el.style.opacity);
        if (!((val += .1) > 1)) {
            el.style.opacity = val;
            requestAnimationFrame(fade);
        }
    })();
}