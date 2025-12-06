// fade in
document.addEventListener('DOMContentLoaded', function () {
	const nodes = Array.from(document.querySelectorAll('.fade-on-load'));
	// fade in sequencial
	nodes.forEach((el, i) => {
		const delay = i * 120; // ms
		setTimeout(() => el.classList.add('is-visible'), delay);
	});

	// barra de habilidades animaçao
	const fills = Array.from(document.querySelectorAll('.skill-fill'));
	if (fills.length) {
		// barra de habilidades fade in
		const startAfter = Math.max(300, nodes.length * 120 + 150);
		fills.forEach((fill, idx) => {
			const target = parseInt(fill.dataset.progress, 10) || 0;
			const perItemDelay = 140; // stagger between fills
			setTimeout(() => {
				// motion reduzido
				const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
				if (mq && mq.matches) {
					fill.style.width = target + '%';
				} else {
					fill.style.width = target + '%';
				}
				fill.setAttribute('aria-valuenow', String(target));
			}, startAfter + idx * perItemDelay);
		});
	}
});