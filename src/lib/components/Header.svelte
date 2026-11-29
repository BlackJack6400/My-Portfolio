<script lang="ts">
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { profile } from '$lib/data/profile';
	import { onMount } from 'svelte';

	let theme = $state<'light' | 'dark'>('light');
	let mobileOpen = $state(false);

	const navItems = [
		{ label: 'Work', href: `${base}/` },
		{ label: 'Resume', href: `${base}/resume` },
		{ label: 'About', href: `${base}/about` }
	];

	onMount(() => {
		const current = document.documentElement.getAttribute('data-theme');
		theme = current === 'dark' ? 'dark' : 'light';
	});

	function toggleTheme() {
		theme = theme === 'light' ? 'dark' : 'light';
		document.documentElement.setAttribute('data-theme', theme);
		try {
			localStorage.setItem('jg-theme', theme);
		} catch {}
	}

	function isActive(href: string) {
		const path = page.url.pathname;
		const homePath = `${base}/`;
		if (href === homePath) {
			return path === homePath || path === base || path.startsWith(`${base}/projects/`);
		}
		return path === href;
	}
</script>

<header class="site-header">
	<div class="container header-inner">
		<a href="{base}/" class="brand" onclick={() => (mobileOpen = false)}>
			<span class="brand-mark mono" aria-hidden="true">JG</span>
			<span class="brand-text">
				<span class="brand-name">{profile.displayName}</span>
				<span class="brand-role">Principal UX Designer</span>
			</span>
		</a>

		<nav class="desktop-nav" aria-label="Primary navigation">
			{#each navItems as item}
				<a
					href={item.href}
					class="nav-link"
					class:active={isActive(item.href)}
					aria-current={isActive(item.href) ? 'page' : undefined}
				>
					{item.label}
				</a>
			{/each}

			<button
				type="button"
				class="theme-toggle"
				onclick={toggleTheme}
				aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
				title={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
			>
				{#if theme === 'light'}
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
					</svg>
				{:else}
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2" /><path d="M12 20v2" />
						<path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
						<path d="M2 12h2" /><path d="M20 12h2" />
						<path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
					</svg>
				{/if}
			</button>
		</nav>

		<div class="mobile-controls">
			<button
				type="button"
				class="theme-toggle"
				onclick={toggleTheme}
				aria-label={theme === 'light' ? 'Switch to dark theme' : 'Switch to light theme'}
			>
				{#if theme === 'light'}
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
					</svg>
				{:else}
					<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
						<circle cx="12" cy="12" r="4" />
						<path d="M12 2v2" /><path d="M12 20v2" />
						<path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" />
						<path d="M2 12h2" /><path d="M20 12h2" />
						<path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" />
					</svg>
				{/if}
			</button>

			<button
				type="button"
				class="menu-toggle"
				onclick={() => (mobileOpen = !mobileOpen)}
				aria-expanded={mobileOpen}
				aria-label="Toggle navigation menu"
			>
				{#if mobileOpen}
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
						<path d="M18 6 6 18" /><path d="m6 6 12 12" />
					</svg>
				{:else}
					<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
						<path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" />
					</svg>
				{/if}
			</button>
		</div>
	</div>

	{#if mobileOpen}
		<nav class="mobile-nav container" aria-label="Mobile navigation">
			{#each navItems as item}
				<a
					href={item.href}
					class="mobile-link"
					class:active={isActive(item.href)}
					aria-current={isActive(item.href) ? 'page' : undefined}
					onclick={() => (mobileOpen = false)}
				>
					{item.label}
				</a>
			{/each}
		</nav>
	{/if}
</header>

<style>
	.site-header {
		position: sticky;
		top: 0;
		z-index: 50;
		background-color: color-mix(in srgb, var(--bg-canvas) 88%, transparent);
		backdrop-filter: blur(12px);
		border-bottom: 1px solid var(--border-subtle);
	}

	.header-inner {
		display: flex;
		align-items: center;
		justify-content: space-between;
		height: 72px;
		gap: 16px;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 12px;
		color: var(--ink-primary);
	}

	.brand:hover {
		color: var(--ink-primary);
	}

	.brand-mark {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 36px;
		height: 36px;
		border-radius: 10px;
		background-color: var(--ink-primary);
		color: var(--bg-canvas);
		font-size: 0.875rem;
		font-weight: 700;
		letter-spacing: -0.04em;
	}

	.brand-text {
		display: flex;
		flex-direction: column;
	}

	.brand-name {
		font-size: 1rem;
		font-weight: 700;
		letter-spacing: -0.02em;
		line-height: 1.2;
	}

	.brand-role {
		font-size: 0.75rem;
		color: var(--ink-muted);
		line-height: 1.2;
	}

	.desktop-nav {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.nav-link {
		padding: 8px 14px;
		border-radius: 8px;
		font-size: 0.9375rem;
		font-weight: 500;
		color: var(--ink-secondary);
		transition:
			background-color 0.15s ease,
			color 0.15s ease;
	}

	.nav-link:hover {
		background-color: var(--bg-subtle);
		color: var(--ink-primary);
	}

	.nav-link.active {
		color: var(--accent);
		background-color: var(--accent-soft);
		font-weight: 600;
	}

	.theme-toggle,
	.menu-toggle {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		width: 38px;
		height: 38px;
		border-radius: 9px;
		border: 1px solid var(--border-subtle);
		background-color: var(--bg-surface);
		color: var(--ink-secondary);
		cursor: pointer;
		transition:
			background-color 0.15s ease,
			color 0.15s ease,
			border-color 0.15s ease;
	}

	.theme-toggle {
		margin-left: 8px;
	}

	.theme-toggle:hover,
	.menu-toggle:hover {
		background-color: var(--bg-subtle);
		color: var(--ink-primary);
		border-color: var(--border-strong);
	}

	.mobile-controls {
		display: none;
		align-items: center;
		gap: 8px;
	}

	.mobile-nav {
		display: none;
		flex-direction: column;
		gap: 4px;
		padding-bottom: 16px;
		border-top: 1px solid var(--border-subtle);
		padding-top: 12px;
	}

	.mobile-link {
		padding: 10px 12px;
		border-radius: 8px;
		font-weight: 500;
		color: var(--ink-secondary);
	}

	.mobile-link.active {
		background-color: var(--accent-soft);
		color: var(--accent);
		font-weight: 600;
	}

	@media (max-width: 720px) {
		.desktop-nav {
			display: none;
		}
		.mobile-controls {
			display: flex;
		}
		.mobile-nav {
			display: flex;
		}
	}
</style>
