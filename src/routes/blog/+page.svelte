<script>
	import { availableTags, filterPosts } from '$lib/blog/format.js';
	import PostRow from '$lib/components/PostRow.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import { t, locale } from '$lib/i18n/index.js';
	import { translations } from '$lib/i18n/translations.js';

	/** @type {{ data: { posts: import('$lib/blog/format.js').PostSummary[] } }} */
	let { data } = $props();

	let query = $state('');
	let selectedTag = $state('');

	const tags = $derived(availableTags(data.posts, $locale));
	// A tag picked in one language may not exist in the other: fall back to "All".
	const activeTag = $derived(tags.some(({ tag }) => tag === selectedTag) ? selectedTag : '');
	const inLanguage = $derived(data.posts.filter((post) => post.lang === $locale));
	const results = $derived(filterPosts(data.posts, { lang: $locale, tag: activeTag, query }));
	const otherLang = $derived($locale === 'pt' ? 'en' : 'pt');
	const otherCount = $derived(data.posts.length - inLanguage.length);
	const countLabel = $derived(
		(results.length === 1 ? $t.blog.countOne : $t.blog.countMany).replace(
			'{n}',
			String(results.length)
		)
	);

	function clearFilters() {
		query = '';
		selectedTag = '';
	}
</script>

<Seo
	title={$t.blog.metaTitle}
	description={$t.blog.lead}
	path="/blog/"
	ogLocale={$locale === 'pt' ? 'pt_BR' : 'en_US'}
/>

<div class="wrap page">
	<header>
		<h1>{$t.blog.title}</h1>
		<p class="lead">{$t.blog.lead}</p>
	</header>

	{#if inLanguage.length}
		<div class="filters">
			<label class="search">
				<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-5-5" /></svg>
				<span class="sr-only">{$t.blog.search}</span>
				<input type="search" bind:value={query} placeholder={$t.blog.searchPlaceholder} />
			</label>
			<div role="group" aria-label={$t.blog.filterLabel} class="tags">
				<button type="button" aria-pressed={activeTag === ''} onclick={() => (selectedTag = '')}>
					{$t.blog.all}
				</button>
				{#each tags as { tag } (tag)}
					<button type="button" aria-pressed={activeTag === tag} onclick={() => (selectedTag = tag)}>
						{tag}
					</button>
				{/each}
			</div>
		</div>
	{/if}

	<p class="small count">
		<span aria-live="polite">{#if inLanguage.length}{countLabel}{/if}</span>
		{#if otherCount}
			<button
				type="button"
				lang={otherLang === 'pt' ? 'pt-BR' : 'en'}
				onclick={() => locale.set(otherLang)}
			>
				<span class="link">
					{translations[otherLang].blog.switchHere.replace('{n}', String(otherCount))}
				</span>
			</button>
		{/if}
	</p>

	{#if results.length}
		{#each results as post (post.url)}
			<PostRow {post} headingLevel="h2" />
		{/each}
	{:else}
		<div class="empty rule">
			<p class="h3">{inLanguage.length ? $t.blog.empty : $t.blog.noneInLang}</p>
			{#if inLanguage.length}
				<button type="button" onclick={clearFilters} class="btn">{$t.blog.clear}</button>
			{/if}
		</div>
	{/if}
</div>

<style>
	.page {
		padding-block: clamp(1.5rem, 3.5vw, 3.5rem) var(--section);
	}
	header {
		display: grid;
		gap: var(--space-5) var(--gap);
	}
	h1 {
		max-width: 14em;
		font-size: calc(var(--text-display) * 0.72);
		font-weight: var(--weight-bold);
		line-height: 1;
		letter-spacing: var(--tracking-display);
		text-wrap: balance;
	}
	.lead {
		max-width: 36rem;
		color: var(--color-muted);
	}
	.filters {
		display: grid;
		gap: var(--space-4) var(--gap);
		align-items: center;
		margin-top: clamp(2.5rem, 5vw, 4.5rem);
	}
	.search {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 3rem;
		padding-inline: var(--space-4);
		border: var(--border) solid var(--color-ink);
		border-radius: var(--radius-sm);
		background: var(--color-surface);
	}
	.search:focus-within {
		outline: 3px solid var(--focus);
		outline-offset: 3px;
	}
	.search svg {
		flex: none;
		width: 1.25rem;
		height: 1.25rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 2.5;
	}
	input {
		width: 100%;
		min-width: 0;
		background: none;
		font-size: 1rem;
		outline: none;
	}
	input::placeholder {
		color: var(--color-muted);
		opacity: 1;
	}
	.tags {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-2);
	}
	.tags button {
		min-height: 2.75rem;
		padding-inline: var(--space-4);
		border-radius: var(--radius-sm);
		box-shadow: inset 0 0 0 1px var(--color-muted);
		font-size: var(--text-small);
		transition:
			background-color var(--dur-hover) ease-out,
			color var(--dur-hover) ease-out,
			scale var(--dur-press) ease-out;
	}
	.tags button:active {
		scale: 0.98;
	}
	.tags button[aria-pressed='true'] {
		background: var(--color-sign);
		color: var(--color-on-sign);
		box-shadow: none;
	}
	@media (hover: hover) {
		.tags button[aria-pressed='false']:hover {
			background: var(--color-ink);
			color: var(--color-bg);
		}
	}
	.count {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0 var(--space-4);
		min-height: 2.75rem;
		margin-block: var(--space-4);
		color: var(--color-muted);
	}
	.count button {
		min-height: 2.75rem;
		color: var(--color-ink);
	}
	.empty {
		display: grid;
		justify-items: start;
		gap: var(--space-5);
		padding-block: var(--space-7);
	}
	@media (min-width: 62rem) {
		.filters {
			grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
		}
	}
</style>
