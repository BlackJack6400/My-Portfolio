<script lang="ts">
	import { base } from '$app/paths';
	import { profile } from '$lib/data/profile';
	const year = new Date().getFullYear();
</script>

<footer class="site-footer">
	<div class="container footer-inner">
		<div class="footer-left">
			<div class="footer-brand">{profile.displayName}</div>
			<p class="footer-note">
				{profile.title} · {profile.location}
			</p>
			<div class="status-pill">
				<span class="status-dot" aria-hidden="true"></span>
				<span>{profile.availability}</span>
			</div>
		</div>

		<div class="footer-right">
			<nav class="footer-links" aria-label="Footer navigation">
				<a href="{base}/">Work</a>
				<a href="{base}/resume">Resume</a>
				<a href="{base}/about">About & Contact</a>
				<a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
				<a href="mailto:{profile.email}">Email</a>
			</nav>
			<p class="footer-meta mono">
				© {year} {profile.displayName} · Built with SvelteKit & semantic tokens
			</p>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		border-top: 1px solid var(--border-subtle);
		background-color: var(--bg-surface);
		padding-block: 44px;
		margin-top: 48px;
	}

	.footer-inner {
		display: flex;
		justify-content: space-between;
		align-items: flex-start;
		gap: 32px;
		flex-wrap: wrap;
	}

	.footer-left {
		display: flex;
		flex-direction: column;
		gap: 8px;
		max-width: 460px;
	}

	.footer-brand {
		font-size: 1.0625rem;
		font-weight: 700;
		color: var(--ink-primary);
		letter-spacing: -0.02em;
	}

	.footer-note {
		font-size: 0.9rem;
		color: var(--ink-muted);
	}

	.status-pill {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		margin-top: 4px;
		font-size: 0.8125rem;
		font-weight: 500;
		color: var(--success-ink);
		background-color: var(--success-bg);
		border: 1px solid var(--success-border);
		padding: 5px 11px;
		border-radius: 999px;
		width: fit-content;
	}

	.status-dot {
		width: 7px;
		height: 7px;
		border-radius: 50%;
		background-color: #10b981;
		flex-shrink: 0;
	}

	.footer-right {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 14px;
	}

	.footer-links {
		display: flex;
		flex-wrap: wrap;
		gap: 20px;
		font-size: 0.9rem;
		font-weight: 500;
	}

	.footer-links a {
		color: var(--ink-secondary);
	}

	.footer-links a:hover {
		color: var(--accent);
	}

	.footer-meta {
		font-size: 0.75rem;
		color: var(--ink-muted);
	}

	@media (max-width: 720px) {
		.footer-right {
			align-items: flex-start;
		}
	}
</style>
