<script>
	import { latestPosts } from '$lib/blog/format.js';
	import { t, locale } from '$lib/i18n/index.js';
	import Arrow from './Arrow.svelte';
	import PostRow from './PostRow.svelte';
	import SectionHeading from './SectionHeading.svelte';

	/** @type {{ posts: import('$lib/blog/format.js').PostSummary[] }} */
	let { posts } = $props();

	const latest = $derived(latestPosts(posts, $locale, 3));
</script>

{#if latest.length}
	<section id="writing" class="section" aria-labelledby="writing-title">
		<div class="wrap">
			<SectionHeading id="writing-title" title={$t.writing.title} lead={$t.writing.lead} />
			{#each latest as post (post.url)}
				<PostRow {post} />
			{/each}
			<a href="/blog/" class="btn all">{$t.writing.all}<Arrow /></a>
		</div>
	</section>
{/if}

<style>
	section {
		background: var(--color-surface);
	}
	.all {
		margin-top: var(--space-5);
	}
</style>
