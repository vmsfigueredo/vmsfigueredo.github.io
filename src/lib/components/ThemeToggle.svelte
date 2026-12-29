<script>
	import { t } from '$lib/i18n/index.js';
	import { theme, cycleTheme } from '$lib/theme/index.js';

	/** `labelled` spells the current theme out, as a full button. */
	let { labelled = false } = $props();

	const uid = $props.id();
	const label = $derived(`${$t.theme.toggle}: ${$t.theme[$theme]}`);
</script>

<!-- One disc for the three states: half (system), empty (light), full (dark). -->
<button type="button" class={labelled ? 'btn' : 'tool'} onclick={cycleTheme} aria-label={label} title={label}>
	<svg viewBox="0 0 20 20" data-theme={$theme} aria-hidden="true">
		<clipPath id={uid}><circle cx="10" cy="10" r="8" /></clipPath>
		<g clip-path="url(#{uid})"><rect x="2" y="2" width="16" height="16" /></g>
		<circle cx="10" cy="10" r="8" />
	</svg>
	{#if labelled}{$t.theme[$theme]}{/if}
</button>

<style>
	.tool {
		display: grid;
		place-items: center;
		width: 2.75rem;
		height: 2.75rem;
	}
	svg {
		width: 1.25rem;
		height: 1.25rem;
		transition: rotate var(--dur-ui) var(--ease-out);
	}
	svg > circle {
		fill: none;
		stroke: currentColor;
		stroke-width: 2;
	}
	rect {
		fill: currentColor;
		transition: translate var(--dur-ui) var(--ease-out);
	}
	[data-theme='system'] rect {
		translate: 8px 0;
	}
	[data-theme='light'] rect {
		translate: 16px 0;
	}
	@media (hover: hover) {
		button:hover svg {
			rotate: 20deg;
		}
	}
</style>
