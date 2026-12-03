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

export interface CaseStudyTradeOff {
	label: string;
	title: string;
	body: string;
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
	tradeOff?: CaseStudyTradeOff;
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
				label: 'Governance',
				value: 'Human + AI Rules',
				detail: 'Figma reviews plus strict guidelines for engineering AI coding agents.'
			}
		],
		tradeOff: {
			label: 'Behind the Decision · Alignment & Governance',
			title: 'Balancing bright brand colors, WCAG standards, and AI-assisted engineering',
			body: 'Marketing wanted lighter colors that failed contrast, so I found a vibrant middle ground that still passes WCAG AA/AAA. To stop one-off UI created under engineering deadlines, I paired tighter design reviews with AI-agent documentation that instructs coding agents to reuse existing codebase components and flag any missing pattern for UX review.'
		},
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
		tradeOff: {
			label: 'Key Trade-Off · Density vs. Clarity',
			title: 'Defaulting to a focused 1-week view instead of showing everything at once',
			body: 'Power users asked to see a full month and every worker simultaneously, which led to visual overload and mis-drops. I traded raw density for a focused 1-week grid paired with hover previews and collapsible panels—preserving spatial orientation without hiding critical detail.'
		},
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
				'Our original linear flow (open room → photo → log violation → save) clashed with how inspectors actually sweep buildings, broke offline, and exported non-compliant PDFs.',
			approach:
				'Shadowed fire safety teams in the field, then decoupled photo capture from violation tagging—saving photos to each location automatically and adding AI image scans that suggest likely violations.',
			outcome:
				'Significantly faster walkthroughs and higher inspection accuracy, with offline capture, 1-tap repair requests, and compliance-ready mobile exports.'
		},
		highlights: [
			{
				label: 'Research Method',
				value: 'Field Shadowing',
				detail: 'Walked live school fire inspections and redesigned around their real two-phase process.'
			},
			{
				label: 'Architecture',
				value: 'Offline + AI Assist',
				detail: 'Location-tagged photos work offline, with AI image scans suggesting likely violations.'
			},
			{
				label: 'Before → After',
				value: 'Rigid → Natural Flow',
				detail: 'Decoupled photo sweeps from tagging—improving accuracy and walkthrough speed.'
			}
		],
		tradeOff: {
			label: 'Field Shadowing Pivot · Adapting to Real Workflows',
			title: 'Decoupling photo capture from violation tagging—plus AI-suggested codes',
			body: 'We originally built a strict per-room loop (open location → take photo → enter violation details → save). Shadowing fire safety teams revealed they actually sweep every room taking photos first, then sit down in the library afterward to link photos to violations. Instead of fighting their habit, we rebuilt the workflow to match it: photos auto-save to the location so there’s zero guesswork later, and an AI image scan suggests likely violations so inspectors don’t have to hunt through codes.'
		},
		sections: [
			{
				id: 'discovery',
				title: 'What Field Shadowing Revealed',
				items: [
					{
						heading: 'Two-Phase Field Behavior',
						body: 'Inspectors don’t stop in every room to fill out forms—they photograph issues quickly across the whole building, then tag violations together afterward.'
					},
					{
						heading: 'Dead Zones & Compliance Gaps',
						body: 'Basements and concrete schools dropped signal mid-walkthrough, and legacy PDFs failed fire marshal formatting standards.'
					}
				]
			},
			{
				id: 'solution',
				title: 'How We Rebuilt It',
				items: [
					{
						heading: 'Location-Tagged Photo Sweeps',
						body: 'Capture as many photos as needed per room and link them to violations whenever it’s convenient—never guessing which room a photo came from.'
					},
					{
						heading: 'AI-Suggested Violations',
						body: 'An AI scan of each captured photo surfaces likely violations automatically, eliminating manual searching through fire codes.'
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
		tradeOff: {
			label: 'Key Trade-Off · MVP Scope Discipline',
			title: 'Cutting booking integrations, chat, and AI drafting from Phase 1',
			body: 'Wearing the PM, designer, and engineer hats, it was tempting to build everything at once. I deliberately deferred bookings, live chat, and AI trip generation so Phase 1 could nail a calm, dependable core loop: trips, shared agendas, invites, and expense splitting.'
		},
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
