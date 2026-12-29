<script>
	import { untrack } from 'svelte';
	import { get } from 'svelte/store';
	import { formatPostDate } from '$lib/blog/format.js';
	import Arrow from '$lib/components/Arrow.svelte';
	import Seo from '$lib/components/Seo.svelte';
	import Toc from '$lib/components/Toc.svelte';
	import { locale } from '$lib/i18n/index.js';
	import { translations } from '$lib/i18n/translations.js';

	/** @type {{ data: { post: import('$lib/server/blog-parser.js').DetailedPost } }} */
	let { data } = $props();

	const SITE = 'https://vitorfigueredo.dev';
	const post = $derived(data.post);
	// The article chrome follows the article's language, not the site toggle.
	const copy = $derived(translations[post.lang].blog);
	const otherLang = $derived(post.lang === 'pt' ? 'en' : 'pt');
	const translationUrl = $derived(post.translations[otherLang]);
	const tocItems = $derived(post.toc.filter((item) => item.level === 2 || item.level === 3));
	const alternates = $derived(
		Object.entries(post.translations).map(([lang, href]) => ({
			hreflang: lang === 'pt' ? 'pt-BR' : 'en',
			href: /** @type {string} */ (href)
		}))
	);
	const jsonLd = $derived({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: post.title,
		description: post.description,
		datePublished: post.date,
		inLanguage: post.lang === 'pt' ? 'pt-BR' : 'en',
		url: SITE + post.url,
		mainEntityOfPage: SITE + post.url,
		image: SITE + (post.cover ?? '/og.png'),
		keywords: post.tags.join(', '),
		author: { '@type': 'Person', name: 'Vitor Figueredo', url: SITE }
	});

	// Opening an article switches the site language to the article's language.
	$effect(() => {
		const lang = post.lang;
		untrack(() => {
			if (get(locale) !== lang) locale.set(lang);
		});
	});

	let copied = $state(false);
	async function copyLink() {
		try {
			await navigator.clipboard.writeText(SITE + post.url);
			copied = true;
			setTimeout(() => (copied = false), 1800);
		} catch {
			/* clipboard blocked: the address bar still has the link */
		}
	}
</script>

<Seo
	title="{post.title} — Vitor Figueredo"
	description={post.description}
	path={post.url}
	type="article"
	ogLocale={post.lang === 'pt' ? 'pt_BR' : 'en_US'}
	image={post.cover}
	publishedTime={post.date}
	{alternates}
	{jsonLd}
/>

{#key post.url}
	<article lang={post.lang === 'pt' ? 'pt-BR' : 'en'} class="wrap">
		<header class="plate on-sign">
			<div class="inner">
				<p class="small num meta">
					<time datetime={post.date}>{formatPostDate(post.date, post.lang, 'long')}</time>
					<span>{copy.readingTime.replace('{n}', String(post.readingTime))}</span>
					<span>{post.tags.join(' · ')}</span>
				</p>
				<h1>{post.title}</h1>
				<p class="lead">{post.description}</p>
			</div>
		</header>

		{#if post.cover}
			<img src={post.cover} alt="" class="cover" />
		{/if}

		<div class="columns">
			<aside>
				<div class="routes">
					<a href="/blog/"><Arrow dir="left" /><span class="link-quiet">{copy.back}</span></a>
					{#if translationUrl}
						<a
							href={translationUrl}
							hreflang={otherLang === 'pt' ? 'pt-BR' : 'en'}
							lang={otherLang === 'pt' ? 'pt-BR' : 'en'}
						>
							<Arrow /><span class="link-quiet">{translations[otherLang].blog.readIn}</span>
						</a>
					{/if}
				</div>
				{#if tocItems.length}
					<Toc items={tocItems} title={copy.onThisPage} />
				{/if}
			</aside>

			<div class="text">
				<div class="article-body">
					{@html post.html}
				</div>

				<footer>
					<div class="author">
						<img src="/vitor-avatar.webp" alt="" width="240" height="240" loading="lazy" />
						<div>
							<p><b>Vitor Figueredo</b></p>
							<p class="small muted">{copy.authorBio}</p>
						</div>
					</div>
					<p>{copy.endNote}</p>
					<div class="actions">
						<a href="/#contact" class="btn primary">{copy.contact}<Arrow /></a>
						<button type="button" onclick={copyLink} class="btn" aria-live="polite">
							{copied ? copy.linkCopied : copy.copyLink}
						</button>
					</div>
				</footer>
			</div>
		</div>
	</article>
{/key}

<style>
	article {
		padding-block: var(--space-4) var(--section);
	}
	header .inner {
		display: grid;
		gap: var(--space-5);
		padding: clamp(1.25rem, 4vw, 3.5rem);
	}
	.meta {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-1) var(--space-5);
		color: var(--tone-muted);
	}
	h1 {
		max-width: 18em;
		font-size: var(--text-h2);
		font-weight: var(--weight-bold);
		line-height: var(--leading-heading);
		letter-spacing: var(--tracking-heading);
		text-wrap: balance;
		overflow-wrap: break-word;
	}
	.lead {
		max-width: var(--measure);
	}
	.muted {
		color: var(--color-muted);
	}
	.cover {
		width: 100%;
		margin-top: var(--space-5);
		aspect-ratio: 2 / 1;
		border-radius: var(--radius-md);
		object-fit: cover;
	}
	.columns {
		display: grid;
		gap: var(--space-6) var(--gap);
		padding-top: clamp(1.5rem, 4vw, 3.5rem);
	}
	aside {
		display: grid;
		align-content: start;
		gap: var(--space-5);
	}
	.routes {
		display: flex;
		flex-wrap: wrap;
		gap: 0 var(--space-5);
	}
	.routes a {
		display: inline-flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 2.75rem;
		font-weight: var(--weight-bold);
	}
	.text {
		min-width: 0;
		max-width: 42rem;
	}
	footer {
		display: grid;
		gap: var(--space-5);
		margin-top: var(--space-7);
		padding-top: var(--space-5);
		border-top: var(--border) solid var(--color-ink);
	}
	.author {
		display: flex;
		align-items: center;
		gap: var(--space-4);
	}
	.author img {
		flex: none;
		width: 4.5rem;
		height: 4.5rem;
		border-radius: var(--radius-sm);
		object-fit: cover;
	}
	.actions {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
	}
	@media (min-width: 62rem) {
		.columns {
			grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
		}
		aside {
			position: sticky;
			top: calc(var(--header-h) + var(--space-5));
			align-self: start;
			max-height: calc(100dvh - var(--header-h) - 3rem);
			overflow-y: auto;
			padding-right: var(--space-5);
		}
		.routes {
			flex-direction: column;
		}
	}
</style>
