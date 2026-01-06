        function toggleMenu() {
            const links = document.getElementById('navLinks');
            const icon = document.getElementById('menuIcon');
            links.classList.toggle('show');
            
            if(links.classList.contains('show')) {
                icon.classList.replace('fa-cloud', 'fa-xmark');
            } else {
                icon.classList.replace('fa-xmark', 'fa-cloud');
            }
        }
