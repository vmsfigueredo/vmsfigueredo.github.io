<script>
	import { onMount } from 'svelte';

	/** @type {{ items: Array<{ id: string, text: string, level: number }>, title: string }} */
	let { items, title } = $props();

	let active = $state('');

	onMount(() => {
		const headings = items
			.map((item) => document.getElementById(item.id))
			.filter((element) => element !== null);
		if (headings.length === 0) return;

		const observer = new IntersectionObserver(
			(entries) => {
				const visible = entries
					.filter((entry) => entry.isIntersecting)
					.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
				if (visible[0]) active = visible[0].target.id;
			},
			{ rootMargin: '-90px 0px -65% 0px' }
		);
		for (const heading of headings) observer.observe(heading);

		return () => observer.disconnect();
	});
</script>

<nav aria-label={title}>
	<p class="label">{title}</p>
	<ul>
		{#each items as item (item.id)}
			<li>
				<a
					href="#{item.id}"
					class="small"
					class:sub={item.level > 2}
					aria-current={active === item.id ? 'location' : undefined}
				>
					{item.text}
				</a>
			</li>
		{/each}
	</ul>
</nav>

<style>
	p {
		margin-bottom: var(--space-3);
	}
	a {
		position: relative;
		display: flex;
		align-items: center;
		min-height: 2.25rem;
		padding: 0.375rem 0 0.375rem 1.25rem;
		line-height: 1.3;
		color: var(--color-muted);
		transition: color var(--dur-hover) ease-out;
	}
	/* The same road as the career timeline; the current stretch turns green. */
	a::before,
	a::after {
		content: '';
		position: absolute;
		inset: 0 auto 0 0;
		width: 6px;
		background: var(--color-rule);
	}
	a::after {
		background: var(--c-figure);
		transform: scaleY(0);
		transition: transform var(--dur-ui) var(--ease-out);
	}
	.sub {
		padding-left: 2rem;
	}
	a[aria-current] {
		color: var(--color-ink);
	}
	a[aria-current]::after {
		transform: none;
	}
	@media (hover: hover) {
		a:hover {
			color: var(--color-ink);
		}
	}
</style>
