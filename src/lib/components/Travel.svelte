<script>
	import { t, locale } from '$lib/i18n/index.js';
	import { distanceKm, home, teams, travelStats } from '$lib/travel.js';

	const stats = travelStats();
	const km = $derived(new Intl.NumberFormat($locale === 'pt' ? 'pt-BR' : 'en-US'));
	const hobby = $derived(
		$t.travel.hobby
			.replace('{countries}', String(stats.countries))
			.replace('{continents}', String(stats.continents))
	);
</script>

<!-- A distance sign: how far the remote work reaches from Brasília. -->
<section id="beyond" class="on-route" aria-labelledby="beyond-title">
	<div class="wrap grid">
		<div class="text">
			<h2 id="beyond-title" class="h2">{$t.travel.title}</h2>
			<p class="lead">{$t.travel.lead}</p>
			<p class="small hobby">{hobby}</p>
		</div>
		<ul aria-label={$t.travel.signLabel}>
			{#each teams as { team, city, coords } (team)}
				<li>
					<span><b>{city}</b> <span class="small team">{team}</span></span>
					<b class="num">{km.format(distanceKm(home.coords, coords))} km</b>
				</li>
			{/each}
		</ul>
	</div>
</section>

<style>
	section {
		padding-block: clamp(3rem, 5vw, 5rem);
	}
	.grid {
		display: grid;
		gap: var(--space-6) var(--gap);
		align-items: end;
	}
	.text {
		display: grid;
		gap: var(--space-3);
	}
	.hobby {
		max-width: 30rem;
		color: var(--tone-muted);
		text-wrap: pretty;
	}
	li {
		display: flex;
		align-items: baseline;
		justify-content: space-between;
		gap: var(--space-4);
		padding-block: var(--space-3);
		border-top: var(--border) solid var(--on-tone);
	}
	li:last-child {
		border-bottom: var(--border) solid var(--on-tone);
	}
	b {
		font-size: var(--text-sign);
		line-height: var(--leading-sign);
		letter-spacing: var(--tracking-sign);
		white-space: nowrap;
	}
	.team {
		display: inline-block;
		margin-left: var(--space-2);
		color: var(--tone-muted);
	}
	@media (max-width: 39.99rem) {
		.team {
			display: block;
			margin-left: 0;
		}
	}
	@media (min-width: 62rem) {
		.grid {
			grid-template-columns: minmax(0, 5fr) minmax(0, 7fr);
		}
	}
</style>
