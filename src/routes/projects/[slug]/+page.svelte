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
	<!-- Header -->
	<header class="cs-header">
		<div class="container-narrow">
			<a href="{base}/" class="back-pill">← Back to Work</a>

			<div class="cs-header-top">
				<span class="tag tag-accent">{project.category}</span>
				<span class="cs-org">{project.organization} · {project.timeline}</span>
			</div>

			<h1 class="cs-title">{project.title}</h1>
			<p class="cs-summary">{project.summary}</p>

			<div class="meta-strip">
				<div class="meta-item">
					<span class="meta-label">Role</span>
					<span class="meta-value">{project.role}</span>
				</div>
				<div class="meta-item">
					<span class="meta-label">Platform</span>
					<span class="meta-value">{project.platform}</span>
				</div>
				<div class="meta-item">
					<span class="meta-label">Focus</span>
					<span class="meta-value">{project.tags.join(' · ')}</span>
				</div>
			</div>
		</div>
	</header>

	<!-- Overview & Highlights -->
	<section class="cs-overview">
		<div class="container-narrow">
			<ProjectSchematic type={project.schematic} />

			<!-- Quick Overview -->
			<div class="tldr-card">
				<span class="eyebrow">Quick Overview</span>
				<div class="tldr-grid">
					<div class="tldr-col">
						<h3>Problem</h3>
						<p>{project.tldr.problem}</p>
					</div>
					<div class="tldr-col">
						<h3>What I Did</h3>
						<p>{project.tldr.approach}</p>
					</div>
					<div class="tldr-col">
						<h3>Result</h3>
						<p>{project.tldr.outcome}</p>
					</div>
				</div>
			</div>

			<!-- Qualitative Highlights -->
			<div class="highlights-grid">
				{#each project.highlights as item}
					<div class="highlight-card">
						<span class="highlight-label">{item.label}</span>
						<span class="highlight-value">{item.value}</span>
						<p class="highlight-detail">{item.detail}</p>
					</div>
				{/each}
			</div>
		</div>
	</section>

	<!-- Main Story -->
	<section class="section cs-body">
		<div class="container-narrow cs-content">
			{#each project.sections as section}
				<section id={section.id} class="cs-section">
					<h2 class="cs-section-title">{section.title}</h2>

					{#if section.intro}
						<p class="cs-intro">{section.intro}</p>
					{/if}

					{#if section.callout}
						<div class="cs-callout">
							<span class="callout-label">{section.callout.label}</span>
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

			<!-- Screens & Artifacts -->
			<section id="artifacts" class="cs-section">
				<h2 class="cs-section-title">Key Screens & Artifacts</h2>
				<div class="artifacts-list">
					{#each project.artifacts as artifact, i}
						<figure class="artifact-card">
							<div class="artifact-placeholder">
								<span class="artifact-badge">Visual 0{i + 1}</span>
								<div class="artifact-title">{artifact.title}</div>
							</div>
							<figcaption class="artifact-caption">{artifact.caption}</figcaption>
						</figure>
					{/each}
				</div>
			</section>
		</div>
	</section>

	<!-- Next / Previous -->
	<nav class="cs-pagination" aria-label="Other case studies">
		<div class="container-narrow pagination-grid">
			<a href="{base}/projects/{prevProject.slug}" class="page-nav-card">
				<span class="nav-dir">← Previous</span>
				<span class="nav-title">{prevProject.shortTitle}</span>
			</a>

			<a href="{base}/projects/{nextProject.slug}" class="page-nav-card next">
				<span class="nav-dir">Next →</span>
				<span class="nav-title">{nextProject.shortTitle}</span>
			</a>
		</div>
	</nav>
</article>

<style>
	.cs-header {
		padding-block: 48px 32px;
	}

	.back-pill {
		display: inline-flex;
		align-items: center;
		padding: 6px 14px;
		border-radius: 999px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		font-family: 'Nunito', sans-serif;
		font-size: 0.86rem;
		font-weight: 700;
		color: var(--ink-secondary);
		margin-bottom: 24px;
	}

	.back-pill:hover {
		background-color: var(--bg-subtle);
		color: var(--ink-primary);
		border-color: var(--border-strong);
	}

	.cs-header-top {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 12px;
		margin-bottom: 12px;
	}

	.cs-org {
		font-size: 0.875rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.cs-title {
		font-size: clamp(2rem, 4.4vw, 2.85rem);
		font-weight: 800;
	}

	.cs-summary {
		margin-top: 14px;
		font-size: 1.12rem;
		line-height: 1.65;
		color: var(--ink-secondary);
	}

	.meta-strip {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
		margin-top: 28px;
		padding: 18px 22px;
		border-radius: 20px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
	}

	.meta-item {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.meta-label {
		font-size: 0.75rem;
		font-weight: 700;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--ink-muted);
	}

	.meta-value {
		font-size: 0.92rem;
		font-weight: 600;
		color: var(--ink-primary);
	}

	/* Overview */
	.cs-overview {
		padding-top: 8px;
	}

	.tldr-card {
		margin-top: 28px;
		padding: 28px;
		border-radius: 24px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		box-shadow: var(--shadow-sm);
	}

	.tldr-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 24px;
		margin-top: 16px;
	}

	.tldr-col h3 {
		font-size: 1rem;
		font-weight: 800;
		margin-bottom: 6px;
	}

	.tldr-col p {
		font-size: 0.92rem;
		line-height: 1.6;
	}

	.highlights-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 16px;
		margin-top: 18px;
	}

	.highlight-card {
		padding: 20px;
		border-radius: 20px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		display: flex;
		flex-direction: column;
		gap: 5px;
	}

	.highlight-label {
		font-size: 0.76rem;
		font-weight: 700;
		color: var(--accent-text);
	}

	.highlight-value {
		font-family: 'Nunito', sans-serif;
		font-size: 1.2rem;
		font-weight: 800;
		color: var(--ink-primary);
	}

	.highlight-detail {
		font-size: 0.86rem;
		line-height: 1.5;
	}

	/* Body */
	.cs-content {
		display: flex;
		flex-direction: column;
		gap: 44px;
	}

	.cs-section-title {
		font-size: clamp(1.45rem, 2.5vw, 1.8rem);
		font-weight: 800;
	}

	.cs-intro {
		margin-top: 12px;
		font-size: 1.02rem;
		line-height: 1.7;
	}

	.cs-callout {
		margin-top: 18px;
		padding: 20px 24px;
		border-radius: 20px;
		background-color: var(--gold-soft);
		border-left: 4px solid var(--gold);
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.callout-label {
		font-family: 'Nunito', sans-serif;
		font-size: 0.78rem;
		font-weight: 800;
		text-transform: uppercase;
		letter-spacing: 0.04em;
		color: var(--gold-ink);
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
		gap: 14px;
		margin-top: 18px;
	}

	.cs-item {
		padding: 20px 24px;
		border-radius: 20px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
	}

	.cs-item h3 {
		font-size: 1.06rem;
		font-weight: 800;
		margin-bottom: 5px;
	}

	.cs-item p {
		font-size: 0.95rem;
		line-height: 1.6;
	}

	/* Artifacts */
	.artifacts-list {
		display: flex;
		flex-direction: column;
		gap: 18px;
		margin-top: 18px;
	}

	.artifact-card {
		margin: 0;
		border-radius: 20px;
		overflow: hidden;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
	}

	.artifact-placeholder {
		padding: 36px 24px;
		background: linear-gradient(145deg, var(--bg-subtle), var(--accent-soft));
		display: flex;
		flex-direction: column;
		align-items: center;
		text-align: center;
		gap: 8px;
	}

	.artifact-badge {
		font-family: 'Nunito', sans-serif;
		font-size: 0.75rem;
		font-weight: 800;
		color: var(--accent-text);
		padding: 4px 12px;
		border-radius: 999px;
		background-color: var(--bg-surface);
	}

	.artifact-title {
		font-family: 'Nunito', sans-serif;
		font-size: 1.12rem;
		font-weight: 800;
		color: var(--ink-primary);
	}

	.artifact-caption {
		padding: 14px 20px;
		font-size: 0.88rem;
		color: var(--ink-secondary);
		text-align: center;
	}

	/* Pagination */
	.cs-pagination {
		padding-block: 12px 24px;
	}

	.pagination-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
	}

	.page-nav-card {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 20px 24px;
		border-radius: 20px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		transition:
			border-color 0.16s ease,
			box-shadow 0.16s ease,
			transform 0.16s ease;
	}

	.page-nav-card:hover {
		border-color: var(--border-strong);
		box-shadow: var(--shadow-sm);
		transform: translateY(-2px);
	}

	.page-nav-card.next {
		text-align: right;
		align-items: flex-end;
	}

	.nav-dir {
		font-family: 'Nunito', sans-serif;
		font-size: 0.82rem;
		font-weight: 800;
		color: var(--accent-text);
	}

	.nav-title {
		font-family: 'Nunito', sans-serif;
		font-size: 1.12rem;
		font-weight: 800;
		color: var(--ink-primary);
	}

	@media (max-width: 760px) {
		.meta-strip,
		.tldr-grid,
		.highlights-grid,
		.pagination-grid {
			grid-template-columns: 1fr;
		}
		.page-nav-card.next {
			text-align: left;
			align-items: flex-start;
		}
	}
</style>
