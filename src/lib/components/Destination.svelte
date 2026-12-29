<script>
	import Arrow from './Arrow.svelte';

	/**
	 * One line of a road sign: arrow, place, and what you find there.
	 * Must sit inside `.on-sign` or `.on-route`, which provide the tone.
	 *
	 * @type {{
	 *   href: string,
	 *   dir?: import('./Arrow.svelte').Direction,
	 *   title: string,
	 *   note?: string,
	 *   value?: string,
	 *   valueNote?: string,
	 *   external?: boolean,
	 *   current?: 'page' | 'location',
	 *   onclick?: (event: MouseEvent) => void
	 * }}
	 */
	let { href, dir = 'right', title, note, value, valueNote, external, current, onclick } = $props();
</script>

<a
	class="dest arrow-host"
	{href}
	{onclick}
	aria-current={current}
	target={external ? '_blank' : undefined}
	rel={external ? 'noopener noreferrer' : undefined}
>
	<Arrow {dir} size="lg" />
	<span class="place">
		<strong>{title}</strong>
		{#if note}<span class="note">{note}</span>{/if}
	</span>
	{#if value}
		<span class="value num">
			<b>{value}</b>
			{#if valueNote}<span class="note">{valueNote}</span>{/if}
		</span>
	{/if}
</a>

<style>
	.dest {
		position: relative;
		isolation: isolate;
		overflow: hidden;
		display: grid;
		grid-template-columns: auto minmax(0, 1fr) auto;
		align-items: center;
		gap: var(--space-3) clamp(0.75rem, 1.6vw, 1.25rem);
		min-height: 4.25rem;
		padding: var(--space-3) clamp(0.875rem, 2vw, 1.5rem);
		color: var(--on-tone);
		transition: color var(--dur-hover) ease-out;
	}
	.dest + :global(.dest) {
		border-top: var(--border) solid var(--on-tone);
	}
	/* Hover inverts the plate, entering from the arrow's side. */
	.dest::before {
		content: '';
		position: absolute;
		inset: 0;
		z-index: -1;
		background: var(--on-tone);
		transform: scaleX(0);
		transform-origin: left;
		transition: transform var(--dur-ui) var(--ease-out);
	}
	strong,
	b {
		display: block;
		font-size: var(--text-sign);
		font-weight: var(--weight-bold);
		line-height: var(--leading-sign);
		letter-spacing: var(--tracking-sign);
	}
	.note {
		display: block;
		font-size: var(--text-small);
		line-height: 1.35;
		color: var(--tone-muted);
		transition: color var(--dur-hover) ease-out;
	}
	.value {
		text-align: right;
	}
	.dest:focus-visible {
		outline-offset: -5px;
	}
	.dest:active {
		background: color-mix(in srgb, var(--on-tone) 16%, transparent);
	}
	.dest[aria-current] strong {
		text-decoration: underline;
		text-decoration-thickness: 2px;
		text-underline-offset: 0.2em;
	}
	@media (hover: hover) {
		.dest:hover {
			color: var(--tone);
		}
		.dest:hover::before {
			transform: none;
		}
		.dest:hover .note {
			color: var(--tone);
		}
	}
	@media (max-width: 30rem) {
		.value .note {
			max-width: 6.5rem;
		}
	}
	@media (max-width: 22.49rem) {
		.dest {
			column-gap: var(--space-2);
			padding-inline: var(--space-2);
		}
		/* No room for two columns: the figure moves under the name. */
		.dest {
			grid-template-columns: auto minmax(0, 1fr);
			row-gap: var(--space-1);
		}
		.value {
			grid-column: 2;
			display: flex;
			align-items: baseline;
			gap: var(--space-2);
			text-align: left;
		}
		.value .note {
			max-width: none;
		}
	}
</style>
