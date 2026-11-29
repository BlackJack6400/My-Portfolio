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
	<title>About — {profile.displayName}</title>
	<meta
		name="description"
		content="About Jack Galloway — Principal UX Designer, Cyberpsychology Ph.D. candidate, and frontend-fluent product thinker."
	/>
</svelte:head>

<section class="section about-hero">
	<div class="container-narrow">
		<span class="eyebrow">About Me</span>
		<h1 class="page-title">Psychology, systems thinking, and friendly craft.</h1>

		<div class="bio-layout">
			<div class="avatar-slot" aria-label="Portrait photo placeholder">
				<span class="avatar-initials">JG</span>
				<span class="avatar-hint">Headshot</span>
			</div>

			<div class="bio-copy">
				{#each profile.about.intro as paragraph}
					<p>{paragraph}</p>
				{/each}
			</div>
		</div>
	</div>
</section>

<section class="section hobbies-section">
	<div class="container-narrow">
		<span class="eyebrow">Beyond Work</span>
		<h2 class="section-heading">Life Outside the Screen</h2>
		<p class="hobbies-text">{profile.about.hobbies}</p>

		<div class="photo-grid">
			<figure class="photo-slot">
				<div class="photo-box">
					<span>Track Day Mustang</span>
					<small>/static/images/mustang-track.jpg</small>
				</div>
				<figcaption>Chasing clean lines on the track.</figcaption>
			</figure>

			<figure class="photo-slot">
				<div class="photo-box">
					<span>Playing Drums</span>
					<small>/static/images/drums.jpg</small>
				</div>
				<figcaption>Playing along to favorite rock sets.</figcaption>
			</figure>
		</div>
	</div>
</section>

<section id="contact" class="section contact-section">
	<div class="container-narrow">
		<div class="contact-card">
			<span class="eyebrow">Say Hello</span>
			<h2 class="section-heading">Let’s Connect</h2>
			<p class="contact-intro">
				I’m open to Principal or Senior UX and Product Design roles. Email or LinkedIn is the fastest way to reach me.
			</p>

			<a href="mailto:{profile.email}" class="contact-email">{profile.email}</a>

			<div class="quick-contact">
				<a href="mailto:{profile.email}" class="btn btn-primary">Email Me →</a>
				<button type="button" class="btn btn-secondary" onclick={copyEmail}>
					{copied ? '✓ Copied!' : 'Copy Email'}
				</button>
				<a href={profile.linkedin} target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
					LinkedIn ↗
				</a>
				<a href="{base}/resume" class="btn btn-ghost">Resume →</a>
			</div>
		</div>
	</div>
</section>

<style>
	.page-title {
		font-size: clamp(2rem, 4vw, 2.7rem);
		font-weight: 800;
		margin-top: 6px;
	}

	.bio-layout {
		display: grid;
		grid-template-columns: 164px minmax(0, 1fr);
		gap: 28px;
		align-items: start;
		margin-top: 28px;
	}

	.avatar-slot {
		aspect-ratio: 1;
		border-radius: 28px;
		background: linear-gradient(145deg, var(--bg-subtle), var(--accent-soft));
		border: 1.5px dashed var(--border-strong);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 16px;
		gap: 4px;
	}

	.avatar-initials {
		font-family: 'Nunito', sans-serif;
		font-size: 2.1rem;
		font-weight: 800;
		color: var(--accent-text);
	}

	.avatar-hint {
		font-size: 0.78rem;
		font-weight: 600;
		color: var(--ink-muted);
	}

	.bio-copy {
		display: flex;
		flex-direction: column;
		gap: 16px;
		font-size: 1.04rem;
		line-height: 1.7;
	}

	.hobbies-section {
		background-color: var(--bg-surface);
		border-top: 1px solid var(--border-subtle);
		border-bottom: 1px solid var(--border-subtle);
	}

	.section-heading {
		font-size: clamp(1.5rem, 2.8vw, 1.9rem);
		font-weight: 800;
		margin-top: 4px;
	}

	.hobbies-text {
		margin-top: 12px;
		font-size: 1.02rem;
		line-height: 1.7;
	}

	.photo-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 20px;
		margin-top: 24px;
	}

	.photo-slot {
		margin: 0;
		display: flex;
		flex-direction: column;
		gap: 8px;
	}

	.photo-box {
		aspect-ratio: 4 / 3;
		border-radius: 22px;
		background: linear-gradient(145deg, var(--bg-subtle), var(--accent-soft));
		border: 1.5px dashed var(--border-strong);
		display: flex;
		flex-direction: column;
		align-items: center;
		justify-content: center;
		text-align: center;
		padding: 20px;
		gap: 6px;
		color: var(--ink-primary);
		font-family: 'Nunito', sans-serif;
		font-weight: 800;
	}

	.photo-box small {
		font-family: 'Plus Jakarta Sans', sans-serif;
		font-size: 0.75rem;
		font-weight: 500;
		color: var(--ink-muted);
	}

	.photo-slot figcaption {
		font-size: 0.875rem;
		color: var(--ink-muted);
	}

	.contact-section {
		scroll-margin-top: 80px;
	}

	.contact-card {
		padding: 36px;
		border-radius: 26px;
		background: linear-gradient(135deg, var(--bg-surface), var(--accent-soft));
		border: 1.5px solid var(--border-strong);
		box-shadow: var(--shadow-sm);
		display: flex;
		flex-direction: column;
		gap: 12px;
	}

	.contact-intro {
		font-size: 1rem;
		line-height: 1.65;
		max-width: 540px;
	}

	.contact-email {
		font-family: 'Nunito', sans-serif;
		font-size: clamp(1.3rem, 2.5vw, 1.65rem);
		font-weight: 800;
		color: var(--ink-primary);
		word-break: break-word;
		margin-block: 4px;
	}

	.contact-email:hover {
		color: var(--accent);
	}

	.quick-contact {
		display: flex;
		flex-wrap: wrap;
		gap: 10px;
		margin-top: 6px;
	}

	@media (max-width: 680px) {
		.bio-layout,
		.photo-grid {
			grid-template-columns: 1fr;
		}
		.avatar-slot {
			max-width: 150px;
		}
		.contact-card {
			padding: 26px 22px;
		}
	}
</style>
