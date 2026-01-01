document.addEventListener('DOMContentLoaded', function() {
    const menuBtn = document.getElementById('menuBtn');
    const sidebar = document.querySelector('.sidebar');
    const body = document.body;
    
    let isMobile = window.innerWidth <= 992;
    
    if (menuBtn) {
        menuBtn.addEventListener('click', function(e) {
            e.stopPropagation();
            sidebar.classList.toggle('active');
            body.classList.toggle('sidebar-open');
            
            if (sidebar.classList.contains('active')) {
                menuBtn.innerHTML = '<i class="fas fa-times"></i>';
            } else {
                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    }
    
    const themeToggle = document.querySelector('.theme-toggle');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)');
    
    const savedTheme = localStorage.getItem('theme') || 
                       (prefersDark.matches ? 'dark' : 'light');
    
    if (savedTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
        if (themeToggle) {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }
    
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            
            if (currentTheme === 'dark') {
                document.documentElement.setAttribute('data-theme', 'light');
                this.innerHTML = '<i class="fas fa-moon"></i>';
                localStorage.setItem('theme', 'light');
            } else {
                document.documentElement.setAttribute('data-theme', 'dark');
                this.innerHTML = '<i class="fas fa-sun"></i>';
                localStorage.setItem('theme', 'dark');
            }
        });
    }
    
    createCharts();
    
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-4px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            navItems.forEach(navItem => {
                navItem.classList.remove('active');
            });
            
            this.classList.add('active');
            
            if (isMobile) {
                sidebar.classList.remove('active');
                body.classList.remove('sidebar-open');
                menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
            }
        });
    });
    
    const notificationBtn = document.querySelector('.notification-btn');
    if (notificationBtn) {
        notificationBtn.addEventListener('click', function() {
            const badge = this.querySelector('.notification-count');
            if (badge) {
                badge.style.display = 'none';
                
                const originalTitle = document.title;
                document.title = "(0) " + originalTitle;
                
                setTimeout(() => {
                    document.title = originalTitle;
                }, 1000);
            }
        });
    }
    
    const dateSelector = document.querySelector('.date-selector');
    if (dateSelector) {
        dateSelector.addEventListener('click', function() {
            this.classList.toggle('active');
            
            if (!document.querySelector('.date-dropdown')) {
                const dropdown = document.createElement('div');
                dropdown.className = 'date-dropdown';
                dropdown.innerHTML = `
                    <div class="dropdown-item">Today</div>
                    <div class="dropdown-item">Last 7 days</div>
                    <div class="dropdown-item active">Last 30 days</div>
                    <div class="dropdown-item">Last 90 days</div>
                    <div class="dropdown-item">Custom range</div>
                `;
                
                dropdown.style.position = 'absolute';
                dropdown.style.top = 'calc(100% + 8px)';
                dropdown.style.right = '0';
                dropdown.style.backgroundColor = 'var(--bg-card)';
                dropdown.style.border = '1px solid var(--border-color)';
                dropdown.style.borderRadius = 'var(--border-radius)';
                dropdown.style.boxShadow = 'var(--shadow-md)';
                dropdown.style.zIndex = '100';
                dropdown.style.minWidth = '180px';
                dropdown.style.overflow = 'hidden';
                
                const dropdownItems = dropdown.querySelectorAll('.dropdown-item');
                dropdownItems.forEach(item => {
                    item.style.padding = 'var(--space-sm) var(--space-md)';
                    item.style.cursor = 'pointer';
                    item.style.fontSize = 'var(--font-sm)';
                    item.style.transition = 'all var(--transition-fast)';
                    
                    if (item.classList.contains('active')) {
                        item.style.backgroundColor = 'var(--color-blue)';
                        item.style.color = 'white';
                    } else {
                        item.style.color = 'var(--text-dark)';
                    }
                    
                    item.addEventListener('mouseenter', function() {
                        if (!this.classList.contains('active')) {
                            this.style.backgroundColor = 'var(--bg-hover)';
                        }
                    });
                    
                    item.addEventListener('mouseleave', function() {
                        if (!this.classList.contains('active')) {
                            this.style.backgroundColor = 'transparent';
                        }
                    });
                    
                    item.addEventListener('click', function() {
                        dateSelector.querySelector('span').textContent = this.textContent;
                        
                        dropdownItems.forEach(di => di.classList.remove('active'));
                        this.classList.add('active');
                        
                        dropdown.remove();
                        dateSelector.classList.remove('active');
                    });
                });
                
                this.appendChild(dropdown);
                
                const closeDropdown = (e) => {
                    if (!dateSelector.contains(e.target)) {
                        dropdown.remove();
                        dateSelector.classList.remove('active');
                        document.removeEventListener('click', closeDropdown);
                    }
                };
                
                setTimeout(() => {
                    document.addEventListener('click', closeDropdown);
                }, 10);
            }
        });
    }
    
    window.addEventListener('resize', function() {
        isMobile = window.innerWidth <= 992;
        
        if (!isMobile && sidebar.classList.contains('active')) {
            sidebar.classList.remove('active');
            body.classList.remove('sidebar-open');
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
        
        if (isMobile && !sidebar.classList.contains('active')) {
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
    
    document.addEventListener('click', function(e) {
        if (isMobile && sidebar.classList.contains('active') && 
            !sidebar.contains(e.target) && 
            e.target !== menuBtn && 
            !menuBtn.contains(e.target)) {
            sidebar.classList.remove('active');
            body.classList.remove('sidebar-open');
            menuBtn.innerHTML = '<i class="fas fa-bars"></i>';
        }
    });
});

function createCharts() {
    const revenueChart = document.getElementById('revenueChart');
    if (revenueChart) {
        new Chart(revenueChart, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'],
                datasets: [
                    {
                        label: 'Current Month',
                        data: [12000, 19000, 15000, 25000, 22000, 30000, 28000],
                        borderColor: '#4f46e5',
                        backgroundColor: 'rgba(79, 70, 229, 0.1)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Previous Month',
                        data: [10000, 17000, 13000, 22000, 19000, 27000, 24000],
                        borderColor: '#94a3b8',
                        backgroundColor: 'rgba(148, 163, 184, 0.05)',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4
                    }
                ]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    x: {
                        grid: {
                            color: 'rgba(226, 232, 240, 0.5)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#64748b'
                        }
                    },
                    y: {
                        beginAtZero: true,
                        grid: {
                            color: 'rgba(226, 232, 240, 0.5)',
                            drawBorder: false
                        },
                        ticks: {
                            color: '#64748b',
                            callback: function(value) {
                                return '$' + value.toLocaleString();
                            }
                        }
                    }
                }
            }
        });
    }
    
    const trafficChart = document.getElementById('trafficChart');
    if (trafficChart) {
        new Chart(trafficChart, {
            type: 'doughnut',
            data: {
                labels: ['Direct', 'Organic', 'Social', 'Referral', 'Email'],
                datasets: [{
                    data: [35, 25, 20, 12, 8],
                    backgroundColor: [
                        '#4f46e5',
                        '#10b981',
                        '#f59e0b',
                        '#8b5cf6',
                        '#3b82f6'
                    ],
                    borderWidth: 0,
                    borderRadius: 8,
                    hoverOffset: 12
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                cutout: '70%',
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
}

const style = document.createElement('style');
style.textContent = `
    .date-dropdown .dropdown-item.active {
        background-color: var(--color-blue) !important;
        color: white !important;
    }
    
    .date-dropdown .dropdown-item:hover:not(.active) {
        background-color: var(--bg-hover) !important;
    }
    
    @media (max-width: 768px) {
        .date-dropdown {
            right: auto !important;
            left: 0 !important;
        }
    }
    
    @media (max-width: 992px) {
        body.sidebar-open {
            overflow: hidden;
        }
        
        body.sidebar-open::before {
            content: '';
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.5);
            z-index: 999;
        }
        
        .sidebar {
            z-index: 1000;
        }
        
        .menu-btn {
            z-index: 1001;
        }
    }
`;
document.head.appendChild(style);