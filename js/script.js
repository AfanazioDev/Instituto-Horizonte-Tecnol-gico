/* ==========================================================================
   INSTITUTO HORIZONTE TECNOLÓGICO — script.js
   Menu hambúrguer responsivo com acessibilidade
   ========================================================================== */

(function () {
    'use strict';

    function init() {
        const botao = document.getElementById('menuHamburguer');
        const nav   = document.getElementById('navPrincipal');

        if (!botao || !nav) return;

        // Overlay
        let overlay = document.querySelector('.overlay-menu');
        if (!overlay) {
            overlay = document.createElement('div');
            overlay.className = 'overlay-menu';
            overlay.setAttribute('aria-hidden', 'true');
            document.body.appendChild(overlay);
        }

        function estaAberto() {
            return nav.classList.contains('aberto');
        }

        function abrir() {
            nav.classList.add('aberto');
            overlay.classList.add('aberto');
            botao.classList.add('ativo');
            botao.setAttribute('aria-expanded', 'true');
            botao.setAttribute('aria-label', 'Fechar menu de navegação');
            document.body.classList.add('menu-aberto');
        }

        function fechar() {
            nav.classList.remove('aberto');
            overlay.classList.remove('aberto');
            botao.classList.remove('ativo');
            botao.setAttribute('aria-expanded', 'false');
            botao.setAttribute('aria-label', 'Abrir menu de navegação');
            document.body.classList.remove('menu-aberto');
        }

        function alternar() {
            estaAberto() ? fechar() : abrir();
        }

        botao.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            alternar();
        });

        overlay.addEventListener('click', fechar);

        document.addEventListener('click', function (e) {
            if (!estaAberto()) return;
            if (nav.contains(e.target) || botao.contains(e.target)) return;
            fechar();
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && estaAberto()) {
                fechar();
                botao.focus();
            }
        });

        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.innerWidth <= 900) fechar();
            });
        });

        let t;
        window.addEventListener('resize', function () {
            clearTimeout(t);
            t = setTimeout(function () {
                if (window.innerWidth > 900 && estaAberto()) fechar();
            }, 120);
        });

        botao.addEventListener('keydown', function (e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                alternar();
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();