<script>
	import { afterNavigate } from '$app/navigation';
	import { page } from '$app/state';
	import { contact } from '$lib/data.js';
	import { t, locale } from '$lib/i18n/index.js';
	import Arrow from './Arrow.svelte';
	import Destination from './Destination.svelte';
	import LangToggle from './LangToggle.svelte';
	import ThemeToggle from './ThemeToggle.svelte';

	/** Nav entry → id of the home section it stands for, in page order. */
	const entries = /** @type {const} */ ([
		{ key: 'projects', section: 'projects', href: '/#projects' },
		{ key: 'about', section: 'about', href: '/#about' },
		{ key: 'experience', section: 'experience', href: '/#experience' },
		{ key: 'blog', section: 'writing', href: '/blog/' },
		{ key: 'contact', section: 'contact', href: '/#contact' }
	]);

	const resumeHref = $derived(encodeURI(contact.resume[$locale]));
	const isHome = $derived(page.url.pathname === '/');
	const inBlog = $derived(page.url.pathname.startsWith('/blog'));

	let section = $state('');
	let tucked = $state(false);
	let scrolled = $state(false);

	/** @type {HTMLDialogElement} */
	let menu;
	/** @type {Record<string, import('./Arrow.svelte').Direction>} */
	let directions = $state({});

	/** @param {(typeof entries)[number]} entry @returns {'page' | 'location' | undefined} */
	function currentOf(entry) {
		if (entry.key === 'blog' && inBlog) return 'page';
		return isHome && entry.section === section ? 'location' : undefined;
	}

	// Highlight the section crossing the middle of the viewport.
	$effect(() => {
		section = '';
		if (!isHome) return;
		const observer = new IntersectionObserver(
			(changes) => {
				for (const { isIntersecting, target } of changes) {
					if (isIntersecting) section = target.id;
					else if (section === target.id) section = '';
				}
			},
			{ rootMargin: '-45% 0px -55% 0px' }
		);
		for (const { section: id } of entries) {
			const element = document.getElementById(id);
			if (element) observer.observe(element);
		}
		return () => observer.disconnect();
	});

	let lastY = 0;
	function onscroll() {
		const y = window.scrollY;
		scrolled = y > 8;
		// Ignore jitter; hide only on the way down, once past the hero's first screen.
		if (Math.abs(y - lastY) < 8) return;
		tucked = y > lastY && y > 480;
		lastY = y;
	}

	/** Menu arrows point to where each section is from here, like a real sign. */
	function openMenu() {
		directions = Object.fromEntries(
			entries.map(({ key, section: id }) => {
				const box = isHome ? document.getElementById(id)?.getBoundingClientRect() : undefined;
				if (!box) return [key, 'right'];
				if (box.top > window.innerHeight / 2) return [key, 'down'];
				return [key, box.bottom < window.innerHeight / 2 ? 'up' : 'right'];
			})
		);
		menu.showModal();
	}

	afterNavigate(() => {
		menu?.close();
		tucked = false;
	});
</script>

<svelte:window {onscroll} />

<header class:tucked class:scrolled>
	<nav class="wrap bar" aria-label={$t.a11y.primaryNav}>
		<a href="/" class="brand">
			<b class="on-sign" aria-hidden="true">VF</b>
			<span>Vitor Figueredo</span>
		</a>

		<ul class="links">
			{#each entries as entry (entry.key)}
				<li>
					<a href={entry.href} aria-current={currentOf(entry)}>
						<span class="link-quiet" aria-current={currentOf(entry)}>{$t.nav[entry.key]}</span>
					</a>
				</li>
			{/each}
		</ul>

		<div class="tools">
			<LangToggle />
			<span class="theme"><ThemeToggle /></span>
			<a href={resumeHref} target="_blank" rel="noopener" class="btn sm resume">
				{$t.nav.resume}
				<Arrow dir="down" />
			</a>
			<button type="button" class="btn sm menu-button" aria-haspopup="dialog" onclick={openMenu}>
				{$t.nav.menu}
			</button>
		</div>
	</nav>
</header>

<dialog
	bind:this={menu}
	aria-label={$t.a11y.primaryNav}
	onclick={(event) => event.target === menu && menu.close()}
>
	<div class="sheet">
		<nav class="plate on-sign" aria-label={$t.a11y.primaryNav}>
			<div class="inner">
				{#each entries as entry (entry.key)}
					<Destination
						href={entry.href}
						dir={directions[entry.key]}
						title={$t.nav[entry.key]}
						current={currentOf(entry)}
						onclick={() => menu.close()}
					/>
				{/each}
			</div>
		</nav>
		<div class="actions">
			<span class="theme-row"><ThemeToggle labelled /></span>
			<a href={resumeHref} target="_blank" rel="noopener" class="btn">
				{$t.nav.resume}
				<Arrow dir="down" />
			</a>
			<button type="button" class="btn primary" onclick={() => menu.close()}>{$t.nav.close}</button>
		</div>
	</div>
</dialog>

<style>
	header {
		position: sticky;
		top: 0;
		z-index: var(--z-header);
		background: var(--color-bg);
		border-bottom: var(--border) solid transparent;
		transition:
			translate var(--dur-layout) var(--ease-out),
			border-color var(--dur-hover) ease-out;
		view-transition-name: site-header;
	}
	.scrolled {
		border-color: var(--color-ink);
	}
	.tucked:not(:focus-within) {
		translate: 0 -100%;
	}
	.bar {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-4);
		height: var(--header-h);
	}
	.brand {
		display: flex;
		align-items: center;
		gap: var(--space-3);
		min-height: 2.75rem;
		font-weight: var(--weight-bold);
		letter-spacing: -0.01em;
		white-space: nowrap;
	}
	.brand b {
		display: grid;
		place-items: center;
		width: 2.625rem;
		height: 2rem;
		border-radius: var(--radius-sm);
		box-shadow:
			inset 0 0 0 2px var(--color-sign),
			inset 0 0 0 3.5px var(--color-on-sign);
		font-size: var(--text-label);
	}
	.links {
		display: none;
		gap: var(--space-1);
	}
	.links a {
		display: flex;
		align-items: center;
		min-height: 2.75rem;
		padding-inline: var(--space-3);
		font-size: 1rem;
	}
	.tools {
		display: flex;
		align-items: center;
		gap: var(--space-1);
	}
	.resume {
		display: none;
		margin-left: var(--space-2);
	}
	.menu-button {
		margin-left: var(--space-1);
	}
	/* Narrow phones: the theme switch moves into the menu. */
	@media (max-width: 26.99rem) {
		.theme {
			display: none;
		}
	}
	@media (max-width: 20.99rem) {
		.brand span {
			position: absolute;
			clip-path: inset(50%);
			width: 1px;
			height: 1px;
			overflow: hidden;
		}
	}
	@media (min-width: 62rem) {
		.links,
		.resume {
			display: flex;
		}
		.menu-button {
			display: none;
		}
	}

	dialog {
		position: fixed;
		inset: auto 0 0;
		width: 100%;
		max-width: none;
		max-height: 100dvh;
		margin: 0;
		overflow-y: auto;
		overscroll-behavior: contain;
		background: var(--color-bg);
		color: inherit;
		/* Rises from the bottom, where the thumb is. */
		translate: 0 100%;
		transition:
			translate var(--dur-layout) var(--ease-out),
			display var(--dur-layout) allow-discrete,
			overlay var(--dur-layout) allow-discrete;
	}
	dialog[open] {
		translate: 0 0;
	}
	dialog::backdrop {
		background: rgb(10 14 12 / 0.6);
		opacity: 0;
		transition:
			opacity var(--dur-ui) ease-out,
			display var(--dur-ui) allow-discrete,
			overlay var(--dur-ui) allow-discrete;
	}
	dialog[open]::backdrop {
		opacity: 1;
	}
	@starting-style {
		dialog[open] {
			translate: 0 100%;
		}
		dialog[open]::backdrop {
			opacity: 0;
		}
	}
	:global(html:has(dialog[open])) {
		overflow: hidden;
	}
	.sheet {
		display: grid;
		gap: var(--space-3);
		max-width: 40rem;
		margin-inline: auto;
		padding: var(--space-4) var(--gutter) max(var(--space-4), env(safe-area-inset-bottom));
	}
	.actions {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: var(--space-2);
	}
	.theme-row {
		display: grid;
	}
	.actions .primary {
		grid-column: 1 / -1;
	}
	@media (max-width: 22.49rem) {
		.actions :global(.btn) {
			padding-inline: var(--space-3);
		}
	}
</style>
