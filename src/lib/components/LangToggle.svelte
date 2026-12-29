<script>
	import { goto } from '$app/navigation';
	import { page } from '$app/state';
	import { translationTarget } from '$lib/blog/format.js';
	import { t, locale } from '$lib/i18n/index.js';

	const next = $derived($locale === 'en' ? 'pt' : 'en');

	function toggle() {
		const target = next;
		locale.set(target);

		// On an article, follow the translation (or fall back to the blog index).
		const post = page.data?.post;
		if (post && post.lang !== target) goto(translationTarget(post.translations, target));
	}
</script>

<button type="button" class="tool" onclick={toggle} lang={next === 'pt' ? 'pt-BR' : 'en'} title={$t.lang.toggle}>
	<span class="link-quiet" aria-hidden="true">{next.toUpperCase()}</span>
	<span class="sr-only">{$t.lang.toggle}</span>
</button>

<style>
	.tool {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
		font-size: 1rem;
	}
</style>
