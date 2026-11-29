<script lang="ts">
	import { base } from '$app/paths';
	import ProjectSchematic from '$lib/components/ProjectSchematic.svelte';
	import { profile } from '$lib/data/profile';
	import type { PageData } from './$types';

	let { data }: { data: PageData } = $props();
	const project = $derived(data.project);
	const prevProject = $derived(data.prevProject);
	const nextProject = $derived(data.nextProject);
</script>

<svelte:head>
	<title>{project.shortTitle} — {profile.displayName}</title>
	<meta name="description" content={project.summary} />
</svelte:head>

<article class="case-study">
	<!-- Case Study Header -->
	<header class="cs-header">
		<div class="container">
			<a href="{base}/" class="back-link mono">← All Case Studies</a>

			<div class="cs-header-top">
				<span class="tag tag-accent">{project.category}</span>
				<span class="mono cs-org">{project.organization}</span>
			</div>

			<h1 class="cs-title">{project.title}</h1>
			<p class="cs-summary">{project.summary}</p>

			<div class="meta-grid">
				<div class="meta-item">
					<span class="mono meta-label">Role</span>
					<span class="meta-value">{project.role}</span>
				</div>
				<div class="meta-item">
					<span class="mono meta-label">Timeline</span>
					<span class="meta-value">{project.timeline}</span>
				</div>
				<div class="meta-item">
					<span class="mono meta-label">Platform</span>
					<span class="meta-value">{project.platform}</span>
				</div>
				<div class="meta-item">
					<span class="mono meta-label">Focus Areas</span>
					<div class="meta-tags">
						{#each project.tags as tag}
							<span class="tag">{tag}</span>
						{/each}
					</div>
				</div>
			</div>
		</div>
	</header>

	<!-- Hero Visual + Executive Summary -->
	<section class="cs-overview">
		<div class="container">
			<div class="hero-visual-wrap">
				<ProjectSchematic type={project.schematic} />
				<p class="visual-caption mono">
					UX Architecture Preview · Swap with high-resolution product visuals or interactive prototypes
				</p>
			</div>

			<!-- TL;DR Executive Summary -->
			<div class="tldr-card" id="overview">
				<div class="tldr-header">
					<span class="eyebrow">Executive Summary · 20-Second Read</span>
				</div>
				<div class="tldr-grid">
					<div class="tldr-col">
						<h3>The Problem</h3>
						<p>{project.tldr.problem}</p>
					</div>
					<div class="tldr-col">
						<h3>The Approach</h3>
						<p>{project.tldr.approach}</p>
					</div>
					<div class="tldr-col">
						<h3>The Outcome</h3>
						<p>{project.tldr.outcome}</p>
					</div>
				</div>
			</div>

			<!-- Metrics Strip -->
			<div class="metrics-grid">
				{#each project.metrics as metric}
					<div class="metric-card" class:placeholder={metric.placeholder}>
						<span class="mono metric-label">{metric.label}</span>
						<span class="metric-value">{metric.value}</span>
						<p class="metric-detail">{metric.detail}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Main Narrative with Sticky TOC -->
	<section class="section cs-body">
		<div class="container cs-layout">
			<aside class="cs-toc" aria-label="Case study sections">
				<div class="toc-inner">
					<span class="mono toc-title">ON THIS PAGE</span>
					<nav>
						<a href="#overview">Executive Summary</a>
						{#each project.sections as section}
							<a href="#{section.id}">{section.eyebrow}</a>
						{/each}
						<a href="#artifacts">Artifacts & Screens</a>
					</nav>
				</div>
			</aside>

			<div class="cs-content">
				{#each project.sections as section}
					<section id={section.id} class="cs-section">
						<span class="eyebrow">{section.eyebrow}</span>
						<h2 class="cs-section-title">{section.title}</h2>

						{#if section.intro}
							<p class="cs-intro">{section.intro}</p>
						{/if}

						{#if section.callout}
							<div class="cs-callout">
								<span class="mono callout-label">{section.callout.label}</span>
								<p class="callout-text">{section.callout.text}</p>
							</div>
						{/if}

						{#if section.items}
							<div class="cs-items">
								{#each section.items as item}
									<div class="cs-item">
										<h3>{item.heading}</h3>
										<p>{item.body}</p>
									</div>
								{/each}
							</div>
						{/if}
					</section>
				{/each}

				<!-- Visual Artifacts Showcase -->
				<section id="artifacts" class="cs-section">
					<span class="eyebrow">Key Artifacts & Screens</span>
					<h2 class="cs-section-title">Design & UX Deliverables</h2>
					<p class="cs-intro">
						Structured slots matching your current case study showcases—ready for updated, uncropped screenshots, flows, and before/after comparisons.
					</p>

					<div class="artifacts-list">
						{#each project.artifacts as artifact, i}
							<figure class="artifact-card">
								<div class="artifact-placeholder">
									<span class="mono artifact-badge">ARTIFACT 0{i + 1} · {artifact.aspect?.toUpperCase() ?? 'WIDE'}</span>
									<div class="artifact-placeholder-title">{artifact.title}</div>
									<p class="artifact-rec">
										<strong>Recommended visual:</strong> {artifact.recommendation}
									</p>
								</div>
								<figcaption class="artifact-caption">
									<strong>{artifact.title}:</strong> {artifact.caption}
								</figcaption>
							</figure>
						{/each}
					</div>
				</section>
			</div>
		</div>
	</section>

	<!-- Next / Previous Case Study Navigation -->
	<nav class="cs-pagination" aria-label="Other case studies">
		<div class="container pagination-grid">
			<a href="{base}/projects/{prevProject.slug}" class="page-nav-card">
				<span class="mono nav-dir">← Previous Case Study</span>
				<span class="nav-title">{prevProject.shortTitle}</span>
				<span class="nav-cat">{prevProject.category}</span>
			</a>

			<a href="{base}/projects/{nextProject.slug}" class="page-nav-card next">
				<span class="mono nav-dir">Next Case Study →</span>
				<span class="nav-title">{nextProject.shortTitle}</span>
				<span class="nav-cat">{nextProject.category}</span>
			</a>
		</div>
	</nav>
</article>

<style>
	.cs-header {
		padding-block: 56px 40px;
		border-bottom: 1px solid var(--border-subtle);
	}

	.back-link {
		display: inline-block;
		font-size: 0.8125rem;
		font-weight: 600;
		color: var(--ink-muted);
		margin-bottom: 24px;
	}

	.back-link:hover {
		color: var(--accent);
	}

	.cs-header-top {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-bottom: 14px;
	}

	.cs-org {
		font-size: 0.8125rem;
		color: var(--ink-muted);
	}

	.cs-title {
		font-size: clamp(2rem, 4.2vw, 3rem);
		font-weight: 800;
		letter-spacing: -0.03em;
		max-width: 900px;
	}

	.cs-summary {
		margin-top: 16px;
		font-size: 1.15rem;
		line-height: 1.6;
		max-width: 780px;
		color: var(--ink-secondary);
	}

	.meta-grid {
		display: grid;
		grid-template-columns: repeat(4, minmax(0, 1fr));
		gap: 20px;
		margin-top: 32px;
		padding-top: 24px;
		border-top: 1px solid var(--border-subtle);
	}

	.meta-item {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.meta-label {
		font-size: 0.7rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--ink-muted);
	}

	.meta-value {
		font-size: 0.92rem;
		font-weight: 600;
		color: var(--ink-primary);
	}

	.meta-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 5px;
	}

	/* Overview */
	.cs-overview {
		padding-top: 40px;
	}

	.hero-visual-wrap {
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.visual-caption {
		font-size: 0.75rem;
		color: var(--ink-muted);
		text-align: center;
	}

	.tldr-card {
		margin-top: 36px;
		padding: 32px;
		border-radius: 16px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-strong);
		box-shadow: var(--shadow-sm);
		scroll-margin-top: 96px;
	}

	.tldr-header {
		margin-bottom: 20px;
	}

	.tldr-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 28px;
	}

	.tldr-col h3 {
		font-size: 0.95rem;
		font-weight: 700;
		margin-bottom: 8px;
	}

	.tldr-col p {
		font-size: 0.92rem;
		line-height: 1.65;
	}

	.metrics-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 18px;
		margin-top: 20px;
	}

	.metric-card {
		padding: 20px 22px;
		border-radius: 14px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.metric-card.placeholder {
		border-style: dashed;
		border-color: var(--accent-border);
		background-color: var(--accent-soft);
	}

	.metric-label {
		font-size: 0.7rem;
		font-weight: 600;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--ink-muted);
	}

	.metric-value {
		font-size: 1.25rem;
		font-weight: 800;
		color: var(--ink-primary);
		letter-spacing: -0.02em;
	}

	.metric-card.placeholder .metric-value {
		color: var(--accent);
	}

	.metric-detail {
		font-size: 0.85rem;
		line-height: 1.5;
	}

	/* Body Layout */
	.cs-layout {
		display: grid;
		grid-template-columns: 220px minmax(0, 1fr);
		gap: 56px;
		align-items: start;
	}

	.cs-toc {
		position: sticky;
		top: 96px;
	}

	.toc-inner {
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding-right: 16px;
		border-right: 1px solid var(--border-subtle);
	}

	.toc-title {
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.08em;
		color: var(--ink-muted);
	}

	.cs-toc nav {
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.cs-toc a {
		font-size: 0.85rem;
		color: var(--ink-secondary);
		padding: 4px 0;
	}

	.cs-toc a:hover {
		color: var(--accent);
	}

	.cs-content {
		display: flex;
		flex-direction: column;
		gap: 56px;
	}

	.cs-section {
		scroll-margin-top: 96px;
	}

	.cs-section-title {
		font-size: clamp(1.5rem, 2.6vw, 1.875rem);
		font-weight: 700;
		margin-top: 8px;
	}

	.cs-intro {
		margin-top: 14px;
		font-size: 1.04rem;
		line-height: 1.7;
	}

	.cs-callout {
		margin-top: 22px;
		padding: 22px 24px;
		border-radius: 12px;
		background-color: var(--accent-soft);
		border-left: 4px solid var(--accent);
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.callout-label {
		font-size: 0.72rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.06em;
		color: var(--accent);
	}

	.callout-text {
		font-size: 0.98rem;
		line-height: 1.65;
		color: var(--ink-primary);
		font-weight: 500;
	}

	.cs-items {
		display: flex;
		flex-direction: column;
		gap: 18px;
		margin-top: 24px;
	}

	.cs-item {
		padding: 22px 24px;
		border-radius: 12px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
	}

	.cs-item h3 {
		font-size: 1.0625rem;
		font-weight: 700;
		margin-bottom: 6px;
	}

	.cs-item p {
		font-size: 0.96rem;
		line-height: 1.65;
	}

	/* Artifacts */
	.artifacts-list {
		display: flex;
		flex-direction: column;
		gap: 24px;
		margin-top: 24px;
	}

	.artifact-card {
		margin: 0;
		border-radius: 14px;
		overflow: hidden;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
	}

	.artifact-placeholder {
		padding: 36px 28px;
		background-color: var(--bg-subtle);
		background-image: radial-gradient(var(--grid-dot) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
		border-bottom: 1px solid var(--border-subtle);
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.artifact-badge {
		font-size: 0.7rem;
		font-weight: 600;
		color: var(--accent);
		width: fit-content;
		padding: 3px 8px;
		border-radius: 6px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
	}

	.artifact-placeholder-title {
		font-size: 1.125rem;
		font-weight: 700;
		color: var(--ink-primary);
	}

	.artifact-rec {
		font-size: 0.875rem;
		color: var(--ink-secondary);
		max-width: 640px;
	}

	.artifact-caption {
		padding: 16px 22px;
		font-size: 0.875rem;
		color: var(--ink-secondary);
	}

	.artifact-caption strong {
		color: var(--ink-primary);
	}

	/* Pagination */
	.cs-pagination {
		padding-block: 24px 16px;
	}

	.pagination-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 20px;
	}

	.page-nav-card {
		display: flex;
		flex-direction: column;
		gap: 6px;
		padding: 24px;
		border-radius: 14px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		transition:
			border-color 0.16s ease,
			box-shadow 0.16s ease,
			transform 0.16s ease;
	}

	.page-nav-card:hover {
		border-color: var(--accent);
		box-shadow: var(--shadow-sm);
		transform: translateY(-2px);
	}

	.page-nav-card.next {
		text-align: right;
		align-items: flex-end;
	}

	.nav-dir {
		font-size: 0.75rem;
		font-weight: 600;
		color: var(--accent);
	}

	.nav-title {
		font-size: 1.15rem;
		font-weight: 700;
		color: var(--ink-primary);
	}

	.nav-cat {
		font-size: 0.85rem;
		color: var(--ink-muted);
	}

	@media (max-width: 920px) {
		.meta-grid,
		.tldr-grid,
		.metrics-grid {
			grid-template-columns: 1fr;
		}
		.cs-layout {
			grid-template-columns: 1fr;
			gap: 32px;
		}
		.cs-toc {
			position: static;
		}
		.toc-inner {
			border-right: none;
			border-bottom: 1px solid var(--border-subtle);
			padding-right: 0;
			padding-bottom: 16px;
		}
		.cs-toc nav {
			flex-direction: row;
			flex-wrap: wrap;
			gap: 12px;
		}
	}

	@media (max-width: 600px) {
		.pagination-grid {
			grid-template-columns: 1fr;
		}
		.page-nav-card.next {
			text-align: left;
			align-items: flex-start;
		}
	}
</style>
