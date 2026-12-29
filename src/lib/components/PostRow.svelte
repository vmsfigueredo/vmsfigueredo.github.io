<script>
	import { reveal } from '$lib/actions/reveal.js';
	import { formatPostDate } from '$lib/blog/format.js';
	import { translations } from '$lib/i18n/translations.js';
	import Arrow from './Arrow.svelte';

	/** @type {{ post: import('$lib/blog/format.js').PostSummary, headingLevel?: 'h2' | 'h3' }} */
	let { post, headingLevel = 'h3' } = $props();

	const copy = $derived(translations[post.lang].blog);
</script>

<article class="rule arrow-host" use:reveal>
	<p class="small meta num">
		<time datetime={post.date}>{formatPostDate(post.date, post.lang)}</time>
		<span>{post.tags[0]} · {copy.minutes.replace('{n}', String(post.readingTime))}</span>
	</p>
	<div class="text">
		<svelte:element this={headingLevel} class="h3">
			<a href={post.url}><span class="title">{post.title}</span></a>
		</svelte:element>
		<p>{post.description}</p>
	</div>
	<Arrow size="lg" />
</article>

<style>
	article {
		position: relative;
		display: grid;
		grid-template-columns: minmax(0, 1fr) auto;
		align-items: start;
		gap: var(--space-2) var(--gap);
		padding-block: var(--space-5) var(--space-6);
	}
	.meta {
		grid-column: 1 / -1;
		display: flex;
		gap: var(--space-4);
		color: var(--color-muted);
	}
	.text p {
		max-width: var(--measure);
		margin-top: var(--space-2);
		color: var(--color-muted);
		text-wrap: pretty;
	}
	/* The whole row is the link's hit area. */
	a::after {
		content: '';
		position: absolute;
		inset: 0;
	}
	a:focus-visible {
		outline: none;
	}
	a:focus-visible::after {
		outline: 3px solid var(--focus);
		outline-offset: 3px;
		border-radius: var(--radius-sm);
	}
	.title {
		background: linear-gradient(currentColor, currentColor) 0 100% / 0 2px no-repeat;
		transition: background-size var(--dur-layout) var(--ease-out);
	}
	a:focus-visible .title {
		background-size: 100% 2px;
	}
	@media (hover: hover) {
		article:hover .title {
			background-size: 100% 2px;
		}
	}
	@media (min-width: 62rem) {
		article {
			grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
			align-items: start;
		}
		article > :global(.arrow) {
			position: absolute;
			top: 1.9rem;
			right: 0.5rem;
		}
		.text {
			padding-right: var(--space-8);
		}
		.meta {
			grid-column: auto;
			flex-direction: column;
			gap: 0;
			padding-top: 0.5rem;
		}
	}
</style>
