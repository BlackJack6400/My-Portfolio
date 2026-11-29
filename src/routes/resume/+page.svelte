<script lang="ts">
	import { profile } from '$lib/data/profile';

	function handlePrint() {
		window.print();
	}
</script>

<svelte:head>
	<title>Resume — {profile.displayName}</title>
	<meta name="description" content={profile.resumeSummary} />
</svelte:head>

<section class="section resume-page">
	<div class="container-narrow">
		<!-- Header -->
		<header class="resume-header">
			<div>
				<span class="eyebrow">Curriculum Vitae</span>
				<h1 class="resume-name">{profile.fullName}</h1>
				<p class="resume-subtitle">{profile.title} · {profile.location}</p>
				<div class="contact-row">
					<a href="mailto:{profile.email}">{profile.email}</a>
					<span aria-hidden="true">·</span>
					<a href="tel:{profile.phone}">{profile.phone}</a>
					<span aria-hidden="true">·</span>
					<a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
				</div>
			</div>

			<div class="resume-actions no-print">
				<button type="button" class="btn btn-primary" onclick={handlePrint}>
					Print / Save PDF
				</button>
			</div>
		</header>

		<!-- Summary -->
		<section class="resume-section">
			<h2 class="section-heading">Summary</h2>
			<p class="summary-text">{profile.resumeSummary}</p>
		</section>

		<!-- Core Competencies -->
		<section class="resume-section">
			<h2 class="section-heading">Core Competencies</h2>
			<div class="competency-grid">
				{#each profile.competencies as item}
					<span class="tag">{item}</span>
				{/each}
			</div>
		</section>

		<!-- Experience -->
		<section class="resume-section">
			<h2 class="section-heading">Professional Experience</h2>

			<div class="company-list">
				{#each profile.experience as company}
					<div class="company-block">
						<div class="company-header">
							<h3 class="company-name">{company.company}</h3>
							<span class="mono company-period">{company.period}</span>
						</div>

						<div class="roles-timeline">
							{#each company.roles as role}
								<div class="role-block">
									<div class="role-header">
										<h4 class="role-title">{role.title}</h4>
										<span class="mono role-period">{role.period}</span>
									</div>
									<ul class="role-highlights">
										{#each role.highlights as bullet}
											<li>{bullet}</li>
										{/each}
									</ul>
								</div>
							{/each}
						</div>
					</div>
				{/each}
			</div>
		</section>

		<!-- Education -->
		<section class="resume-section">
			<h2 class="section-heading">Education</h2>
			<div class="education-grid">
				{#each profile.education as edu}
					<div class="edu-card">
						<div class="edu-top">
							<h3 class="edu-degree">{edu.degree}</h3>
							<span class="mono edu-date">{edu.date}</span>
						</div>
						<div class="edu-school">{edu.institution}</div>
						{#if edu.note}
							<p class="edu-note">{edu.note}</p>
						{/if}
					</div>
				{/each}
			</div>
		</section>
	</div>
</section>

<style>
	.resume-header {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 24px;
		flex-wrap: wrap;
		padding-bottom: 28px;
		border-bottom: 1px solid var(--border-strong);
	}

	.resume-name {
		font-size: clamp(2rem, 4vw, 2.65rem);
		font-weight: 800;
		margin-top: 6px;
	}

	.resume-subtitle {
		margin-top: 6px;
		font-size: 1.05rem;
		font-weight: 500;
		color: var(--ink-secondary);
	}

	.contact-row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 10px;
		margin-top: 12px;
		font-size: 0.9rem;
		color: var(--ink-muted);
	}

	.resume-section {
		padding-top: 36px;
	}

	.section-heading {
		font-size: 0.85rem;
		font-family: 'JetBrains Mono', ui-monospace, monospace;
		text-transform: uppercase;
		letter-spacing: 0.08em;
		color: var(--accent);
		margin-bottom: 16px;
	}

	.summary-text {
		font-size: 1.02rem;
		line-height: 1.7;
	}

	.competency-grid {
		display: flex;
		flex-wrap: wrap;
		gap: 8px;
	}

	.company-list {
		display: flex;
		flex-direction: column;
		gap: 36px;
	}

	.company-header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 12px;
		padding-bottom: 10px;
		border-bottom: 1px solid var(--border-subtle);
		margin-bottom: 20px;
	}

	.company-name {
		font-size: 1.35rem;
		font-weight: 700;
	}

	.company-period {
		font-size: 0.8125rem;
		color: var(--ink-muted);
	}

	.roles-timeline {
		display: flex;
		flex-direction: column;
		gap: 24px;
		padding-left: 18px;
		border-left: 2px solid var(--border-subtle);
	}

	.role-header {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		flex-wrap: wrap;
		gap: 8px;
		margin-bottom: 8px;
	}

	.role-title {
		font-size: 1.0625rem;
		font-weight: 700;
	}

	.role-period {
		font-size: 0.8rem;
		color: var(--ink-muted);
	}

	.role-highlights {
		margin: 0;
		padding-left: 18px;
		display: flex;
		flex-direction: column;
		gap: 7px;
		color: var(--ink-secondary);
		font-size: 0.96rem;
		line-height: 1.6;
	}

	.education-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 16px;
	}

	.edu-card {
		padding: 18px 20px;
		border-radius: 12px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-subtle);
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.edu-top {
		display: flex;
		justify-content: space-between;
		align-items: baseline;
		gap: 8px;
	}

	.edu-degree {
		font-size: 1rem;
		font-weight: 700;
	}

	.edu-date {
		font-size: 0.75rem;
		color: var(--ink-muted);
		flex-shrink: 0;
	}

	.edu-school {
		font-size: 0.9rem;
		font-weight: 500;
		color: var(--ink-secondary);
	}

	.edu-note {
		font-size: 0.84rem;
		color: var(--ink-muted);
		margin-top: 4px;
	}

	@media (max-width: 680px) {
		.education-grid {
			grid-template-columns: 1fr;
		}
	}
</style>
