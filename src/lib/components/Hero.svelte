<script>
	import { signProjects } from '$lib/data.js';
	import { t, locale } from '$lib/i18n/index.js';
	import Arrow from './Arrow.svelte';
	import Destination from './Destination.svelte';
</script>

<section class="wrap hero" aria-labelledby="hero-title">
	<h1 id="hero-title">
		{#each $t.hero.title as line, index (index)}
			<!-- The trailing space keeps the two lines apart for screen readers and copy. -->
			<span class="line"><span style="--i: {index}">{line}{' '}</span></span>
		{/each}
	</h1>

	<div class="intro">
		<p class="lead">{$t.hero.lead}</p>
		<p class="stack">{$t.hero.stack}</p>
		<div class="ctas">
			<a class="btn primary" href="#contact">{$t.hero.ctaContact}<Arrow /></a>
			<a class="btn" href="#projects">{$t.hero.ctaProjects}<Arrow dir="down" /></a>
		</div>
		<p class="small timezone">{$t.hero.timezone}</p>
	</div>

	<nav class="signs" aria-label={$t.hero.signLabel}>
		<div class="plate on-sign">
			<div class="inner">
				{#each signProjects as project, index (project.id)}
					<Destination
						href="#p-{project.id}"
						dir={index === 0 ? 'up' : 'right'}
						title={(project.sign?.name ?? project.name)[$locale]}
						note={project.sign?.note[$locale]}
						value={project.stat.value[$locale]}
						valueNote={project.sign?.label[$locale]}
					/>
				{/each}
			</div>
		</div>
		<div class="plate on-route">
			<div class="inner">
				<Destination href="#p-troco" dir="up-right" title="Troco" note={$t.hero.trocoNote} />
			</div>
		</div>
	</nav>
</section>

<style>
	.hero {
		display: grid;
		gap: clamp(1.75rem, 4vw, 3rem) var(--gap);
		padding-block: clamp(1.5rem, 3.5vw, 3.5rem) var(--section);
	}
	h1 {
		font-size: var(--text-display);
		font-weight: var(--weight-bold);
		line-height: var(--leading-display);
		letter-spacing: var(--tracking-display);
		/* Optical: the I's side bearing would sit inside the text edge. */
		margin-left: -0.05em;
	}
	/* The Portuguese headline is eight characters longer. */
	:global(:lang(pt)) h1 {
		font-size: calc(var(--text-display) * 0.68);
	}
	.line {
		display: block;
		overflow: hidden;
		/* Room for descenders inside the mask. */
		padding-bottom: 0.16em;
		margin-bottom: -0.16em;
		white-space: nowrap;
	}
	.line > span {
		display: block;
		padding-left: 0.05em;
	}
	.intro {
		display: grid;
		align-content: start;
		gap: var(--space-5);
		max-width: 36rem;
	}
	.stack {
		font-weight: var(--weight-bold);
		text-wrap: balance;
	}
	.ctas {
		display: flex;
		flex-wrap: wrap;
		gap: var(--space-3);
	}
	@media (max-width: 30rem) {
		.ctas {
			gap: var(--space-2);
		}
		.ctas .btn {
			flex: 1 1 auto;
			gap: var(--space-2);
			padding-inline: var(--space-3);
		}
	}
	.timezone {
		max-width: 24rem;
		color: var(--color-muted);
	}
	.signs {
		display: grid;
		gap: var(--space-2);
	}

	/* One entrance: the headline rises, then the sign is lowered into place. */
	@media (prefers-reduced-motion: no-preference) {
		.line > span {
			animation: line-up var(--dur-hero) var(--ease-out) calc(var(--i) * var(--stagger)) backwards;
		}
		.signs .plate {
			animation: sign-down var(--dur-reveal) var(--ease-out) 160ms backwards;
		}
		.signs .on-route {
			animation-delay: 300ms;
		}
	}
	@keyframes line-up {
		from {
			transform: translateY(105%);
		}
	}
	@keyframes sign-down {
		from {
			clip-path: inset(0 0 100% 0 round 10px);
			translate: 0 -0.75rem;
		}
		to {
			clip-path: inset(0 0 0 0 round 10px);
		}
	}

	@media (min-width: 62rem) {
		.hero {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		}
		h1 {
			grid-column: 1 / -1;
		}
		.intro {
			padding-right: var(--space-5);
		}
	}
</style>
