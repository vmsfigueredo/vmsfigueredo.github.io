<script>
	import '../app.css';
	import { onNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import Footer from '$lib/components/Footer.svelte';
	import Nav from '$lib/components/Nav.svelte';
	import { t, initLocale } from '$lib/i18n/index.js';
	import { initTheme } from '$lib/theme/index.js';

	/** @type {{ children?: import('svelte').Snippet }} */
	let { children } = $props();

	// /troco is a standalone product page with its own design and head tags.
	const isTroco = $derived(page.url.pathname === '/troco' || page.url.pathname.startsWith('/troco/'));

	// Page to page: a short crossfade, starting at the top. Section links keep the smooth scroll.
	onNavigate((navigation) => {
		if (navigation.from?.url.pathname === navigation.to?.url.pathname) return;

		const root = document.documentElement;
		root.style.scrollBehavior = 'auto';
		const restore = () => root.style.removeProperty('scroll-behavior');
		navigation.complete.then(restore, restore);

		const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (!document.startViewTransition || still) return;
		return new Promise((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	$effect(() => {
		if (isTroco) return;
		initTheme();
		initLocale(page.url.pathname);
	});
</script>

<svelte:head>
	{#if !isTroco}
		<link rel="icon" href="/favicon.svg" type="image/svg+xml" />
		<meta name="theme-color" content="#edeee9" media="(prefers-color-scheme: light)" />
		<meta name="theme-color" content="#101512" media="(prefers-color-scheme: dark)" />
		<link rel="alternate" type="application/rss+xml" title="Vitor Figueredo — Blog" href="/feed.xml" />
	{/if}
</svelte:head>

{#if isTroco}
	<div class="relative z-10">
		<main>
			{@render children?.()}
		</main>
	</div>
{:else}
	<div class="site flex min-h-screen flex-col">
		<a
			href="#main"
			class="skip btn primary"
		>
			{$t.a11y.skip}
		</a>
		<Nav />
		<main id="main" class="flex-1">
			{@render children?.()}
		</main>
		<Footer />
	</div>
{/if}

<style>
	.skip {
		position: fixed;
		top: var(--space-3);
		left: var(--space-3);
		z-index: var(--z-skip);
	}
	.skip:not(:focus) {
		translate: 0 -200%;
	}
</style>
