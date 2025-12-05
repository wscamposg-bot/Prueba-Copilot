/**
 * Script.js - Funcionalidades del Blog Técnico
 * Autor: Stiven Campos
 * Descripción: Interactividad y funcionalidades del blog
 */

// ==========================================
// FUNCIONALIDAD DE NAVEGACIÓN SUAVE
// ==========================================

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==========================================
// EFECTO DE DESTACADO EN NAVEGACIÓN ACTIVA
// ==========================================

function updateActiveNavLink() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    navLinks.forEach(link => {
        link.classList.remove('active');
    });

    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - 200) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').substring(1) === current) {
                link.classList.add('active');
            }
        });
    });
}

updateActiveNavLink();

// ==========================================
// ANIMACIÓN DE LECTURA (PROGRESS BAR)
// ==========================================

function createProgressBar() {
    const progressBar = document.createElement('div');
    progressBar.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        height: 4px;
        background: linear-gradient(90deg, #3498db, #e74c3c);
        width: 0;
        z-index: 9999;
        transition: width 0.1s ease;
    `;
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
        const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrolled = (window.scrollY / windowHeight) * 100;
        progressBar.style.width = scrolled + '%';
    });
}

createProgressBar();

// ==========================================
// CONTADOR DE PALABRAS POR POST
// ==========================================

function calculateReadingTime() {
    const posts = document.querySelectorAll('.blog-post');
    
    posts.forEach((post, index) => {
        const text = post.innerText;
        const wordCount = text.split(/\s+/).length;
        const readingTime = Math.ceil(wordCount / 200); // Asumiendo 200 palabras por minuto
        
        const postHeader = post.querySelector('.post-header');
        const readingTimeElement = document.createElement('p');
        readingTimeElement.style.cssText = `
            color: #7f8c8d;
            font-style: italic;
            font-size: 0.9em;
            margin-top: 5px;
        `;
        readingTimeElement.textContent = `Tiempo de lectura: ${readingTime} min | ${wordCount} palabras`;
        postHeader.appendChild(readingTimeElement);
    });
}

calculateReadingTime();

// ==========================================
// EFECTO DE APARICIÓN AL SCROLL
// ==========================================

const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.blog-post').forEach(post => {
    post.style.opacity = '0';
    post.style.transform = 'translateY(20px)';
    post.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(post);
});

// ==========================================
// MODO OSCURO (TOGGLABLE)
// ==========================================

function initializeDarkMode() {
    // Verificar si el usuario tiene preferencia guardada
    const darkModePreference = localStorage.getItem('darkMode');
    
    if (darkModePreference === 'enabled') {
        enableDarkMode();
    }
}

function enableDarkMode() {
    document.documentElement.style.setProperty('--primary-color', '#1a252f');
    document.documentElement.style.setProperty('--secondary-color', '#2980b9');
    document.documentElement.style.setProperty('--light-bg', '#34495e');
    document.documentElement.style.setProperty('--text-color', '#ecf0f1');
    document.documentElement.style.setProperty('--text-light', '#bdc3c7');
    document.documentElement.style.setProperty('--white', '#2c3e50');
    localStorage.setItem('darkMode', 'enabled');
}

function disableDarkMode() {
    document.documentElement.style.setProperty('--primary-color', '#2c3e50');
    document.documentElement.style.setProperty('--secondary-color', '#3498db');
    document.documentElement.style.setProperty('--light-bg', '#ecf0f1');
    document.documentElement.style.setProperty('--text-color', '#2c3e50');
    document.documentElement.style.setProperty('--text-light', '#7f8c8d');
    document.documentElement.style.setProperty('--white', '#ffffff');
    localStorage.setItem('darkMode', 'disabled');
}

initializeDarkMode();

// ==========================================
// TABLA INTERACTIVA
// ==========================================

function makeTablesInteractive() {
    const tables = document.querySelectorAll('.comparison-table');
    
    tables.forEach(table => {
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach(row => {
            row.addEventListener('mouseenter', function() {
                this.style.backgroundColor = '#d4e6f1';
            });
            row.addEventListener('mouseleave', function() {
                if (this.rowIndex % 2 === 0) {
                    this.style.backgroundColor = '#f8f9fa';
                } else {
                    this.style.backgroundColor = '#ffffff';
                }
            });
        });
    });
}

makeTablesInteractive();

// ==========================================
// BOTÓN DE SCROLL AL INICIO
// ==========================================

function createScrollToTopButton() {
    const button = document.createElement('button');
    button.innerHTML = '↑ Ir al inicio';
    button.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        padding: 10px 15px;
        background-color: #3498db;
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        display: none;
        font-size: 0.9em;
        z-index: 999;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        transition: all 0.3s ease;
    `;

    document.body.appendChild(button);

    window.addEventListener('scroll', () => {
        if (window.pageYOffset > 300) {
            button.style.display = 'block';
        } else {
            button.style.display = 'none';
        }
    });

    button.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    button.addEventListener('mouseenter', () => {
        button.style.backgroundColor = '#2980b9';
        button.style.transform = 'translateY(-2px)';
    });

    button.addEventListener('mouseleave', () => {
        button.style.backgroundColor = '#3498db';
        button.style.transform = 'translateY(0)';
    });
}

createScrollToTopButton();

// ==========================================
// COPY TO CLIPBOARD PARA CÓDIGO
// ==========================================

function addCopyButtonToCode() {
    const codeBlocks = document.querySelectorAll('pre');
    
    codeBlocks.forEach(block => {
        const copyButton = document.createElement('button');
        copyButton.textContent = 'Copiar';
        copyButton.style.cssText = `
            position: absolute;
            top: 10px;
            right: 10px;
            padding: 5px 10px;
            background-color: #3498db;
            color: white;
            border: none;
            border-radius: 3px;
            cursor: pointer;
            font-size: 0.8em;
            z-index: 100;
        `;
        
        block.style.position = 'relative';
        block.appendChild(copyButton);
        
        copyButton.addEventListener('click', () => {
            const text = block.innerText;
            navigator.clipboard.writeText(text).then(() => {
                copyButton.textContent = '¡Copiado!';
                setTimeout(() => {
                    copyButton.textContent = 'Copiar';
                }, 2000);
            });
        });
    });
}

addCopyButtonToCode();

// ==========================================
// ESTADÍSTICAS DEL BLOG
// ==========================================

function displayBlogStats() {
    const posts = document.querySelectorAll('.blog-post');
    const totalPosts = posts.length;
    const totalWords = Array.from(posts).reduce((sum, post) => {
        return sum + post.innerText.split(/\s+/).length;
    }, 0);
    const avgReadingTime = Math.ceil((totalWords / 200) / totalPosts);

    console.log(`
    ╔════════════════════════════════════════════╗
    ║        ESTADÍSTICAS DEL BLOG TÉCNICO       ║
    ║                                            ║
    ║  Total de Posts: ${totalPosts}                        ║
    ║  Total de Palabras: ${totalWords}                      ║
    ║  Promedio Lectura por Post: ${avgReadingTime} minutos       ║
    ║  Autor: Stiven Campos                      ║
    ║                                            ║
    ║  Tema: Arquitectura de Software            ║
    ╚════════════════════════════════════════════╝
    `);
}

displayBlogStats();

// ==========================================
// INICIALIZACIÓN AL CARGAR LA PÁGINA
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    console.log('Blog Técnico - Arquitectura de Software cargado exitosamente');
    console.log('Autor: Stiven Campos');
    console.log('Desarrollado con HTML, CSS y JavaScript');
});
