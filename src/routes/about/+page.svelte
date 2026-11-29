<script lang="ts">
	import { base } from '$app/paths';
	import { profile } from '$lib/data/profile';

	let copied = $state(false);

	async function copyEmail() {
		try {
			await navigator.clipboard.writeText(profile.email);
			copied = true;
			setTimeout(() => (copied = false), 2200);
		} catch {
			window.location.href = `mailto:${profile.email}`;
		}
	}
</script>

<svelte:head>
	<title>About & Contact — {profile.displayName}</title>
	<meta
		name="description"
		content="About Jack Galloway — Principal UX Designer, Cyberpsychology Ph.D. candidate, and frontend-fluent product thinker."
	/>
</svelte:head>

<section class="section about-hero">
	<div class="container-narrow">
		<span class="eyebrow">About Me</span>
		<h1 class="page-title">Psychology, systems thinking, and building things that work.</h1>

		<div class="bio-layout">
			<div class="avatar-slot" aria-label="Portrait photo placeholder">
				<span class="mono avatar-initials">JG</span>
				<span class="avatar-hint">Drop headshot in /static/images/headshot.jpg</span>
			</div>

			<div class="bio-copy">
				{#each profile.about.intro as paragraph}
					<p>{paragraph}</p>
				{/each}
			</div>
		</div>

		<div class="bridge-card">
			<span class="mono bridge-eyebrow">WHY THIS COMBINATION MATTERS</span>
			<p>
				Pairing a <strong>Ph.D. track in Cyberpsychology</strong> with <strong>7+ years of enterprise UX leadership</strong> and <strong>hands-on frontend engineering</strong> lets me move effortlessly between user behavior, product strategy, and technical execution.
			</p>
		</div>
	</div>
</section>

<section class="section hobbies-section">
	<div class="container-narrow">
		<span class="eyebrow">Beyond the Screen</span>
		<h2 class="section-heading">Interests & Hobbies</h2>
		<p class="hobbies-text">{profile.about.hobbies}</p>

		<div class="photo-grid">
			<figure class="photo-slot">
				<div class="photo-box">
					<span class="mono">PHOTO 01</span>
					<span>Track Day / Autocross Mustang</span>
					<small>/static/images/mustang-track.jpg</small>
				</div>
				<figcaption>On the track — chasing clean lines and mechanical feel.</figcaption>
			</figure>

			<figure class="photo-slot">
				<div class="photo-box">
					<span class="mono">PHOTO 02</span>
					<span>Playing Drums Live</span>
					<small>/static/images/drums.jpg</small>
				</div>
				<figcaption>Behind the kit — playing along to favorite rock sets.</figcaption>
			</figure>
		</div>
	</div>
</section>

<section id="contact" class="section contact-section">
	<div class="container-narrow">
		<span class="eyebrow">Get in Touch</span>
		<h2 class="section-heading">Let’s Talk About Your Team</h2>
		<p class="contact-intro">
			I’m actively exploring <strong>Principal / Senior UX Designer</strong>, <strong>Product Designer</strong>, and <strong>Design-Focused Product Manager</strong> opportunities. The fastest way to reach me is by email or LinkedIn.
		</p>

		<div class="contact-card">
			<div class="contact-primary">
				<span class="mono contact-label">DIRECT EMAIL</span>
				<a href="mailto:{profile.email}" class="contact-email">{profile.email}</a>
			</div>

			<div class="quick-contact">
				<a href="mailto:{profile.email}" class="btn btn-primary">Email Me →</a>
				<button type="button" class="btn btn-secondary" onclick={copyEmail}>
					{copied ? '✓ Email Copied' : 'Copy Email'}
				</button>
				<a href={profile.linkedin} target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
					LinkedIn ↗
				</a>
				<a href="{base}/resume" class="btn btn-ghost">View Resume →</a>
			</div>
		</div>
	</div>
</section>

<style>
	.page-title {
		font-size: clamp(2rem, 4vw, 2.75rem);
		font-weight: 800;
		margin-top: 8px;
	}

	.bio-layout {
		display: grid;
		grid-template-columns: 180px minmax(0, 1fr);
		gap: 32px;
		align-items: start;
		margin-top: 32px;
	}

	.avatar-slot {
		aspect-ratio: 1;
		border-radius: 18px;
		background-color: var(--bg-subtle);
		border: 1px dashed var(--border-strong);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 16px;
		gap: 8px;
	}

	.avatar-initials {
		font-size: 2rem;
		font-weight: 700;
		color: var(--accent);
	}

	.avatar-hint {
		font-size: 0.72rem;
		color: var(--ink-muted);
		line-height: 1.4;
	}

	.bio-copy {
		display: flex;
		flex-direction: column;
		gap: 16px;
		font-size: 1.04rem;
		line-height: 1.75;
	}

	.bridge-card {
		margin-top: 32px;
		padding: 24px 26px;
		border-radius: 14px;
		background-color: var(--accent-soft);
		border: 1px solid var(--accent-border);
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.bridge-eyebrow {
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		color: var(--accent);
	}

	.bridge-card p {
		color: var(--ink-primary);
		font-size: 0.98rem;
		line-height: 1.65;
	}

	.hobbies-section {
		background-color: var(--bg-surface);
		border-top: 1px solid var(--border-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.section-heading {
		font-size: clamp(1.5rem, 2.8vw, 1.95rem);
		font-weight: 700;
		margin-top: 8px;
	}

	.hobbies-text {
		margin-top: 14px;
		font-size: 1.02rem;
		line-height: 1.75;
	}

	.photo-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 20px;
		margin-top: 28px;
	}

	.photo-slot {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 10px;
	}

	.photo-box {
		aspect-ratio: 4 / 3;
		border-radius: 14px;
		background-color: var(--bg-subtle);
		background-image: radial-gradient(var(--grid-dot) 1.2px, transparent 1.2px);
		background-size: 16px 16px;
		border: 1px dashed var(--border-strong);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 20px;
		gap: 6px;
		color: var(--ink-primary);
		font-weight: 600;
	}

	.photo-box .mono {
		font-size: 0.7rem;
		color: var(--accent);
	}

	.photo-box small {
		font-size: 0.75rem;
		font-weight: 400;
		color: var(--ink-muted);
	}

	.photo-slot figcaption {
		font-size: 0.875rem;
		color: var(--ink-muted);
	}

	.contact-section {
		scroll-margin-top: 80px;
	}

	.contact-intro {
		margin-top: 12px;
		font-size: 1.02rem;
		line-height: 1.7;
	}

	.contact-card {
		margin-top: 24px;
		padding: 28px;
		border-radius: 16px;
		background-color: var(--bg-surface);
		border: 1px solid var(--border-strong);
		box-shadow: var(--shadow-sm);
		display: flex;
		flex-direction: column;
		gap: 20px;
	}

	.contact-primary {
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.contact-label {
		font-size: 0.72rem;
		font-weight: 700;
		letter-spacing: 0.06em;
		color: var(--ink-muted);
	}

	.contact-email {
		font-size: clamp(1.25rem, 2.5vw, 1.6rem);
		font-weight: 700;
		letter-spacing: -0.02em;
		color: var(--ink-primary);
		word-break: break-word;
	}

	.contact-email:hover {
		color: var(--accent);
	}

	.quick-contact {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
	}

	@media (max-width: 680px) {
		.bio-layout,
		.photo-grid {
			grid-template-columns: 1fr;
		}
		.avatar-slot {
			max-width: 180px;
		}
	}
</style>
