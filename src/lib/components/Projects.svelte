<script>
	import { onMount } from 'svelte';
	import { reveal } from '$lib/actions/reveal.js';
	import { TROCO_STORE_URL, join, projects, sigebra } from '$lib/data.js';
	import { t, locale } from '$lib/i18n/index.js';
	import Arrow from './Arrow.svelte';
	import ProjectDetails from './ProjectDetails.svelte';
	import SearchRace from './SearchRace.svelte';
	import SectionHeading from './SectionHeading.svelte';

	const shots = ['02-resumo', '04-transacoes', '06-carteira'];

	/** Arriving from the hero sign opens that project's details. */
	function openTarget() {
		const target = /^#p-[a-z]+$/.test(location.hash) && document.querySelector(location.hash);
		const details = target && target.querySelector('details');
		if (details) details.open = true;
	}
	onMount(openTarget);
</script>

<svelte:window onhashchange={openTarget} />

{#snippet facts(/** @type {import('$lib/data.js').Project} */ project)}
	<div class="facts">
		<h3 class="h3">{project.name[$locale]}</h3>
		<p class="small muted">{project.meta[$locale]}</p>
		<p class="plain">{project.plain[$locale]}</p>
		<p class="small muted">
			<span class="sr-only">{$t.projects.stackLabel}: </span>{project.stack.join(' · ')}
		</p>
		<ProjectDetails {project} />
	</div>
{/snippet}

{#snippet stat(/** @type {import('$lib/data.js').Project} */ project)}
	<p class="stat">
		<strong class="num">{project.stat.value[$locale]}</strong>
		<span class="small muted">{project.stat.label[$locale]}</span>
	</p>
{/snippet}

<section id="projects" class="section" aria-labelledby="projects-title">
	<div class="wrap">
		<SectionHeading id="projects-title" title={$t.projects.title} lead={$t.projects.lead} />

		<article id="p-join" class="lead-project rule" use:reveal>
			{@render stat(join)}
			{@render facts(join)}
			<div class="race"><SearchRace /></div>
		</article>

		<article id="p-sigebra" class="evidence rule" use:reveal>
			<figure>
				<div class="plate on-sign" data-reveal="mask" use:reveal>
					<img
						class="inner"
						src="/projects/sigebra-ava.webp"
						srcset="/projects/sigebra-ava-720.webp 720w, /projects/sigebra-ava.webp 1200w"
						sizes="(min-width: 62rem) 44rem, 92vw"
						width="1200"
						height="843"
						loading="lazy"
						decoding="async"
						alt={$t.projects.sigebraAlt}
					/>
				</div>
				<figcaption class="small muted">{$t.projects.sigebraCaption}</figcaption>
			</figure>
			<div class="beside">
				{@render stat(sigebra)}
				{@render facts(sigebra)}
			</div>
		</article>

		{#each projects as project (project.id)}
			<article id="p-{project.id}" class="row rule" use:reveal>
				{@render stat(project)}
				{@render facts(project)}
			</article>
		{/each}

		<article id="p-troco" class="troco plate on-route">
			<div class="inner">
				<div class="troco-text">
					<p class="label">{$t.projects.troco.label}</p>
					<h3 class="h2">Troco</h3>
					<p class="lead">{$t.projects.troco.text}</p>
					<a class="btn primary" href={TROCO_STORE_URL[$locale]} target="_blank" rel="noopener noreferrer">
						{$t.projects.troco.store}<Arrow dir="up-right" />
					</a>
				</div>
				<!-- Scrolls sideways on phones, so it needs to be reachable by keyboard. -->
				<!-- svelte-ignore a11y_no_noninteractive_tabindex -->
				<div
					class="shots"
					role="group"
					aria-label={$t.projects.troco.shotsLabel}
					tabindex="0"
					data-reveal="rise"
					use:reveal
				>
					{#each shots as shot, index (shot)}
						<img
							src="/troco/screenshots/{$locale}/{shot}.webp"
							width="720"
							height="1565"
							loading="lazy"
							decoding="async"
							alt="Troco: {$t.projects.troco.shots[index]}"
						/>
					{/each}
				</div>
			</div>
		</article>
	</div>
</section>

<style>
	section {
		background: var(--color-surface);
	}
	.muted {
		color: var(--color-muted);
	}
	.facts {
		display: grid;
		justify-items: start;
		align-content: start;
		gap: var(--space-2);
	}
	.plain {
		max-width: var(--measure);
		margin-block: var(--space-2);
		text-wrap: pretty;
	}
	.stat strong {
		display: block;
		font-size: clamp(2.5rem, 2rem + 1.8vw, 3.5rem);
		line-height: 1;
		letter-spacing: -0.02em;
		color: var(--c-figure);
		white-space: nowrap;
	}
	.stat span {
		display: block;
		margin-top: var(--space-2);
	}

	/* 1. The strongest proof gets the page's largest number. */
	.lead-project {
		--rule-w: 2px;
		--rule-color: var(--color-ink);
		display: grid;
		gap: var(--space-6) var(--gap);
		padding-block: clamp(1.5rem, 3vw, 2.5rem) var(--section);
	}
	.lead-project .stat strong {
		font-size: clamp(7rem, 23vw, 17rem);
		line-height: 0.8;
		letter-spacing: -0.03em;
		margin-left: -0.04em;
		padding-top: 0.06em;
	}
	.lead-project .stat span {
		margin-top: var(--space-5);
	}

	/* 2. The product you can see. */
	.evidence {
		display: grid;
		gap: var(--space-6) var(--gap);
		padding-block: clamp(2rem, 4vw, 3.5rem) var(--section);
	}
	.evidence img {
		display: block;
		width: 100%;
		height: auto;
		background: #fff;
	}
	.evidence figcaption {
		margin-top: var(--space-3);
	}
	.beside {
		display: grid;
		align-content: start;
		gap: var(--space-5);
	}

	/* 3. The rest, as a compact index. */
	.row {
		display: grid;
		gap: var(--space-4) var(--gap);
		padding-block: var(--space-6);
	}

	/* 4. His own app, on its own plate. */
	.troco {
		margin-top: var(--section);
	}
	.troco > .inner {
		display: grid;
		gap: var(--space-6) var(--gap);
		overflow: hidden;
		padding-top: clamp(1.5rem, 4vw, 3.5rem);
	}
	.troco-text {
		display: grid;
		justify-items: start;
		align-content: start;
		gap: var(--space-4);
		padding-inline: clamp(1.25rem, 4vw, 3.5rem);
	}
	.troco-text .label {
		color: var(--tone-muted);
	}
	.shots {
		display: flex;
		gap: var(--space-4);
		overflow-x: auto;
		scroll-snap-type: x proximity;
		scroll-padding-inline: clamp(1.25rem, 4vw, 3.5rem);
		padding: 0 clamp(1.25rem, 4vw, 3.5rem) clamp(1.5rem, 4vw, 3.5rem);
		overscroll-behavior-x: contain;
	}
	.shots:focus-visible {
		outline-offset: -6px;
	}
	.shots img {
		flex: none;
		width: min(60vw, 14rem);
		height: auto;
		border-radius: 1.25rem;
		scroll-snap-align: start;
	}

	@media (min-width: 40rem) {
		.row {
			grid-template-columns: 14.5rem minmax(0, 1fr);
		}
		/* From here the three screens fit side by side. */
		.shots {
			overflow: visible;
		}
		.shots img {
			flex: 1 1 0;
			width: 0;
			min-width: 0;
		}
	}
	@media (min-width: 62rem) {
		.lead-project {
			grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
		}
		.race {
			grid-column: 1 / -1;
		}
		.evidence {
			grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
		}
		.row {
			grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
		}
		.troco > .inner {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		}
		.troco-text {
			padding-right: 0;
			padding-bottom: clamp(1.5rem, 4vw, 3.5rem);
			align-content: end;
		}
		.shots {
			padding-left: 0;
		}
	}
</style>
