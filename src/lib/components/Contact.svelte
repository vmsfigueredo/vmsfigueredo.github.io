<script>
	import { onDestroy } from 'svelte';
	import { reveal } from '$lib/actions/reveal.js';
	import { contact } from '$lib/data.js';
	import { t, locale } from '$lib/i18n/index.js';
	import Destination from './Destination.svelte';

	/** @type {'idle' | 'copied' | 'failed'} */
	let status = $state('idle');
	/** @type {ReturnType<typeof setTimeout> | undefined} */
	let timer;
	onDestroy(() => clearTimeout(timer));

	async function copyEmail() {
		clearTimeout(timer);
		try {
			await navigator.clipboard.writeText(contact.email);
			status = 'copied';
		} catch {
			status = 'failed';
		}
		timer = setTimeout(() => (status = 'idle'), 2400);
	}

	const message = $derived(
		{ idle: '', copied: $t.contact.copied, failed: $t.contact.copyFailed }[status]
	);
</script>

<section id="contact" aria-labelledby="contact-title">
	<div class="wrap">
		<div class="plate on-sign">
			<div class="inner">
				<div class="photo" data-reveal="mask" use:reveal={{ threshold: 0.3 }}>
					<img
						src="/vitor.webp"
						srcset="/vitor-480.webp 480w, /vitor.webp 800w"
						sizes="(min-width: 44rem) 28rem, 92vw"
						width="800"
						height="1000"
						loading="lazy"
						decoding="async"
						alt="Vitor Figueredo"
					/>
				</div>

				<div class="talk">
					<h2 id="contact-title" class="h2">{$t.contact.title}</h2>
					<p class="lead">{$t.contact.lead}</p>
					<div class="email">
						<a href="mailto:{contact.email}"><span class="link-quiet">{contact.email}</span></a>
						<button type="button" class="btn primary copy" onclick={copyEmail}>
							<!-- Both labels share one cell, so the button never changes width. -->
							<span class:out={status !== 'idle'}>{$t.contact.copy}</span>
							<span class="done" class:out={status === 'idle'} aria-hidden="true">
								{message || $t.contact.copied}
								{#if status !== 'failed'}
									<svg viewBox="0 0 28 28"><path d="m4 15 7 7L24 7" pathLength="1" /></svg>
								{/if}
							</span>
						</button>
						<span class="sr-only" role="status">{message}</span>
					</div>
				</div>

				<div class="ways">
					<Destination
						href={contact.whatsapp}
						dir="up-right"
						title={$t.contact.whatsapp}
						note={contact.phone}
						external
					/>
					<Destination
						href={contact.linkedin}
						dir="up-right"
						title={$t.contact.linkedin}
						note="in/vmsfigueredo"
						external
					/>
					<Destination
						href={encodeURI(contact.resume[$locale])}
						dir="down"
						title={$t.contact.resume}
						note={$t.contact.resumeNote}
						external
					/>
				</div>
			</div>
		</div>
	</div>
</section>

<style>
	section {
		padding-block: var(--section) 0;
	}
	.inner {
		display: grid;
		overflow: hidden;
	}
	.photo img {
		display: block;
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: 50% 20%;
	}
	.photo {
		aspect-ratio: 5 / 4;
	}
	.talk {
		display: grid;
		align-content: center;
		gap: var(--space-4);
		padding: clamp(1.25rem, 4vw, 3.5rem);
		border-block: var(--border) solid var(--on-tone);
	}
	.talk .lead {
		max-width: 32rem;
		color: var(--tone-muted);
	}
	.email {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: var(--space-4) var(--space-5);
		margin-top: var(--space-3);
	}
	.email a {
		display: flex;
		align-items: center;
		min-height: 2.75rem;
		font-size: clamp(1.375rem, 0.9rem + 2vw, 2.25rem);
		font-weight: var(--weight-bold);
		letter-spacing: var(--tracking-heading);
		line-height: 1.2;
	}
	.copy {
		display: inline-grid;
		overflow: hidden;
	}
	.copy > span {
		grid-area: 1 / 1;
		transition:
			translate var(--dur-ui) var(--ease-out),
			opacity var(--dur-hover) ease-out;
	}
	.copy .out {
		opacity: 0;
		translate: 0 -100%;
	}
	.copy .done.out {
		translate: 0 100%;
	}
	.done {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: var(--space-2);
	}
	.done svg {
		width: 1.125rem;
		height: 1.125rem;
		fill: none;
		stroke: currentColor;
		stroke-width: 3.5;
		stroke-dasharray: 1;
		stroke-dashoffset: 0;
		transition: stroke-dashoffset var(--dur-layout) var(--ease-out) 80ms;
	}
	.done.out svg {
		stroke-dashoffset: 1;
	}
	@media (min-width: 44rem) {
		.inner {
			grid-template-columns: minmax(0, 4fr) minmax(0, 8fr);
		}
		.ways {
			grid-column: 1 / -1;
		}
		.photo {
			aspect-ratio: auto;
			border-bottom: var(--border) solid var(--on-tone);
			border-right: var(--border) solid var(--on-tone);
			/* The text decides the height; the photo fills it. */
			position: relative;
		}
		.photo img {
			position: absolute;
			inset: 0;
		}
		.talk {
			border-top: 0;
		}
	}
	@media (min-width: 62rem) {
		.photo {
			grid-row: 1 / 3;
			border-bottom: 0;
		}
		.ways {
			grid-column: auto;
		}
	}
	@media (min-width: 76rem) {
		.ways {
			display: grid;
			grid-template-columns: repeat(3, auto);
		}
		.ways > :global(.dest + .dest) {
			border-top: 0;
			border-left: var(--border) solid var(--on-tone);
		}
	}
</style>
