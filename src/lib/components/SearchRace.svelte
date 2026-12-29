<script>
	import { onMount } from 'svelte';
	import { reveal } from '$lib/actions/reveal.js';
	import { t } from '$lib/i18n/index.js';

	/** Real request times, in ms. Both bars share one scale and one clock. */
	const BEFORE = 6000;
	const AFTER = 300;

	/** @type {HTMLElement} */
	let figure;
	let canPlay = $state(false);

	function run() {
		for (const bar of figure.querySelectorAll('.bar')) {
			for (const animation of bar.getAnimations()) animation.cancel();
			bar.animate([{ transform: 'scaleX(0)' }, { transform: 'none' }], {
				duration: Number(/** @type {HTMLElement} */ (bar).dataset.ms),
				easing: 'linear'
			});
		}
	}

	onMount(() => {
		canPlay = !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
	});
</script>

<!--
	The visitor waits the six seconds a search used to take. At rest the bars are a plain
	to-scale chart, so the point survives without motion or JavaScript.
-->
<figure bind:this={figure} use:reveal={{ threshold: 0.7, onenter: run }}>
	<figcaption>
		<span class="label">{$t.projects.race.title}</span>
		{#if canPlay}
			<button type="button" onclick={run}><span class="link">{$t.projects.race.replay}</span></button>
		{/if}
	</figcaption>
	<dl>
		<div>
			<dt>{$t.projects.race.before}</dt>
			<dd>
				<span class="track" aria-hidden="true"><span class="bar" data-ms={BEFORE}></span></span>
				<b class="num">{$t.projects.race.beforeTime}</b>
			</dd>
		</div>
		<div class="now">
			<dt>{$t.projects.race.after}</dt>
			<dd>
				<span class="track" aria-hidden="true">
					<span class="bar" data-ms={AFTER} style="width: {(AFTER / BEFORE) * 100}%"></span>
				</span>
				<b class="num">{$t.projects.race.afterTime}</b>
			</dd>
		</div>
	</dl>
</figure>

<style>
	figcaption {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
		min-height: 2.75rem;
	}
	button {
		min-height: 2.75rem;
		font-size: var(--text-small);
	}
	dl {
		display: grid;
		gap: var(--space-4);
	}
	dt {
		margin-bottom: var(--space-1);
		font-size: var(--text-small);
		color: var(--color-muted);
	}
	dd {
		display: grid;
		grid-template-columns: minmax(0, 1fr) clamp(5rem, 9vw, 6.75rem);
		align-items: center;
		gap: var(--space-4);
	}
	b {
		font-size: var(--text-sign);
		line-height: 1;
		letter-spacing: var(--tracking-sign);
		white-space: nowrap;
	}
	.track {
		height: 1.75rem;
		background: color-mix(in srgb, var(--color-rule) 45%, transparent);
	}
	.bar {
		display: block;
		width: 100%;
		height: 100%;
		background: var(--color-muted);
		transform-origin: left;
	}
	.now .bar {
		background: var(--c-figure);
	}
	.now b {
		color: var(--c-figure);
	}
	:global([data-pending]) .bar {
		transform: scaleX(0);
	}
</style>
