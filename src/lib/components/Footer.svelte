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
		</div>

		<div class="footer-right">
			<nav class="footer-links" aria-label="Footer navigation">
				<a href="{base}/">Work</a>
				<a href="{base}/resume">Resume</a>
				<a href="{base}/about">About</a>
				<a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
				<a href="mailto:{profile.email}">Email</a>
			</nav>
			<p class="footer-meta">© {year} {profile.displayName}</p>
		</div>
	</div>
</footer>

<style>
	.site-footer {
		border-top: 1px solid var(--border-subtle);
		background-color: var(--bg-surface);
		padding-block: 36px;
		margin-top: 40px;
	}

	.footer-inner {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 24px;
		flex-wrap: wrap;
	}

	.footer-left {
		display: flex;
		flex-direction: column;
		gap: 4px;
	}

	.footer-brand {
		font-family: 'Nunito', sans-serif;
		font-size: 1.08rem;
		font-weight: 800;
		color: var(--ink-primary);
	}

	.footer-note {
		font-size: 0.9rem;
		color: var(--ink-muted);
	}

	.footer-right {
		display: flex;
		flex-direction: column;
		align-items: flex-end;
		gap: 10px;
	}

	.footer-links {
		display: flex;
		flex-wrap: wrap;
		gap: 18px;
		font-size: 0.92rem;
		font-weight: 600;
	}

	.footer-links a {
		color: var(--ink-secondary);
	}

	.footer-links a:hover {
		color: var(--accent);
	}

	.footer-meta {
		font-size: 0.8rem;
		color: var(--ink-muted);
	}

	@media (max-width: 720px) {
		.footer-right {
			align-items: flex-start;
		}
	}
</style>
