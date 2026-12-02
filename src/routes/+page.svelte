<script lang="ts">
	import { base } from "$app/paths";
	import { profile } from "$lib/data/profile";
	import { projects, type ProjectCategory } from "$lib/data/projects";
	import ProjectSchematic from "$lib/components/ProjectSchematic.svelte";

	type FilterOption = "All" | ProjectCategory;

	const categories: FilterOption[] = [
		"All",
		"Design Systems",
		"Enterprise Workflows",
		"0→1 Mobile",
		"Side Project",
	];

	let activeCategory = $state<FilterOption>("All");

	const filteredProjects = $derived(
		activeCategory === "All"
			? projects
			: projects.filter((p) => p.category === activeCategory),
	);
</script>

<svelte:head>
	<title>{profile.displayName} — {profile.title}</title>
	<meta name="description" content={profile.heroSubheadline} />
</svelte:head>

<!-- Hero -->
<section class="hero">
	<div class="container">
		<div class="hero-content">
			<div class="hero-pill">
				<span class="pill-dot" aria-hidden="true"></span>
				<span>{profile.availability}</span>
			</div>

			<h1 class="hero-title">{profile.heroHeadline}</h1>
			<p class="hero-subtitle">{profile.heroSubheadline}</p>

			<div class="hero-actions">
				<a href="#work" class="btn btn-primary">See My Work ↓</a>
				<a href="{base}/resume" class="btn btn-secondary">Resume</a>
				<a href="{base}/about#contact" class="btn btn-ghost">
					Say Hello →
				</a>
			</div>
		</div>
	</div>
</section>

<!-- Selected Work -->
<section id="work" class="section work-section">
	<div class="container">
		<div class="section-header">
			<div>
				<span class="eyebrow">Selected Work</span>
				<h2 class="section-title">Case Studies</h2>
			</div>

			<div
				class="filter-bar"
				role="tablist"
				aria-label="Filter projects by category"
			>
				{#each categories as category}
					<button
						type="button"
						role="tab"
						aria-selected={activeCategory === category}
						class="filter-pill"
						class:active={activeCategory === category}
						onclick={() => (activeCategory = category)}
					>
						{category}
					</button>
				{/each}
			</div>
		</div>

		<div class="projects-grid">
			{#each filteredProjects as project (project.slug)}
				<a href="{base}/projects/{project.slug}" class="project-card">
					<div class="project-visual">
						{#if project.heroImage}
							<div
								class="project-thumb"
								class:is-contain={project.heroFit === "contain"}
							>
								<img
									src="{base}{project.heroImage}"
									alt={project.title}
									loading="lazy"
								/>
							</div>
						{:else}
							<ProjectSchematic
								type={project.schematic}
								compact
							/>
						{/if}
					</div>

					<div class="project-body">
						<div class="project-meta">
							<span class="tag tag-accent">
								{project.category}
							</span>
							<span class="project-org">
								{project.organization}
							</span>
						</div>

						<h3 class="project-title">
							{project.title}{#if project.tagline}
								<span class="project-tagline">
									· {project.tagline}
								</span>
							{/if}
						</h3>
						<p class="project-summary">{project.summary}</p>

						<p class="project-outcome">{project.impactHighlight}</p>

						<span class="project-link">Read case study →</span>
					</div>
				</a>
			{/each}
		</div>
	</div>
</section>

<!-- How I Work -->
<section class="section pillars-section">
	<div class="container">
		<span class="eyebrow">How I Work</span>
		<h2 class="section-title">Simple, Human-Centered Process</h2>

		<div class="pillars-grid">
			{#each profile.pillars as pillar, i}
				<div class="pillar-card">
					<span class="pillar-badge">0{i + 1}</span>
					<h3 class="pillar-title">{pillar.title}</h3>
					<p class="pillar-desc">{pillar.description}</p>
				</div>
			{/each}
		</div>
	</div>
</section>

<!-- Friendly CTA -->
<section class="section cta-section">
	<div class="container">
		<div class="cta-box">
			<div>
				<h2 class="cta-title">Want to chat about a role or project?</h2>
				<p class="cta-desc">
					I’m always happy to walk through my work, process, and
					design decisions.
				</p>
			</div>
			<div class="cta-actions">
				<a href="{base}/about#contact" class="btn btn-primary">
					Get in Touch
				</a>
				<a href="{base}/resume" class="btn btn-secondary">
					View Resume
				</a>
			</div>
		</div>
	</div>
</section>

<style>
	/* Hero */
	.hero {
		padding-block: 76px 64px;
		background: radial-gradient(
				640px 320px at 12% 10%,
				var(--hero-glow-1),
				transparent 70%
			),
			radial-gradient(
				480px 260px at 85% 20%,
				var(--hero-glow-2),
				transparent 70%
			);
	}

	.hero-content {
		max-width: 720px;
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.hero-pill {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		padding: 6px 14px;
		border-radius: 999px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		width: fit-content;
		font-size: 0.82rem;
		font-weight: 600;
		color: var(--ink-secondary);
		box-shadow: var(--shadow-sm);
	}

	.pill-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background-color: var(--gold);
		flex-shrink: 0;
	}

	.hero-title {
		font-size: clamp(2.2rem, 4.8vw, 3.4rem);
		font-weight: 800;
		line-height: 1.12;
	}

	.hero-subtitle {
		font-size: clamp(1.05rem, 1.8vw, 1.2rem);
		line-height: 1.65;
		color: var(--ink-secondary);
		max-width: 620px;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 12px;
		margin-top: 6px;
	}

	/* Selected Work */
	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-end;
		flex-wrap: wrap;
		gap: 20px;
		margin-bottom: 32px;
	}

	.section-title {
		font-size: clamp(1.6rem, 3vw, 2.1rem);
		font-weight: 800;
		margin-top: 4px;
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.filter-pill {
		padding: 8px 16px;
		border-radius: 999px;
		border: 1.5px solid var(--border-subtle);
		background-color: var(--bg-surface);
		color: var(--ink-secondary);
		font-family: "Nunito", sans-serif;
		font-size: 0.875rem;
		font-weight: 700;
		cursor: pointer;
		transition:
			background-color 0.16s ease,
			color 0.16s ease,
			border-color 0.16s ease;
	}

	.filter-pill:hover {
		background-color: var(--bg-subtle);
		color: var(--ink-primary);
		border-color: var(--border-strong);
	}

	.filter-pill.active {
		background-color: var(--palette-deep);
		color: #ffffff;
		border-color: var(--palette-deep);
	}

	:global([data-theme="dark"]) .filter-pill.active {
		background-color: var(--accent);
		border-color: var(--accent);
	}

	.projects-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 24px;
	}

	.project-card {
		display: flex;
		flex-direction: column;
		padding: 18px;
		border-radius: 24px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		box-shadow: var(--shadow-sm);
		color: inherit;
		transition:
			border-color 0.2s ease,
			box-shadow 0.2s ease,
			transform 0.2s ease;
	}

	.project-card:hover {
		border-color: var(--border-strong);
		box-shadow: var(--shadow-md);
		transform: translateY(-3px);
		color: inherit;
	}

	.project-visual {
		margin-bottom: 18px;
	}

	.project-thumb {
		width: 100%;
		aspect-ratio: 16 / 10;
		border-radius: 16px;
		overflow: hidden;
		background: linear-gradient(
			145deg,
			var(--bg-subtle),
			var(--accent-soft)
		);
		border: 1px solid var(--border-subtle);
		display: flex;
		align-items: center;
		justify-content: center;
	}

	.project-thumb img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		display: block;
		transition: transform 0.25s ease;
	}

	.project-thumb.is-contain {
		padding: 22px;
	}

	.project-thumb.is-contain img {
		width: auto;
		height: 100%;
		max-width: 100%;
		object-fit: contain;
		border-radius: 24px;
		box-shadow: var(--shadow-md);
	}

	.project-card:hover .project-thumb img {
		transform: scale(1.02);
	}

	.project-tagline {
		font-weight: 600;
		color: var(--ink-muted);
		font-size: 1rem;
	}

	.project-body {
		display: flex;
		flex-direction: column;
		gap: 10px;
		padding: 0 6px 6px;
		flex: 1;
	}

	.project-meta {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 8px;
	}

	.project-org {
		font-size: 0.8rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.project-title {
		font-size: 1.32rem;
		font-weight: 800;
		color: var(--ink-primary);
	}

	.project-summary {
		font-size: 0.94rem;
		line-height: 1.6;
		color: var(--ink-secondary);
	}

	.project-outcome {
		font-size: 0.86rem;
		font-weight: 600;
		color: var(--ink-primary);
		padding: 10px 14px;
		border-radius: 14px;
		background-color: var(--bg-subtle);
		border-left: 3px solid var(--gold);
		margin-top: auto;
	}

	.project-link {
		font-family: "Nunito", sans-serif;
		font-size: 0.92rem;
		font-weight: 800;
		color: var(--accent-text);
		margin-top: 4px;
	}

	.project-card:hover .project-link {
		color: var(--accent);
	}

	/* How I Work */
	.pillars-section {
		background-color: var(--bg-surface);
		border-top: 1px solid var(--border-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.pillars-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 20px;
		margin-top: 28px;
	}

	.pillar-card {
		padding: 24px;
		border-radius: 22px;
		background-color: var(--bg-canvas);
		border: 1px solid var(--border-subtle);
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.pillar-badge {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 34px;
		height: 34px;
		border-radius: 50%;
		background-color: var(--gold-soft);
		color: var(--gold-ink);
		font-family: "Nunito", sans-serif;
		font-size: 0.85rem;
		font-weight: 800;
	}

	.pillar-title {
		font-size: 1.15rem;
		font-weight: 800;
	}

	.pillar-desc {
		font-size: 0.94rem;
		line-height: 1.6;
	}

	/* CTA */
	.cta-box {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 24px;
		flex-wrap: wrap;
		padding: 36px 40px;
		border-radius: 26px;
		background: linear-gradient(
			135deg,
			var(--bg-surface),
			var(--accent-soft)
		);
		border: 1.5px solid var(--border-strong);
		box-shadow: var(--shadow-sm);
	}

	.cta-title {
		font-size: clamp(1.35rem, 2.4vw, 1.75rem);
		font-weight: 800;
	}

	.cta-desc {
		margin-top: 6px;
		font-size: 0.98rem;
	}

	.cta-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	@media (max-width: 860px) {
		.projects-grid,
		.pillars-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 600px) {
		.hero {
			padding-block: 52px 44px;
		}
		.cta-box {
			padding: 26px 22px;
		}
	}
</style>
