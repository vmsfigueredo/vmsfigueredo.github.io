<script>
	import { t } from '$lib/i18n/index.js';

	const year = new Date().getFullYear();
</script>

<footer class="wrap small">
	<p>© {year} Vitor Figueredo · {$t.footer.location}</p>
	<a href="/feed.xml"><span class="link-quiet">RSS</span></a>
</footer>

<style>
	footer {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: var(--space-1) var(--space-5);
		padding-block: var(--space-5);
		color: var(--color-muted);
	}
	a {
		display: grid;
		place-items: center;
		min-width: 2.75rem;
		min-height: 2.75rem;
		margin-inline: calc(var(--space-2) * -1);
	}
</style>
