/* Vitrier Tricolore — scripts */
(function () {
	'use strict';

	// Menu mobile
	var toggle = document.querySelector('.menu-toggle');
	var nav = document.getElementById('main-nav');
	if (toggle && nav) {
		toggle.addEventListener('click', function () {
			var open = nav.classList.toggle('is-open');
			toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
		});
	}

	// Retour en haut
	var top = document.querySelector('.back-to-top');
	if (top) {
		window.addEventListener('scroll', function () {
			top.classList.toggle('is-visible', window.scrollY > 600);
		}, { passive: true });
		top.addEventListener('click', function () {
			window.scrollTo({ top: 0, behavior: 'smooth' });
		});
	}

	// Suivi des clics CTA (Google Analytics 4 / Tag Manager si présents)
	document.addEventListener('click', function (e) {
		var el = e.target.closest('.vt-track');
		if (!el) return;
		var cta = el.getAttribute('data-cta') || 'cta';
		if (typeof window.gtag === 'function') {
			window.gtag('event', 'clic_cta', { cta_type: cta, page: location.pathname });
		}
		if (Array.isArray(window.dataLayer)) {
			window.dataLayer.push({ event: 'clic_cta', cta_type: cta });
		}
	});
})();
