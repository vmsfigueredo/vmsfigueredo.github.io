<script>
	import { page } from '$app/state';
	import Destination from '$lib/components/Destination.svelte';
	import { t } from '$lib/i18n/index.js';
</script>

<svelte:head>
	<title>{page.status} — Vitor Figueredo</title>
	<meta name="robots" content="noindex" />
</svelte:head>

<section class="wrap">
	<div class="plate on-sign">
		<div class="inner">
			<div class="message">
				<p class="code num">{page.status}</p>
				<h1 class="h3">{page.status === 404 ? $t.errors.notFound : $t.errors.generic}</h1>
				<p>{$t.errors.lead}</p>
			</div>
			<Destination href="/" dir="left" title={$t.errors.home} note={$t.errors.homeNote} />
			<Destination href="/blog/" title={$t.errors.blog} note={$t.errors.blogNote} />
		</div>
	</div>
</section>

<style>
	section {
		max-width: 46rem;
		padding-block: clamp(2rem, 8vh, 6rem);
	}
	.message {
		display: grid;
		gap: var(--space-2);
		padding: clamp(1.25rem, 4vw, 2.5rem) clamp(0.875rem, 2vw, 1.5rem);
		border-bottom: var(--border) solid var(--on-tone);
	}
	.message > p:last-child {
		color: var(--tone-muted);
	}
	.code {
		font-size: var(--text-display);
		font-weight: var(--weight-bold);
		line-height: 0.9;
		letter-spacing: var(--tracking-display);
	}
</style>
