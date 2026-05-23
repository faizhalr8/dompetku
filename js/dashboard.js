// ===== Dashboard JavaScript =====

document.addEventListener('DOMContentLoaded', () => {
    initSidebarToggle();
    initThemeToggle();
    updateUserProfile(); // Load user profile from localStorage
});

// ===== Update User Profile Display =====
function updateUserProfile() {
    const defaultProfile = {
        name: 'Andi Rahmawan',
        username: '@andirahmawan',
        email: 'andi.rahmawan@email.com',
        phone: '+62 812-3456-7890',
        dob: '1998-03-15'
    };

    const profile = JSON.parse(localStorage.getItem('duitku-profile')) || defaultProfile;
    
    // Update nama di topbar
    const userNameElements = document.querySelectorAll('.user-name');
    userNameElements.forEach(el => {
        const firstName = profile.name.split(' ')[0];
        el.textContent = firstName;
    });

    // Update avatar inisial
    const avatarElements = document.querySelectorAll('.avatar:not(.avatar-lg)');
    avatarElements.forEach(el => {
        const initials = profile.name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
        const avatarText = el.querySelector('span:not(.user-name)');
        if (avatarText) {
            avatarText.textContent = initials;
        } else if (!el.querySelector('img')) {
            el.textContent = initials;
        }
    });

    // Update avatar foto jika ada
    const avatarData = localStorage.getItem('duitku-avatar');
    if (avatarData) {
        avatarElements.forEach(el => {
            if (!el.querySelector('img')) {
                const img = document.createElement('img');
                img.src = avatarData;
                img.style.width = '100%';
                img.style.height = '100%';
                img.style.objectFit = 'cover';
                img.style.borderRadius = '50%';
                el.innerHTML = '';
                el.appendChild(img);
            }
        });
    }
}

// ===== Sidebar Toggle =====
function initSidebarToggle() {
    const toggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    if (!toggle || !sidebar) return;

    toggle.addEventListener('click', () => {
        sidebar.classList.toggle('active');
    });

    // Close sidebar on outside click (mobile)
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 1024) {
            if (!sidebar.contains(e.target) && !toggle.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

// ===== Modal Functions =====
function openModal(id) {
    const modal = document.getElementById(id);
    if (modal) modal.classList.add('active');
}

function closeModal() {
    document.querySelectorAll('.modal-overlay').forEach(m => {
        m.classList.remove('active');
    });
}

// Close modal on overlay click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal-overlay')) {
        e.target.classList.remove('active');
    }
});

// ===== Keyboard Navigation =====
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeModal();
    }
});
