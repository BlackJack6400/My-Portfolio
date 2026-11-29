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
				<span class="mono ds-title">TOKENS / SEMANTIC · WCAG AA/AAA</span>
				<span class="ds-pill">138 Variables</span>
			</div>
			<div class="ds-grid">
				<div class="token-row">
					<span class="swatch" style="background: #1d4ed8"></span>
					<div class="token-meta">
						<span class="mono token-name">color.brand.primary</span>
						<span class="token-val">#1D4ED8 · 7.1:1 AAA</span>
					</div>
				</div>
				<div class="token-row">
					<span class="swatch" style="background: #0f172a"></span>
					<div class="token-meta">
						<span class="mono token-name">color.ink.primary</span>
						<span class="token-val">#0F172A · 16.4:1 AAA</span>
					</div>
				</div>
				<div class="token-row">
					<span class="swatch" style="background: #047857"></span>
					<div class="token-meta">
						<span class="mono token-name">color.status.pass</span>
						<span class="token-val">#047857 · 5.4:1 AA</span>
					</div>
				</div>
				<div class="token-row">
					<span class="swatch swatch-split"></span>
					<div class="token-meta">
						<span class="mono token-name">mode.surface.canvas</span>
						<span class="token-val">Light / Dark Parity</span>
					</div>
				</div>
			</div>
			<div class="ds-components">
				<span class="comp-chip comp-active">Button · Primary</span>
				<span class="comp-chip">Input · Validated</span>
				<span class="comp-chip">Modal · Accessible</span>
			</div>
		</div>
	{:else if type === 'scheduler'}
		<div class="sched-board">
			<div class="sched-topbar">
				<span class="mono sched-label">STICKY FILTERS · 1-WEEK VIEW</span>
				<div class="sched-pills">
					<span>Today</span>
					<span>Next Week →</span>
				</div>
			</div>
			<div class="sched-layout">
				<div class="sched-queue">
					<span class="mono queue-hdr">UNASSIGNED (4)</span>
					<div class="wo-card wo-drag">
						<span class="mono wo-id">WO-104569</span>
						<span class="wo-name">HVAC Inspection</span>
					</div>
					<div class="wo-card">
						<span class="mono wo-id">WO-104572</span>
						<span class="wo-name">Gym Lighting</span>
					</div>
				</div>
				<div class="sched-grid">
					<div class="sched-days mono">
						<span>Tech</span>
						<span>Mon 11</span>
						<span class="day-today">Tue 12</span>
						<span>Wed 13</span>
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
						<span class="slot-block slot-alt">In Progress</span>
						<span class="slot-empty"></span>
					</div>
				</div>
			</div>
		</div>
	{:else if type === 'inspection'}
		<div class="insp-board">
			<div class="insp-topbar">
				<span class="mono insp-id">FIT-7622 · ADMIN BUILDING</span>
				<span class="offline-badge">● Offline Ready</span>
			</div>
			<div class="insp-body">
				<div class="insp-room">
					<div class="room-title">Principal’s Office — Fire & Life Safety</div>
					<div class="room-sub">Swipe to pass clean · Photo-first exception logging</div>
				</div>
				<div class="insp-actions">
					<div class="insp-btn insp-btn-primary">Camera</div>
					<div class="insp-btn">Templates</div>
					<div class="insp-btn">→ Repair Req</div>
				</div>
				<div class="insp-violation">
					<span class="vio-badge mono">NFPA 101</span>
					<span class="vio-text">Blocked Exit Sign · 2 Photos · Synced</span>
				</div>
			</div>
		</div>
	{:else if type === 'travelers'}
		<div class="trav-board">
			<div class="trav-phone">
				<div class="trav-header">
					<span class="mono trav-tag">LIVE TRIP</span>
					<span class="trav-count">4 Travelers</span>
				</div>
				<div class="trav-title">Europe Race Tour</div>
				<div class="trav-dates">Jul 6 – Jul 21 · 12 Events Planned</div>
				<div class="trav-tabs">
					<span class="trav-tab active">Agenda</span>
					<span class="trav-tab">Ideas (8)</span>
					<span class="trav-tab">Split $</span>
				</div>
				<div class="trav-event">
					<span class="mono ev-time">09:30</span>
					<span class="ev-name">Track Day · Monza Circuit</span>
				</div>
			</div>
		</div>
	{/if}
</div>

<style>
	.schematic-frame {
		width: 100%;
		min-height: 250px;
		padding: 20px;
		border-radius: 14px;
		background-color: var(--bg-subtle);
		background-image: radial-gradient(var(--grid-dot) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
		border: 1px solid var(--border-subtle);
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
	}

	.schematic-frame.compact {
		min-height: 220px;
		padding: 16px;
	}

	/* Design System Schematic */
	.ds-board {
		width: 100%;
		max-width: 440px;
		background: var(--bg-surface);
		border: 1px solid var(--border-strong);
		border-radius: 12px;
		padding: 16px;
		box-shadow: var(--shadow-md);
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.ds-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 8px;
	}

	.ds-title {
		font-size: 0.6875rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.ds-pill {
		font-size: 0.6875rem;
		font-weight: 600;
		padding: 2px 8px;
		border-radius: 999px;
		background: var(--accent-soft);
		color: var(--accent);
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
		padding: 8px;
		border-radius: 8px;
		background: var(--bg-subtle);
		border: 1px solid var(--border-subtle);
	}

	.swatch {
		width: 24px;
		height: 24px;
		border-radius: 6px;
		flex-shrink: 0;
		border: 1px solid rgba(0, 0, 0, 0.12);
	}

	.swatch-split {
		background: linear-gradient(135deg, #fafbfd 50%, #0b1120 50%);
	}

	.token-meta {
		display: flex;
		flex-direction: column;
		min-width: 0;
	}

	.token-name {
		font-size: 0.65rem;
		font-weight: 600;
		color: var(--ink-primary);
		white-space: nowrap;
		overflow: hidden;
		text-overflow: ellipsis;
	}

	.token-val {
		font-size: 0.625rem;
		color: var(--ink-muted);
	}

	.ds-components {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.comp-chip {
		font-size: 0.6875rem;
		font-weight: 500;
		padding: 4px 10px;
		border-radius: 6px;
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
		max-width: 460px;
		background: var(--bg-surface);
		border: 1px solid var(--border-strong);
		border-radius: 12px;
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
		font-size: 0.65rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.sched-pills {
		display: flex;
		gap: 4px;
	}

	.sched-pills span {
		font-size: 0.625rem;
		font-weight: 600;
		padding: 2px 7px;
		border-radius: 5px;
		background: var(--bg-subtle);
		color: var(--ink-secondary);
		border: 1px solid var(--border-subtle);
	}

	.sched-layout {
		display: grid;
		grid-template-columns: 112px 1fr;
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
		font-size: 0.6rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.wo-card {
		padding: 6px 8px;
		border-radius: 7px;
		background: var(--bg-subtle);
		border: 1px solid var(--border-subtle);
		display: flex;
		flex-direction: column;
		gap: 2px;
	}

	.wo-drag {
		border-color: var(--accent);
		background: var(--accent-soft);
	}

	.wo-id {
		font-size: 0.58rem;
		color: var(--accent);
		font-weight: 600;
	}

	.wo-name {
		font-size: 0.68rem;
		font-weight: 600;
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
		grid-template-columns: 52px repeat(3, 1fr);
		gap: 5px;
		align-items: center;
	}

	.sched-days {
		font-size: 0.6rem;
		color: var(--ink-muted);
		text-align: center;
	}

	.sched-days span:first-child {
		text-align: left;
	}

	.day-today {
		color: var(--accent);
		font-weight: 700;
	}

	.tech-name {
		font-size: 0.68rem;
		font-weight: 600;
		color: var(--ink-primary);
	}

	.slot-block {
		font-size: 0.6rem;
		font-weight: 600;
		text-align: center;
		padding: 8px 4px;
		border-radius: 6px;
		background: var(--accent-soft);
		color: var(--accent);
		border: 1px solid var(--accent-border);
	}

	.slot-alt {
		background: var(--success-bg);
		color: var(--success-ink);
		border-color: var(--success-border);
	}

	.slot-drop {
		font-size: 0.58rem;
		font-weight: 600;
		text-align: center;
		padding: 8px 4px;
		border-radius: 6px;
		border: 1.5px dashed var(--accent);
		color: var(--accent);
	}

	.slot-empty {
		height: 30px;
		border-radius: 6px;
		background: var(--bg-subtle);
	}

	/* Inspection Schematic */
	.insp-board {
		width: 100%;
		max-width: 420px;
		background: var(--bg-surface);
		border: 2px solid var(--border-strong);
		border-radius: 16px;
		padding: 16px;
		box-shadow: var(--shadow-md);
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.insp-topbar {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.insp-id {
		font-size: 0.65rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.offline-badge {
		font-size: 0.65rem;
		font-weight: 600;
		padding: 2px 8px;
		border-radius: 999px;
		background: var(--success-bg);
		color: var(--success-ink);
		border: 1px solid var(--success-border);
	}

	.room-title {
		font-size: 0.875rem;
		font-weight: 700;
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
		gap: 8px;
	}

	.insp-btn {
		text-align: center;
		font-size: 0.7rem;
		font-weight: 600;
		padding: 8px 6px;
		border-radius: 8px;
		background: var(--bg-subtle);
		color: var(--ink-primary);
		border: 1px solid var(--border-strong);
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
		padding: 8px 10px;
		border-radius: 8px;
		background: var(--warn-bg);
		border: 1px solid var(--warn-border);
	}

	.vio-badge {
		font-size: 0.625rem;
		font-weight: 700;
		color: var(--warn-ink);
	}

	.vio-text {
		font-size: 0.7rem;
		font-weight: 500;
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
		max-width: 280px;
		background: var(--bg-surface);
		border: 2px solid var(--border-strong);
		border-radius: 20px;
		padding: 16px;
		box-shadow: var(--shadow-md);
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.trav-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
	}

	.trav-tag {
		font-size: 0.6rem;
		font-weight: 700;
		padding: 2px 7px;
		border-radius: 999px;
		background: var(--success-bg);
		color: var(--success-ink);
	}

	.trav-count {
		font-size: 0.68rem;
		color: var(--ink-muted);
	}

	.trav-title {
		font-size: 0.95rem;
		font-weight: 700;
		color: var(--ink-primary);
	}

	.trav-dates {
		font-size: 0.72rem;
		color: var(--ink-muted);
		margin-top: -6px;
	}

	.trav-tabs {
		display: grid;
		grid-template-columns: repeat(3, 1fr);
		gap: 4px;
		padding: 3px;
		border-radius: 8px;
		background: var(--bg-subtle);
	}

	.trav-tab {
		text-align: center;
		font-size: 0.65rem;
		font-weight: 600;
		padding: 5px 4px;
		border-radius: 6px;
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
		padding: 8px 10px;
		border-radius: 8px;
		background: var(--accent-soft);
		border: 1px solid var(--accent-border);
	}

	.ev-time {
		font-size: 0.65rem;
		font-weight: 700;
		color: var(--accent);
	}

	.ev-name {
		font-size: 0.72rem;
		font-weight: 600;
		color: var(--ink-primary);
	}

	@media (max-width: 520px) {
		.ds-grid {
			grid-template-columns: 1fr;
		}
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
