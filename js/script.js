// Accordion Section
document.addEventListener('DOMContentLoaded', () => {

    const accordions = document.querySelectorAll('.accordion-item');

    accordions.forEach(item => {
        const title = item.querySelector('.accordion-title');

        title.addEventListener('click', () => {
            accordions.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });

            item.classList.toggle('active');
        });
    });

    // FAQ Section
    const faqRadios = document.querySelectorAll('input[name="faq"]');
    const faqAccordions = document.querySelectorAll('.accordion');

    faqRadios.forEach(radio => {
        radio.addEventListener('change', () => {
            const category = radio.id;

            faqAccordions.forEach(acc => {
                acc.classList.remove('active');
            });

            const selectedAccordion = document.querySelector(`.accordion[data-category="${category}"]`);
            if (selectedAccordion) {
                selectedAccordion.classList.add('active');
            }
        });
    });

});

// Language Switcher
document.addEventListener('DOMContentLoaded', () => {

    const currentBtn = document.getElementById('currentLang');
    const switchLink = document.getElementById('switchLang');

    if (currentBtn && switchLink) {
        switchLink.addEventListener('click', (e) => {
            e.preventDefault();

            const currentText = currentBtn.innerText;

            if (currentText.includes('TH')) {
                currentBtn.innerHTML = 'EN - USD <i class="ph-fill ph-caret-down"></i>';
                switchLink.innerText = 'TH - THB';
            } else {
                currentBtn.innerHTML = 'TH - THB <i class="ph-fill ph-caret-down"></i>';
                switchLink.innerText = 'EN - USD';
            }
        });
    }
});

// Custom Dropdown
document.addEventListener('DOMContentLoaded', () => {

    const dropdownWrapper = document.querySelector('.custom-select-wrapper');
    const subjectInput = document.getElementById('subjectInput');
    const options = document.querySelectorAll('.option');

    if (dropdownWrapper) {
        dropdownWrapper.addEventListener('click', (e) => {
            e.stopPropagation();
            dropdownWrapper.classList.toggle('active');
        });

        options.forEach(option => {
            option.addEventListener('click', (e) => {
                e.stopPropagation();
                subjectInput.value = option.innerText;
                dropdownWrapper.classList.remove('active');
            });
        });

        document.addEventListener('click', (e) => {
            if (!dropdownWrapper.contains(e.target)) {
                dropdownWrapper.classList.remove('active');
            }
        });
    }

});

document.addEventListener('DOMContentLoaded', function () {

    document.addEventListener('keydown', function (event) {

        if (event.code === 'Space') {

            event.preventDefault();
            const title = document.querySelector('.title-overlay');

            if (title) {
                title.classList.toggle('shrink');
            }
        }
    });

});

document.addEventListener('DOMContentLoaded', function () {

    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    const menuIcon = menuBtn.querySelector('i');

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', function () {
            navMenu.classList.toggle('active');

            if (navMenu.classList.contains('active')) {
                menuIcon.classList.remove('ph-list');
                menuIcon.classList.add('ph-x');
            } else {
                menuIcon.classList.remove('ph-x');
                menuIcon.classList.add('ph-list');
            }
        });
    }

    document.addEventListener('keydown', function (event) {
    });

});

const editorialToggle = document.querySelector(".editorial-toggle");
const editorialItem = document.querySelector(".nav-item-has-dropdown");

editorialToggle.addEventListener("click", (e) => {
    if (window.innerWidth <= 768) {
        e.preventDefault();
        editorialItem.classList.toggle("active");
    }
});

