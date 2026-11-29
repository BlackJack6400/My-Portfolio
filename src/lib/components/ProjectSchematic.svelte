<script lang="ts">
	import type { SchematicType } from '$lib/data/projects';

	interface Props {
		type: SchematicType;
		compact?: boolean;
	}

	let { type, compact = false }: Props = $props();
</script>

<div class="schematic-frame" class:compact aria-hidden="true">
	{#if type === 'design-system'}
		<div class="ds-board">
			<div class="ds-header">
				<span class="ds-title">Semantic Tokens · WCAG AA/AAA</span>
				<span class="ds-pill">138 Variables</span>
			</div>
			<div class="ds-grid">
				<div class="token-row">
					<span class="swatch" style="background: #0288d1"></span>
					<div class="token-meta">
						<span class="token-name">Primary</span>
						<span class="token-val">#0288D1</span>
					</div>
				</div>
				<div class="token-row">
					<span class="swatch" style="background: #07485b"></span>
					<div class="token-meta">
						<span class="token-name">Deep Ink</span>
						<span class="token-val">#07485B</span>
					</div>
				</div>
				<div class="token-row">
					<span class="swatch" style="background: #dba507"></span>
					<div class="token-meta">
						<span class="token-name">Warm Gold</span>
						<span class="token-val">#DBA507</span>
					</div>
				</div>
				<div class="token-row">
					<span class="swatch" style="background: #8ec7d2"></span>
					<div class="token-meta">
						<span class="token-name">Soft Aqua</span>
						<span class="token-val">#8EC7D2</span>
					</div>
				</div>
			</div>
			<div class="ds-components">
				<span class="comp-chip comp-active">Primary Button</span>
				<span class="comp-chip">Input Field</span>
				<span class="comp-chip">Modal</span>
			</div>
		</div>
	{:else if type === 'scheduler'}
		<div class="sched-board">
			<div class="sched-topbar">
				<span class="sched-label">Sticky Filters · 1-Week View</span>
				<div class="sched-pills">
					<span>Today</span>
					<span>Next Week →</span>
				</div>
			</div>
			<div class="sched-layout">
				<div class="sched-queue">
					<span class="queue-hdr">Unassigned (4)</span>
					<div class="wo-card wo-drag">
						<span class="wo-id">WO-104569</span>
						<span class="wo-name">HVAC Check</span>
					</div>
					<div class="wo-card">
						<span class="wo-id">WO-104572</span>
						<span class="wo-name">Gym Lights</span>
					</div>
				</div>
				<div class="sched-grid">
					<div class="sched-days">
						<span>Tech</span>
						<span>Mon</span>
						<span class="day-today">Tue</span>
						<span>Wed</span>
					</div>
					<div class="sched-row">
						<span class="tech-name">R. Allen</span>
						<span class="slot-block">Assigned</span>
						<span class="slot-drop">Drop here</span>
						<span class="slot-empty"></span>
					</div>
					<div class="sched-row">
						<span class="tech-name">M. Chen</span>
						<span class="slot-empty"></span>
						<span class="slot-block slot-alt">Active</span>
						<span class="slot-empty"></span>
					</div>
				</div>
			</div>
		</div>
	{:else if type === 'inspection'}
		<div class="insp-board">
			<div class="insp-topbar">
				<span class="insp-id">Admin Building</span>
				<span class="offline-badge">● Offline Ready</span>
			</div>
			<div class="insp-body">
				<div class="insp-room">
					<div class="room-title">Principal’s Office — Fire Safety</div>
					<div class="room-sub">Swipe to pass · Photo-first violations</div>
				</div>
				<div class="insp-actions">
					<div class="insp-btn insp-btn-primary">Camera</div>
					<div class="insp-btn">Templates</div>
					<div class="insp-btn">→ Repair</div>
				</div>
				<div class="insp-violation">
					<span class="vio-badge">NFPA 101</span>
					<span class="vio-text">Blocked Exit Sign · 2 Photos</span>
				</div>
			</div>
		</div>
	{:else if type === 'travelers'}
		<div class="trav-board">
			<div class="trav-phone">
				<div class="trav-header">
					<span class="trav-tag">Live Trip</span>
					<span class="trav-count">4 Travelers</span>
				</div>
				<div class="trav-title">Europe Race Tour</div>
				<div class="trav-dates">Jul 6 – Jul 21 · 12 Events</div>
				<div class="trav-tabs">
					<span class="trav-tab active">Agenda</span>
					<span class="trav-tab">Ideas (8)</span>
					<span class="trav-tab">Split $</span>
				</div>
				<div class="trav-event">
					<span class="ev-time">09:30</span>
					<span class="ev-name">Track Day · Monza Circuit</span>
				</div>
			</div>
		</div>
	{/if}
</div>

<style>
	.schematic-frame {
		width: 100%;
		min-height: 230px;
		padding: 20px;
		border-radius: 18px;
		background: linear-gradient(145deg, var(--bg-subtle), var(--accent-soft));
		border: 1px solid var(--border-subtle);
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.schematic-frame.compact {
		min-height: 196px;
		padding: 14px;
	}

	/* Design System Schematic */
	.ds-board {
		width: 100%;
		max-width: 420px;
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: 16px;
		padding: 15px;
		box-shadow: var(--shadow-md);
		display: flex;
		flex-direction: column;
		gap: 11px;
	}

	.ds-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}

	.ds-title {
		font-size: 0.72rem;
		font-weight: 700;
		color: var(--ink-muted);
	}

	.ds-pill {
		font-size: 0.68rem;
		font-weight: 700;
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--gold-soft);
		color: var(--gold-ink);
	}

	.ds-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 8px;
	}

	.token-row {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 7px 9px;
		border-radius: 11px;
		background: var(--bg-subtle);
	}

	.swatch {
		width: 24px;
		height: 24px;
		border-radius: 50%;
		flex-shrink: 0;
		border: 2px solid var(--bg-surface);
		box-shadow: 0 1px 3px rgba(0, 0, 0, 0.14);
	}

	.token-meta {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.token-name {
		font-size: 0.7rem;
		font-weight: 700;
		color: var(--ink-primary);
		line-height: 1.2;
	}

	.token-val {
		font-size: 0.64rem;
		color: var(--ink-muted);
	}

	.ds-components {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.comp-chip {
		font-size: 0.68rem;
		font-weight: 700;
		padding: 5px 11px;
		border-radius: 999px;
		border: 1px solid var(--border-strong);
		color: var(--ink-secondary);
		background: var(--bg-canvas);
	}

	.comp-active {
		background: var(--accent);
		border-color: var(--accent);
		color: #ffffff;
	}

	/* Scheduler Schematic */
	.sched-board {
		width: 100%;
		max-width: 440px;
		background: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		border-radius: 16px;
		padding: 14px;
		box-shadow: var(--shadow-md);
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.sched-topbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}

	.sched-label {
		font-size: 0.7rem;
		font-weight: 700;
		color: var(--ink-muted);
	}

	.sched-pills {
		display: flex;
		gap: 5px;
	}

	.sched-pills span {
		font-size: 0.64rem;
		font-weight: 700;
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--bg-subtle);
		color: var(--ink-secondary);
	}

	.sched-layout {
		display: grid;
		grid-template-columns: 104px 1fr;
		gap: 10px;
	}

	.sched-queue {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding-right: 8px;
		border-right: 1px solid var(--border-subtle);
	}

	.queue-hdr {
		font-size: 0.64rem;
		font-weight: 700;
		color: var(--ink-muted);
	}

	.wo-card {
		padding: 6px 8px;
		border-radius: 10px;
		background: var(--bg-subtle);
		display: flex;
		flex-direction: column;
		gap: 1px;
	}

	.wo-drag {
		border: 1.5px solid var(--accent);
		background: var(--accent-soft);
	}

	.wo-id {
		font-size: 0.58rem;
		color: var(--accent-text);
		font-weight: 700;
	}

	.wo-name {
		font-size: 0.68rem;
		font-weight: 700;
		color: var(--ink-primary);
	}

	.sched-grid {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.sched-days,
	.sched-row {
		display: grid;
		grid-template-columns: 50px repeat(3, 1fr);
		gap: 5px;
		align-items: center;
	}

	.sched-days {
		font-size: 0.62rem;
		font-weight: 600;
		color: var(--ink-muted);
		text-align: center;
	}

	.sched-days span:first-child {
		text-align: left;
	}

	.day-today {
		color: var(--accent);
		font-weight: 800;
	}

	.tech-name {
		font-size: 0.68rem;
		font-weight: 700;
		color: var(--ink-primary);
	}

	.slot-block {
		font-size: 0.6rem;
		font-weight: 700;
		text-align: center;
		padding: 7px 4px;
		border-radius: 9px;
		background: var(--accent-soft);
		color: var(--accent-text);
		border: 1px solid var(--accent-border);
	}

	.slot-alt {
		background: var(--gold-soft);
		color: var(--gold-ink);
		border-color: var(--gold-border);
	}

	.slot-drop {
		font-size: 0.58rem;
		font-weight: 700;
		text-align: center;
		padding: 7px 4px;
		border-radius: 9px;
		border: 1.5px dashed var(--accent);
		color: var(--accent-text);
	}

	.slot-empty {
		height: 28px;
		border-radius: 9px;
		background: var(--bg-subtle);
	}

	/* Inspection Schematic */
	.insp-board {
		width: 100%;
		max-width: 400px;
		background: var(--bg-surface);
		border: 1.5px solid var(--border-strong);
		border-radius: 18px;
		padding: 15px;
		box-shadow: var(--shadow-md);
		display: flex;
		flex-direction: column;
		gap: 11px;
	}

	.insp-topbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.insp-id {
		font-size: 0.7rem;
		font-weight: 700;
		color: var(--ink-muted);
	}

	.offline-badge {
		font-size: 0.66rem;
		font-weight: 700;
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--success-bg);
		color: var(--success-ink);
		border: 1px solid var(--success-border);
	}

	.room-title {
		font-family: 'Nunito', sans-serif;
		font-size: 0.9rem;
		font-weight: 800;
		color: var(--ink-primary);
	}

	.room-sub {
		font-size: 0.72rem;
		color: var(--ink-muted);
		margin-top: 2px;
	}

	.insp-actions {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 7px;
	}

	.insp-btn {
		text-align: center;
		font-size: 0.7rem;
		font-weight: 700;
		padding: 7px 6px;
		border-radius: 999px;
		background: var(--bg-subtle);
		color: var(--ink-primary);
		border: 1px solid var(--border-subtle);
	}

	.insp-btn-primary {
		background: var(--accent);
		color: #ffffff;
		border-color: var(--accent);
	}

	.insp-violation {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 11px;
		border-radius: 11px;
		background: var(--gold-soft);
		border: 1px solid var(--gold-border);
	}

	.vio-badge {
		font-size: 0.64rem;
		font-weight: 800;
		color: var(--gold-ink);
	}

	.vio-text {
		font-size: 0.7rem;
		font-weight: 600;
		color: var(--ink-primary);
	}

	/* Travelers Schematic */
	.trav-board {
		width: 100%;
		display: flex;
		justify-content: center;
	}

	.trav-phone {
		width: 100%;
		max-width: 268px;
		background: var(--bg-surface);
		border: 1.5px solid var(--border-strong);
		border-radius: 22px;
		padding: 15px;
		box-shadow: var(--shadow-md);
		display: flex;
		flex-direction: column;
		gap: 9px;
	}

	.trav-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.trav-tag {
		font-size: 0.64rem;
		font-weight: 800;
		padding: 3px 9px;
		border-radius: 999px;
		background: var(--gold-soft);
		color: var(--gold-ink);
	}

	.trav-count {
		font-size: 0.7rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.trav-title {
		font-family: 'Nunito', sans-serif;
		font-size: 0.96rem;
		font-weight: 800;
		color: var(--ink-primary);
	}

	.trav-dates {
		font-size: 0.72rem;
		color: var(--ink-muted);
		margin-top: -5px;
	}

	.trav-tabs {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 4px;
		padding: 3px;
		border-radius: 999px;
		background: var(--bg-subtle);
	}

	.trav-tab {
		text-align: center;
		font-size: 0.66rem;
		font-weight: 700;
		padding: 5px 4px;
		border-radius: 999px;
		color: var(--ink-muted);
	}

	.trav-tab.active {
		background: var(--bg-surface);
		color: var(--ink-primary);
		box-shadow: var(--shadow-sm);
	}

	.trav-event {
		display: flex;
		align-items: center;
		gap: 8px;
		padding: 8px 11px;
		border-radius: 12px;
		background: var(--accent-soft);
		border: 1px solid var(--accent-border);
	}

	.ev-time {
		font-size: 0.68rem;
		font-weight: 800;
		color: var(--accent-text);
	}

	.ev-name {
		font-size: 0.72rem;
		font-weight: 700;
		color: var(--ink-primary);
	}

	@media (max-width: 520px) {
		.ds-grid,
		.sched-layout {
			grid-template-columns: 1fr;
		}
		.sched-queue {
			border-right: none;
			border-bottom: 1px solid var(--border-subtle);
			padding-right: 0;
			padding-bottom: 8px;
		}
	}
</style>
