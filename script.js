document.addEventListener('DOMContentLoaded', () => {
    const modal = document.getElementById('authModal');
    const openModalBtns = document.querySelectorAll('.js-open-modal');
    const closeModalBtn = document.getElementById('modalClose');
    const authForm = document.getElementById('authForm');

    openModalBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        });
    });

    const closeModal = () => {
        modal.classList.remove('active');
        document.body.style.overflow = '';
    };

    closeModalBtn.addEventListener('click', closeModal);
    
    modal.addEventListener('click', (e) => {
        if (e.target === modal) closeModal();
    });

    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        alert(`Успешный вход для: ${email}`);
        closeModal();
        authForm.reset();
    });


    const searchContainer = document.querySelector('.search-container');
    const searchToggle = document.getElementById('searchToggle');
    const searchInput = document.getElementById('searchInput');

    searchToggle.addEventListener('click', (e) => {
        e.stopPropagation();
        searchContainer.classList.toggle('active');
        if (searchContainer.classList.contains('active')) {
            searchInput.focus();
        }
    });

    document.addEventListener('click', (e) => {
        if (!searchContainer.contains(e.target)) {
            searchContainer.classList.remove('active');
        }
    });

    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter' && searchInput.value.trim() !== '') {
            alert(`Поиск по запросу: "${searchInput.value}"`);
            searchInput.value = '';
            searchContainer.classList.remove('active');
        }
    });


    const buyBtn = document.getElementById('buyBtn');
    if (buyBtn) {
        buyBtn.addEventListener('click', () => {
            buyBtn.style.backgroundColor = '#1bc4b0';
            buyBtn.innerText = 'Added to Cart!';
            
            setTimeout(() => {
                buyBtn.style.backgroundColor = '';
                buyBtn.innerText = 'Purchase Now for $248';
            }, 2000);
        });
    }


    const sections = document.querySelectorAll('section, footer');
    const navLinks = document.querySelectorAll('.hero-nav a:not(.search-icon)');

    window.addEventListener('scroll', () => {
        let currentSectionId = 'hero';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.scrollY >= sectionTop - 150) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });
});