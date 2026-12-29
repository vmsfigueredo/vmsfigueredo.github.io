<script>
	import { reveal } from '$lib/actions/reveal.js';
	import { t } from '$lib/i18n/index.js';
</script>

<section id="about" class="section on-sign" aria-labelledby="about-title">
	<div class="wrap grid">
		<div class="statement">
			<h2 id="about-title" class="h2">{$t.services.title}</h2>
			<p class="lead">{$t.services.lead}</p>
		</div>
		<ul>
			{#each $t.services.items as item, index (index)}
				<li class="rule" use:reveal={{ delay: index * 70 }}>
					<h3 class="h3">{item.title}</h3>
					<p>{item.text}</p>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	.grid {
		display: grid;
		gap: var(--space-7) var(--gap);
	}
	.statement {
		display: grid;
		align-content: space-between;
		gap: var(--space-5);
	}
	.lead {
		max-width: 26rem;
		color: var(--tone-muted);
	}
	li {
		--rule-w: 2px;
		--rule-color: var(--on-tone);
		display: grid;
		gap: var(--space-2) var(--gap);
		padding-block: var(--space-5) var(--space-6);
	}
	li:last-child {
		padding-bottom: 0;
	}
	li p {
		max-width: 32rem;
		text-wrap: pretty;
	}
	@media (min-width: 62rem) {
		.grid {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		}
		li {
			padding-bottom: var(--space-7);
		}
	}
</style>
