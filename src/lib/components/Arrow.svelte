<script module>
	/**
	 * Road-sign arrows on a 28×28 grid, with the direction each one travels on hover.
	 * @typedef {keyof typeof arrows} Direction
	 */
	const arrows = {
		up: { d: 'M14 25V4M5 13l9-9 9 9', x: 0, y: -1 },
		down: { d: 'M14 3v21M5 15l9 9 9-9', x: 0, y: 1 },
		right: { d: 'M3 14h21M15 5l9 9-9 9', x: 1, y: 0 },
		left: { d: 'M25 14H4M13 5l-9 9 9 9', x: -1, y: 0 },
		'up-right': { d: 'M6 22 22 6M9 6h13v13', x: 0.75, y: -0.75 }
	};
</script>

<script>
	/** @type {{ dir?: Direction, size?: 'lg' | 'sm' }} */
	let { dir = 'right', size = 'sm' } = $props();
	const arrow = $derived(arrows[dir]);
</script>

<svg
	class="arrow {size}"
	style="--x: {arrow.x}; --y: {arrow.y}"
	viewBox="0 0 28 28"
	aria-hidden="true"
>
	<path d={arrow.d} />
</svg>

<style>
	.arrow {
		flex: none;
		width: 1.125rem;
		height: 1.125rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 3.5;
		stroke-linecap: square;
		transition: translate var(--dur-ui) var(--ease-out);
	}
	.lg {
		width: 1.75rem;
		height: 1.75rem;
	}
	@media (hover: hover) {
		:global(:is(a, button, summary):hover) > .arrow,
		:global(.arrow-host:hover) .arrow {
			translate: calc(var(--x) * 5px) calc(var(--y) * 5px);
		}
	}
</style>
