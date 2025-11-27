    function toggleMenu() {
            const btn = document.getElementById('menuBtn');
            const menu = document.getElementById('fullMenu');
            btn.classList.toggle('open');
            menu.classList.toggle('active');
        }

        window.addEventListener('scroll', function() {
            const header = document.getElementById('mainHeader');
            const secondaryNav = document.getElementById('secondaryNav');
            
            // Punto de activación
            const triggerPoint = secondaryNav.getBoundingClientRect().top;

            if (triggerPoint < 80) { 
                header.classList.add('scrolled');
                secondaryNav.classList.add('hidden'); 
            } else {
                header.classList.remove('scrolled');
                secondaryNav.classList.remove('hidden');
            }
        });