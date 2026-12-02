export type ProjectCategory =
	| 'Design Systems'
	| 'Enterprise Workflows'
	| '0→1 Mobile'
	| 'Side Project';

export type SchematicType = 'design-system' | 'scheduler' | 'inspection' | 'travelers';

export interface CaseStudyHighlight {
	label: string;
	value: string;
	detail: string;
}

export interface CaseStudyBlock {
	heading: string;
	body: string;
}

export interface CaseStudySection {
	id: string;
	title: string;
	intro?: string;
	items?: CaseStudyBlock[];
	callout?: {
		label: string;
		text: string;
	};
}

export interface CaseStudyArtifact {
	title: string;
	caption: string;
	image?: string;
	aspect?: 'wide' | 'tablet' | 'mobile';
}

export interface ProjectCaseStudy {
	slug: string;
	title: string;
	shortTitle: string;
	tagline?: string;
	category: ProjectCategory;
	tags: string[];
	role: string;
	timeline: string;
	platform: string;
	organization: string;
	summary: string;
	impactHighlight: string;
	schematic: SchematicType;
	heroImage?: string;
	heroFit?: 'cover' | 'contain';
	tldr: {
		problem: string;
		approach: string;
		outcome: string;
	};
	highlights: CaseStudyHighlight[];
	sections: CaseStudySection[];
	artifacts: CaseStudyArtifact[];
}

export const projects: ProjectCaseStudy[] = [
	{
		slug: 'design-system',
		title: 'Facilitron Design System',
		shortTitle: 'Facilitron Design System',
		category: 'Design Systems',
		tags: ['Design Systems', 'WCAG AA/AAA', 'Governance'],
		role: 'Principal UX Designer',
		timeline: '2024 — Present',
		platform: 'Web & Native Mobile',
		organization: 'Facilitron',
		summary:
			'Rebuilt our multi-product design system from the ground up with accessible tokens, Light & Dark modes, and clear team governance.',
		impactHighlight: 'Brought legacy palette from failing contrast to WCAG AA/AAA compliance',
		schematic: 'design-system',
		heroImage: '/images/DesignSystemHero.jpg',
		heroFit: 'cover',
		tldr: {
			problem:
				'Growing products lacked shared components and relied on a legacy palette that failed baseline WCAG AA contrast.',
			approach:
				'Rebuilt semantic tokens with Light/Dark modes, organized a variant-driven Figma library, and set up review rituals with engineering.',
			outcome:
				'Removed accessibility blockers across core products and gave design and engineering one shared source of truth.'
		},
		highlights: [
			{
				label: 'Accessibility',
				value: 'WCAG AA → AAA',
				detail: 'Every semantic token passes AA, with most achieving AAA contrast.'
			},
			{
				label: 'Token Library',
				value: '138+ Variables',
				detail: 'Colors, typography, and spacing built with Light & Dark mode parity.'
			},
			{
				label: 'Before → After',
				value: 'Ad-hoc → Unified',
				detail: 'Replaced one-off UI builds with documented, shared Figma & code patterns.'
			}
		],
		sections: [
			{
				id: 'challenge',
				title: 'The Challenge',
				items: [
					{
						heading: 'Missing Core Components',
						body: 'Teams were recreating similar UI patterns independently, causing visual and interaction drift across products.'
					},
					{
						heading: 'Accessibility Debt',
						body: 'A full audit showed our legacy colors failed baseline WCAG AA contrast—a major barrier for public-sector and school users.'
					}
				]
			},
			{
				id: 'solution',
				title: 'What I Built',
				items: [
					{
						heading: 'Accessible Token Architecture',
						body: 'Recalibrated all semantic color tokens to pass WCAG AA/AAA and wired Light/Dark themes with Figma variables.'
					},
					{
						heading: 'Organized Component Library',
						body: 'Structured primitives and patterns into dedicated Figma pages with clear states, variants, and usage guidelines.'
					},
					{
						heading: 'Shared Governance Loop',
						body: 'Created a lightweight review process with product and engineering so new patterns evolve intentionally.'
					}
				]
			},
			{
				id: 'outcome',
				title: 'What Changed',
				items: [
					{
						heading: 'Accessible by Default',
						body: 'Teams no longer have to manually check contrast—accessible color pairings are baked into the tokens.'
					},
					{
						heading: 'Faster, Cleaner Handoffs',
						body: 'Shared naming and in-file documentation cut back-and-forth questions between designers and engineers.'
					}
				]
			}
		],
		artifacts: [
			{
				title: 'Checkbox Component Matrix',
				caption: 'Inactive, indeterminate, and active states mapped across default, hover, focus, and disabled.',
				image: '/images/DesignSystem1.jpg',
				aspect: 'wide'
			},
			{
				title: 'Input Field Variants & States',
				caption: 'Default, dropdown, error, success, filter, and search inputs across every interactive state.',
				image: '/images/DesignSystem2.jpg',
				aspect: 'wide'
			},
			{
				title: 'Modal Dialog Patterns',
				caption: 'Standard, warning, destructive, and confirmation dialogs built for enterprise consistency.',
				image: '/images/DesignSystem3.jpg',
				aspect: 'wide'
			}
		]
	},
	{
		slug: 'employee-scheduler',
		title: 'Employee Scheduler Redesign',
		shortTitle: 'Employee Scheduler',
		category: 'Enterprise Workflows',
		tags: ['Enterprise SaaS', 'Workflow UX', 'Direct Manipulation'],
		role: 'Senior / Principal UX Designer',
		timeline: '2024',
		platform: 'Enterprise Web App',
		organization: 'Facilitron',
		summary:
			'Turned a confusing drag-and-drop scheduling grid into a clear, context-preserving workspace for daily operations.',
		impactHighlight: 'Eliminated lost scroll context and made scheduling self-explanatory',
		schematic: 'scheduler',
		heroImage: '/images/SchedulerHero.jpg',
		heroFit: 'cover',
		tldr: {
			problem:
				'Managers struggled with ambiguous filters, an unclear job queue, and losing date/name headers whenever they scrolled.',
			approach:
				'Scoped filters directly beside what they control, locked sticky headers and panels, and added direct drag-and-drop with hover previews.',
			outcome:
				'Managers can now scan, assign, and update daily work orders smoothly without losing their place or needing support.'
		},
		highlights: [
			{
				label: 'Interaction Shift',
				value: 'Direct Drag & Drop',
				detail: 'Clear drop zones, hover detail previews, and quick in-place modal edits.'
			},
			{
				label: 'Spatial Context',
				value: 'Always Visible',
				detail: 'Sticky unassigned queue, sticky date headers, and collapsible technician list.'
			},
			{
				label: 'Before → After',
				value: 'Guesswork → Clarity',
				detail: 'Separated queue vs. calendar filters so every control explains itself.'
			}
		],
		sections: [
			{
				id: 'challenge',
				title: 'What Was Broken',
				items: [
					{
						heading: 'Confusing Filters',
						body: 'Managers couldn’t tell whether a filter affected the job queue or the calendar, or that multi-select was supported.'
					},
					{
						heading: 'Lost Context While Scrolling',
						body: 'Scrolling horizontally hid the job queue and technician names; scrolling vertically hid the dates—making mis-drops easy.'
					}
				]
			},
			{
				id: 'solution',
				title: 'Key Design Decisions',
				items: [
					{
						heading: 'Self-Explanatory Filters',
						body: 'Placed queue filters and calendar filters directly beside the panels they control, with clear labels and multi-select.'
					},
					{
						heading: 'Sticky Navigation & 1-Week Focus',
						body: 'Locked the job list and date headers in place and added one-click jumps (Today, Last Week, Next Week).'
					},
					{
						heading: 'Hover Previews & Inline Edits',
						body: 'Let managers inspect work-order details on hover and edit status or assignee in-place without leaving the grid.'
					}
				]
			},
			{
				id: 'outcome',
				title: 'Takeaway',
				callout: {
					label: 'Key Lesson',
					text: 'In dense enterprise tools, the biggest win rarely comes from adding features—it comes from removing disorientation so system state is obvious at a glance.'
				}
			}
		],
		artifacts: [
			{
				title: 'Sticky Grid & Scoped Filters',
				caption: 'Unassigned orders stay visible beside the 1-week schedule, with dedicated filters for each panel.',
				image: '/images/Scheduler1.jpg',
				aspect: 'wide'
			},
			{
				title: 'Hover Detail Preview',
				caption: 'Inspect location, priority, and work-order dates on hover without leaving the calendar.',
				image: '/images/Scheduler2.jpg',
				aspect: 'wide'
			},
			{
				title: 'Inline Worker Availability',
				caption: 'Add technician conditions like Sick or Vacation directly inside the schedule row.',
				image: '/images/Scheduler3.jpg',
				aspect: 'wide'
			}
		]
	},
	{
		slug: 'inspection-app',
		title: 'Offline-First Inspection Platform',
		shortTitle: 'Inspection App',
		category: '0→1 Mobile',
		tags: ['0→1 Mobile', 'Field Research', 'Offline-First'],
		role: 'Principal UX Designer',
		timeline: '2023 — 2025',
		platform: 'iOS / iPadOS & Web Admin',
		organization: 'Facilitron',
		summary:
			'Evolved a rigid single-use checklist into a flexible, offline-first mobile platform shaped by shadowing school fire inspectors.',
		impactHighlight: 'Replaced paper cheat sheets and manual post-walkthrough report rebuilding',
		schematic: 'inspection',
		heroImage: '/images/InspectionHero.jpg',
		heroFit: 'cover',
		tldr: {
			problem:
				'The v1 checklist broke offline, required too many taps per violation, and exported PDFs that failed fire marshal review.',
			approach:
				'Shadowed fire inspectors on-site, then designed offline-first capture, pass-by-default logging, plain-language templates, and a custom report builder.',
			outcome:
				'Inspectors can log issues on-site with zero signal, turn findings into repair requests in one tap, and export compliance-ready reports from mobile.'
		},
		highlights: [
			{
				label: 'Research Method',
				value: 'Field Shadowing',
				detail: 'Walked live school fire inspections to uncover real-world tap fatigue.'
			},
			{
				label: 'Architecture',
				value: '100% Offline-First',
				detail: 'Search, photos, and violation templates work in basements and dead zones.'
			},
			{
				label: 'Before → After',
				value: 'Paper → 1-Tap Flow',
				detail: 'Turned multi-step duplicate entry into photo-first capture and 1-tap repairs.'
			}
		],
		sections: [
			{
				id: 'discovery',
				title: 'What Field Shadowing Revealed',
				callout: {
					label: 'The Turning Point',
					text: 'Logging one violation took so many taps that inspectors abandoned the app mid-walkthrough, snapped raw phone photos, and rebuilt reports from memory later using a handwritten paper cheat sheet.'
				},
				items: [
					{
						heading: 'Dead Zones Broke the Flow',
						body: 'Basements and concrete school buildings dropped connections, blocking photo uploads and repair requests.'
					},
					{
						heading: 'Exports Failed Compliance',
						body: 'Legacy PDFs crammed multiple violations into one row and couldn’t be exported directly from a phone.'
					}
				]
			},
			{
				id: 'solution',
				title: 'How We Rebuilt It',
				items: [
					{
						heading: 'Pass by Default, Log by Exception',
						body: 'Inspectors swipe to pass clean rooms quickly and only slow down when logging a real violation.'
					},
					{
						heading: 'Photo-First Capture & Plain-Language Templates',
						body: 'Start from the camera and pick searchable offline templates (“blocked exit sign”) instead of memorizing fire-code chapters.'
					},
					{
						heading: 'One-Tap Repair Requests',
						body: 'Convert any finding into a pre-filled repair request with photos and location already attached.'
					},
					{
						heading: 'Compliance-Ready Report Builder',
						body: 'Redesigned exports with one violation per row, inline photos, custom agency logos, and direct mobile PDF export.'
					}
				]
			}
		],
		artifacts: [
			{
				title: 'Unified Mobile Calendar & Agenda',
				caption: 'Daily mobile schedule combining inspections alongside Major and Emergency work orders.',
				image: '/images/Inspection1.jpg',
				aspect: 'mobile'
			},
			{
				title: 'Location & Progress Overview',
				caption: 'Structured building list tracking completion progress across campus properties.',
				image: '/images/Inspection2.jpg',
				aspect: 'tablet'
			},
			{
				title: 'Fire & Life Safety Inspection (iPad)',
				caption: 'Expandable buildings with violation counts, photo badges, and a “With Violations Only” filter.',
				image: '/images/Inspection3.jpg',
				aspect: 'tablet'
			}
		]
	},
	{
		slug: 'gomazi',
		title: 'GoMazi',
		shortTitle: 'GoMazi',
		tagline: 'Together, every trip',
		category: 'Side Project',
		tags: ['0→1 Product', 'Mobile UX', 'Full-Stack'],
		role: 'PM, Designer & Engineer',
		timeline: 'Ongoing',
		platform: 'Mobile App',
		organization: 'Personal Project',
		summary:
			'Together, every trip — a collaborative mobile app I’m designing and building to replace messy group chats, spreadsheets, and scattered map pins.',
		impactHighlight: 'End-to-end ownership across product roadmap, UX design, and code',
		schematic: 'travelers',
		heroImage: '/images/GoMazi_AppIcon.jpg',
		heroFit: 'contain',
		tldr: {
			problem:
				'Group trip planning usually falls on one stressed organizer juggling chats, spreadsheets, and maps.',
			approach:
				'Designed a shared mobile workspace combining a lightweight Ideas Board, daily agendas, and built-in expense splitting.',
			outcome:
				'A cohesive Light/Dark mobile product with a phased roadmap from core MVP to AI-assisted itinerary drafting.'
		},
		highlights: [
			{
				label: 'Ownership',
				value: 'End-to-End 0→1',
				detail: 'Product strategy, UX architecture, visual system, and implementation.'
			},
			{
				label: 'Core Experience',
				value: '3 Connected Flows',
				detail: 'Shared Ideas Board, Daily Agenda timeline, and Group Cost Splitting.'
			},
			{
				label: 'Before → After',
				value: 'Scattered → Shared',
				detail: 'Brings voting, schedules, and expenses into one calm mobile workspace.'
			}
		],
		sections: [
			{
				id: 'problem',
				title: 'The Problem',
				intro:
					'Planning a group trip almost always turns into buried chat messages, stalled decisions, and one person stuck managing a spreadsheet.'
			},
			{
				id: 'solution',
				title: 'Product & UX Architecture',
				items: [
					{
						heading: 'Shared Ideas Board',
						body: 'Everyone drops suggestions with tags and lightweight upvotes so the group reaches consensus naturally.'
					},
					{
						heading: 'Daily Agenda Timeline',
						body: 'Clean chronological cards pair times, locations, transit, and costs in one easy-to-scan view.'
					},
					{
						heading: 'Built-In Cost Splitting',
						body: 'Track shared expenses right next to itinerary events instead of opening a separate app.'
					}
				]
			},
			{
				id: 'roadmap',
				title: 'Phased Roadmap',
				items: [
					{
						heading: 'Phase 1 · Core Workspace (Now)',
						body: 'Trip setup, invites, shared Ideas Board, daily itineraries, and expense splitting.'
					},
					{
						heading: 'Phase 2 · Discovery & AI (Next)',
						body: 'Destination inspiration feed and AI-assisted starter itineraries based on group preferences.'
					}
				]
			}
		],
		artifacts: [
			{
				title: 'Onboarding',
				caption: 'Friendly welcome introducing collaborative group trip planning.',
				image: '/images/gomazi_onboarding.jpg',
				aspect: 'mobile'
			},
			{
				title: 'My Trips Dashboard',
				caption: 'Active and upcoming trips at a glance with dates and traveler details.',
				image: '/images/gomazi_myTrips.jpg',
				aspect: 'mobile'
			},
			{
				title: 'Trip Details & Daily Agenda',
				caption: 'Chronological schedule keeping activities, locations, and plans in one place.',
				image: '/images/gomazi_tripDetail.jpg',
				aspect: 'mobile'
			},
			{
				title: 'Add Event Flow',
				caption: 'Quick event creation for adding activities, times, and notes to a trip.',
				image: '/images/gomazi_addEvent.jpg',
				aspect: 'mobile'
			},
			{
				title: 'Invite Travelers',
				caption: 'Simple invite flow so everyone can collaborate on the trip together.',
				image: '/images/gomazi_invite.jpg',
				aspect: 'mobile'
			}
		]
	}
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
	return projects.find((p) => p.slug === slug);
}
