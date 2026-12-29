<script>
	/** @type {{ title: string, lead?: string, id?: string }} */
	let { title, lead, id } = $props();
</script>

<div class="heading">
	<h2 {id} class="h2">{title}</h2>
	{#if lead}<p>{lead}</p>{/if}
</div>

<style>
	.heading {
		display: grid;
		gap: var(--space-4) var(--gap);
		margin-bottom: clamp(2rem, 4vw, 3.5rem);
	}
	p {
		max-width: 26rem;
		color: var(--color-muted);
		text-wrap: pretty;
	}
	@media (min-width: 62rem) {
		.heading {
			grid-template-columns: minmax(0, 7fr) minmax(0, 5fr);
			align-items: end;
		}
		p {
			/* Sits on the title's baseline. */
			padding-bottom: 0.4em;
		}
	}
</style>
