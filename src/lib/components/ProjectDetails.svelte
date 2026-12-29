<script>
	import { t, locale } from '$lib/i18n/index.js';
	import Arrow from './Arrow.svelte';

	/** @type {{ project: import('$lib/data.js').Project }} */
	let { project } = $props();
</script>

<details>
	<summary class="arrow-host">
		<span class="link-quiet">{$t.projects.details}<span class="sr-only">: {project.name[$locale]}</span></span>
		<span class="turn"><Arrow dir="down" /></span>
	</summary>
	<div class="body">
		<ul>
			{#each project.highlights[$locale] as highlight (highlight)}
				<li>{highlight}</li>
			{/each}
		</ul>
		{#if project.article}
			<a class="article" href={project.article[$locale]}>
				<span class="link">{$t.projects.article}</span>
				<Arrow />
			</a>
		{/if}
	</div>
</details>

<style>
	details {
		interpolate-size: allow-keywords;
	}
	details::details-content {
		height: 0;
		overflow: clip;
		opacity: 0;
		transition:
			height var(--dur-layout) var(--ease-out),
			opacity var(--dur-ui) ease-out,
			content-visibility var(--dur-layout) allow-discrete;
	}
	details[open]::details-content {
		height: auto;
		opacity: 1;
	}
	summary {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 2.75rem;
		font-weight: var(--weight-bold);
		list-style: none;
	}
	summary::-webkit-details-marker {
		display: none;
	}
	.turn {
		display: grid;
		transition: rotate var(--dur-ui) var(--ease-out);
	}
	[open] .turn {
		rotate: 180deg;
	}
	.body {
		max-width: var(--measure);
		padding-block: var(--space-2) var(--space-4);
	}
	ul {
		display: grid;
		gap: var(--space-2);
	}
	li {
		position: relative;
		padding-left: var(--space-5);
		text-wrap: pretty;
	}
	li::before {
		content: '';
		position: absolute;
		left: 0;
		top: 0.7em;
		width: 0.75rem;
		height: 2px;
		background: var(--c-figure);
	}
	.article {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 2.75rem;
		margin-top: var(--space-3);
	}
</style>
