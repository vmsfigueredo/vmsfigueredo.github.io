<script>
	import { contact, education, experience } from '$lib/data.js';
	import { t, locale } from '$lib/i18n/index.js';
	import Arrow from './Arrow.svelte';

	/**
	 * Marks the stops above the reading line (60% down the viewport, the same line the
	 * road's fill follows in CSS). Without JavaScript, or where the browser cannot tie the
	 * fill to the scroll, the whole road reads as travelled.
	 *
	 * @param {HTMLElement} list
	 */
	function road(list) {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (!CSS.supports('animation-timeline: view()')) return;
		const observer = new IntersectionObserver(
			(entries) => {
				for (const { target, isIntersecting, boundingClientRect } of entries) {
					target.toggleAttribute('data-ahead', !isIntersecting && boundingClientRect.top > 0);
				}
			},
			{ rootMargin: '0px 0px -40% 0px' }
		);
		for (const marker of list.querySelectorAll('.km')) observer.observe(marker);
		return { destroy: () => observer.disconnect() };
	}
</script>

<section id="experience" class="section" aria-labelledby="experience-title">
	<div class="wrap grid">
		<h2 id="experience-title" class="h2">{$t.experience.title}</h2>

		<div class="career">
			<ol use:road>
				{#each experience as stop (stop.year)}
					<li>
						<span class="km label num" aria-hidden="true">{stop.year}</span>
						<div>
							<h3 class="h3">{stop.role[$locale]}</h3>
							<p class="small muted">{stop.place[$locale]} · <span class="num">{stop.period[$locale]}</span></p>
							<p class="blurb">{stop.blurb[$locale]}</p>
						</div>
					</li>
				{/each}
			</ol>
		</div>

		<div class="aside">
			<div>
				<h3 class="label">{$t.experience.eduTitle}</h3>
				<ul>
					{#each education as item (item.school)}
						<li class="rule">
							<b>{item.degree[$locale]}</b>
							<span class="small muted num">{item.school} · {item.year}</span>
						</li>
					{/each}
				</ul>
			</div>
			<div>
				<h3 class="label">{$t.experience.langTitle}</h3>
				<p class="rule languages">{$t.languages.join(' · ')}</p>
			</div>
			<a class="more" href={contact.linkedin} target="_blank" rel="noopener noreferrer">
				<span class="link">{$t.experience.linkedin}</span><Arrow dir="up-right" />
			</a>
		</div>
	</div>
</section>

<style>
	.grid {
		display: grid;
		gap: clamp(2rem, 4vw, 3.5rem) var(--gap);
	}
	.muted {
		color: var(--color-muted);
	}
	ol {
		--km-w: 4rem;
		position: relative;
		display: grid;
		gap: clamp(2.25rem, 4vw, 3.5rem);
		padding-bottom: var(--space-6);
	}
	/* The road: unpaved ahead, green once travelled. */
	ol::before,
	ol::after {
		content: '';
		position: absolute;
		inset: 0.5rem auto 0 calc(var(--km-w) / 2 - 4px);
		width: 8px;
		background: var(--color-rule);
	}
	/* `figure`, not `sign`: the plate green is too close to the road in the dark theme. */
	ol::after {
		background: var(--c-figure);
		transform-origin: top;
	}
	@supports (animation-timeline: view()) {
		@media (prefers-reduced-motion: no-preference) {
			ol::after {
				animation: travel linear both;
				animation-timeline: view(block 0% 40%);
				animation-range: entry-crossing 0% entry-crossing 100%;
			}
		}
	}
	@keyframes travel {
		from {
			transform: scaleY(0);
		}
	}
	ol > li {
		position: relative;
		z-index: 1;
		display: grid;
		grid-template-columns: var(--km-w) minmax(0, 1fr);
		gap: clamp(1rem, 2.5vw, 2rem);
		align-items: start;
	}
	.km {
		display: grid;
		place-items: center;
		height: 2.25rem;
		border-radius: var(--radius-sm);
		background: var(--color-sign);
		color: var(--color-on-sign);
		box-shadow:
			inset 0 0 0 2px var(--color-sign),
			inset 0 0 0 4px var(--color-on-sign),
			0 0 0 6px var(--color-bg);
		font-size: var(--text-small);
		transition:
			background-color var(--dur-ui) ease-out,
			color var(--dur-ui) ease-out,
			box-shadow var(--dur-ui) ease-out;
	}
	.km:global([data-ahead]) {
		background: var(--color-bg);
		color: var(--color-muted);
		box-shadow:
			inset 0 0 0 2px var(--color-bg),
			inset 0 0 0 4px var(--color-rule),
			0 0 0 6px var(--color-bg);
	}
	.blurb {
		max-width: var(--measure);
		margin-top: var(--space-2);
		text-wrap: pretty;
	}

	.aside {
		display: grid;
		align-content: start;
		gap: var(--space-6);
	}
	.num {
		white-space: nowrap;
	}
	.aside .label {
		font-size: 1.0625rem;
		margin-bottom: var(--space-3);
	}
	.aside li,
	.languages {
		--rule-color: var(--color-ink);
		padding-block: var(--space-3) var(--space-4);
	}
	.aside b,
	.aside span.small {
		display: block;
	}
	.aside b {
		line-height: 1.3;
	}
	.more {
		display: inline-flex;
		align-items: center;
		justify-self: start;
		gap: var(--space-3);
		min-height: 2.75rem;
	}
	@media (min-width: 40rem) and (max-width: 61.99rem) {
		.aside {
			grid-template-columns: 1fr 1fr;
		}
	}
	@media (min-width: 62rem) {
		.grid {
			grid-template-columns: minmax(0, 8fr) minmax(0, 4fr);
		}
		h2 {
			grid-column: 1 / -1;
		}
		.aside {
			position: sticky;
			top: calc(var(--header-h) + var(--space-5));
			align-self: start;
		}
	}
</style>
