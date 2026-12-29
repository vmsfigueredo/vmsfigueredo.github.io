/**
 * Svelte action: one reveal, the first time the node scrolls into view.
 *
 * The markup carries `data-reveal="mask" | "rise"` or the `.rule` class, and is visible
 * by default. Only nodes still below the fold get `data-pending`, so content never
 * depends on JavaScript, and nothing moves when the visitor prefers reduced motion.
 *
 * @param {HTMLElement} node
 * @param {{ delay?: number, threshold?: number, onenter?: () => void }} [params]
 */
export function reveal(node, { delay = 0, threshold = 0.15, onenter } = {}) {
	if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
	if (node.getBoundingClientRect().top < window.innerHeight) return;

	node.dataset.pending = '';
	if (delay) node.style.setProperty('--delay', `${delay}ms`);

	const observer = new IntersectionObserver(
		([entry]) => {
			if (!entry.isIntersecting) return;
			observer.disconnect();
			delete node.dataset.pending;
			onenter?.();
		},
		{ threshold }
	);
	observer.observe(node);

	return { destroy: () => observer.disconnect() };
}
