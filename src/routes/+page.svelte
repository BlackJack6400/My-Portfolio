<script lang="ts">
	import { base } from '$app/paths';
	import { profile } from '$lib/data/profile';
	import { projects, type ProjectCategory } from '$lib/data/projects';
	import ProjectSchematic from '$lib/components/ProjectSchematic.svelte';

	type FilterOption = 'All' | ProjectCategory;

	const categories: FilterOption[] = [
		'All',
		'Design Systems',
		'Enterprise Workflows',
		'0→1 Mobile',
		'Product & Side Projects'
	];

	let activeCategory = $state<FilterOption>('All');

	const filteredProjects = $derived(
		activeCategory === 'All' ? projects : projects.filter((p) => p.category === activeCategory)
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
			<div class="hero-kicker">
				<span class="kicker-dot" aria-hidden="true"></span>
				<span class="mono">{profile.availability}</span>
			</div>

			<h1 class="hero-title">{profile.heroHeadline}</h1>
			<p class="hero-subtitle">{profile.heroSubheadline}</p>

			<div class="signal-row" aria-label="Core strengths">
				{#each profile.signals as signal}
					<span class="tag">{signal}</span>
				{/each}
			</div>

			<div class="hero-actions">
				<a href="#work" class="btn btn-primary">Explore Case Studies ↓</a>
				<a href="{base}/resume" class="btn btn-secondary">View Resume</a>
				<a href="{base}/about#contact" class="btn btn-ghost">Get in Touch →</a>
			</div>
		</div>
	</div>
</section>

<!-- Selected Work -->
<section id="work" class="section work-section">
	<div class="container">
		<div class="section-header">
			<div>
				<span class="eyebrow">Selected Case Studies</span>
				<h2 class="section-title">UX Systems, Workflows & 0→1 Products</h2>
			</div>

			<div class="filter-bar" role="tablist" aria-label="Filter case studies by focus area">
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

		<div class="projects-list">
			{#each filteredProjects as project (project.slug)}
				<article class="project-card">
					<div class="project-info">
						<div class="project-meta-top">
							<span class="tag tag-accent">{project.category}</span>
							<span class="mono project-org">{project.organization} · {project.timeline}</span>
						</div>

						<h3 class="project-title">
							<a href="{base}/projects/{project.slug}" class="project-title-link">{project.title}</a>
						</h3>

						<p class="project-summary">{project.summary}</p>

						<div class="project-impact">
							<span class="mono impact-label">KEY OUTCOME</span>
							<span class="impact-text">{project.impactHighlight}</span>
						</div>

						<div class="project-role">
							<span class="role-label">Role:</span>
							<span>{project.role}</span>
						</div>

						<div class="project-tags">
							{#each project.tags as tag}
								<span class="tag">{tag}</span>
							{/each}
						</div>

						<div class="project-cta">
							<a href="{base}/projects/{project.slug}" class="btn btn-primary">
								Read Case Study →
							</a>
						</div>
					</div>

					<a
						href="{base}/projects/{project.slug}"
						class="project-visual"
						aria-label="Open {project.shortTitle} case study"
					>
						<ProjectSchematic type={project.schematic} compact />
					</a>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- UX Leadership Pillars -->
<section class="section pillars-section">
	<div class="container">
		<div class="pillars-header">
			<span class="eyebrow">UX Philosophy & Practice</span>
			<h2 class="section-title">How I Approach Complex Product Problems</h2>
			<p class="pillars-intro">
				My work sits at the intersection of behavioral research, systems architecture, and cross-functional product ownership—focusing on structural clarity over surface decoration.
			</p>
		</div>

		<div class="pillars-grid">
			{#each profile.pillars as pillar}
				<article class="pillar-card">
					<span class="mono pillar-num">{pillar.number}</span>
					<h3 class="pillar-title">{pillar.title}</h3>
					<p class="pillar-desc">{pillar.description}</p>
					<div class="pillar-signals">
						{#each pillar.signals as sig}
							<span class="tag">{sig}</span>
						{/each}
					</div>
				</article>
			{/each}
		</div>
	</div>
</section>

<!-- Contact CTA -->
<section class="section cta-section">
	<div class="container">
		<div class="cta-box">
			<div>
				<span class="eyebrow">Next Chapter</span>
				<h2 class="cta-title">Looking for a Principal UX Designer or Design-Focused PM?</h2>
				<p class="cta-desc">
					I’d love to walk through these case studies in depth—including research artifacts, system architecture decisions, and how I partner with product and engineering teams.
				</p>
			</div>
			<div class="cta-actions">
				<a href="{base}/about#contact" class="btn btn-primary">Start a Conversation</a>
				<a href="{base}/resume" class="btn btn-secondary">View Full Resume</a>
			</div>
		</div>
	</div>
</section>

<style>
	/* Hero */
	.hero {
		padding-block: 80px 64px;
		border-bottom: 1px solid var(--border-subtle);
		background-image: radial-gradient(var(--grid-dot) 1px, transparent 1px);
		background-size: 24px 24px;
	}

	.hero-content {
		max-width: 820px;
		display: flex;
		flex-direction: column;
		gap: 22px;
	}

	.hero-kicker {
		display: inline-flex;
		align-items: center;
		gap: 9px;
		padding: 6px 12px;
		border-radius: 999px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-strong);
		width: fit-content;
		font-size: 0.75rem;
		color: var(--ink-secondary);
		box-shadow: var(--shadow-sm);
	}

	.kicker-dot {
		width: 8px;
		height: 8px;
		border-radius: 50%;
		background-color: #10b981;
		flex-shrink: 0;
	}

	.hero-title {
		font-size: clamp(2.125rem, 4.6vw, 3.35rem);
		font-weight: 800;
		letter-spacing: -0.035em;
		line-height: 1.1;
	}

	.hero-subtitle {
		font-size: clamp(1.0625rem, 1.8vw, 1.25rem);
		line-height: 1.6;
		color: var(--ink-secondary);
		max-width: 720px;
	}

	.signal-row {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
		margin-top: 6px;
	}

	/* Selected Work */
	.section-header {
		display: flex;
		flex-direction: column;
		gap: 20px;
		margin-bottom: 40px;
	}

	.section-title {
		font-size: clamp(1.625rem, 3vw, 2.125rem);
		font-weight: 700;
		margin-top: 8px;
	}

	.filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.filter-pill {
		padding: 7px 14px;
		border-radius: 999px;
		border: 1px solid var(--border-strong);
		background-color: var(--bg-surface);
		color: var(--ink-secondary);
		font-size: 0.875rem;
		font-weight: 500;
		cursor: pointer;
		transition:
			background-color 0.15s ease,
			color 0.15s ease,
			border-color 0.15s ease;
	}

	.filter-pill:hover {
		background-color: var(--bg-subtle);
		color: var(--ink-primary);
	}

	.filter-pill.active {
		background-color: var(--ink-primary);
		color: var(--bg-canvas);
		border-color: var(--ink-primary);
	}

	.projects-list {
		display: flex;
		flex-direction: column;
		gap: 28px;
	}

	.project-card {
		display: grid;
		grid-template-columns: minmax(0, 1.15fr) minmax(0, 0.95fr);
		gap: 32px;
		align-items: center;
		padding: 32px;
		border-radius: 18px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		box-shadow: var(--shadow-sm);
		transition:
			border-color 0.2s ease,
			box-shadow 0.2s ease,
			transform 0.2s ease;
	}

	.project-card:hover {
		border-color: var(--border-strong);
		box-shadow: var(--shadow-md);
		transform: translateY(-2px);
	}

	.project-info {
		display: flex;
		flex-direction: column;
		gap: 14px;
	}

	.project-meta-top {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 12px;
	}

	.project-org {
		font-size: 0.78rem;
		color: var(--ink-muted);
	}

	.project-title {
		font-size: clamp(1.35rem, 2.2vw, 1.7rem);
		font-weight: 700;
		line-height: 1.25;
	}

	.project-title-link {
		color: var(--ink-primary);
	}

	.project-title-link:hover {
		color: var(--accent);
	}

	.project-summary {
		font-size: 0.98rem;
		line-height: 1.65;
	}

	.project-impact {
		display: flex;
		flex-direction: column;
		gap: 4px;
		padding: 12px 14px;
		border-radius: 10px;
		background-color: var(--bg-subtle);
		border-left: 3px solid var(--accent);
	}

	.impact-label {
		font-size: 0.6875rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		color: var(--accent);
	}

	.impact-text {
		font-size: 0.9rem;
		font-weight: 500;
		color: var(--ink-primary);
	}

	.project-role {
		font-size: 0.875rem;
		color: var(--ink-muted);
	}

	.role-label {
		font-weight: 600;
		color: var(--ink-primary);
	}

	.project-tags {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
	}

	.project-cta {
		margin-top: 4px;
	}

	.project-visual {
		display: block;
		border-radius: 14px;
	}

	/* Pillars */
	.pillars-section {
		background-color: var(--bg-surface);
		border-top: 1px solid var(--border-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.pillars-header {
		max-width: 680px;
		margin-bottom: 40px;
	}

	.pillars-intro {
		margin-top: 12px;
		font-size: 1.02rem;
	}

	.pillars-grid {
		display: grid;
		grid-template-columns: repeat(3, minmax(0, 1fr));
		gap: 24px;
	}

	.pillar-card {
		padding: 28px;
		border-radius: 16px;
		background-color: var(--bg-canvas);
		border: 1px solid var(--border-subtle);
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.pillar-num {
		font-size: 0.85rem;
		font-weight: 700;
		color: var(--accent);
	}

	.pillar-title {
		font-size: 1.15rem;
		font-weight: 700;
	}

	.pillar-desc {
		font-size: 0.94rem;
		line-height: 1.65;
		flex: 1;
	}

	.pillar-signals {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-top: 4px;
	}

	/* CTA */
	.cta-box {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 32px;
		flex-wrap: wrap;
		padding: 40px;
		border-radius: 18px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-strong);
		box-shadow: var(--shadow-sm);
	}

	.cta-title {
		font-size: clamp(1.375rem, 2.4vw, 1.75rem);
		margin-top: 8px;
		max-width: 580px;
	}

	.cta-desc {
		margin-top: 10px;
		max-width: 580px;
		font-size: 0.98rem;
	}

	.cta-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 12px;
	}

	@media (max-width: 920px) {
		.project-card {
			grid-template-columns: 1fr;
			padding: 24px;
		}
		.project-visual {
			order: -1;
		}
		.pillars-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 600px) {
		.hero {
			padding-block: 52px 44px;
		}
		.cta-box {
			padding: 28px 22px;
		}
	}
</style>
