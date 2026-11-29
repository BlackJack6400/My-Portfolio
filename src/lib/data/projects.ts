export type ProjectCategory =
	| 'Design Systems'
	| 'Enterprise Workflows'
	| '0→1 Mobile'
	| 'Product & Side Projects';

export type SchematicType = 'design-system' | 'scheduler' | 'inspection' | 'travelers';

export interface CaseStudyMetric {
	label: string;
	value: string;
	detail: string;
	placeholder?: boolean;
}

export interface CaseStudyBlock {
	heading: string;
	body: string;
}

export interface CaseStudySection {
	id: string;
	eyebrow: string;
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
	recommendation: string;
	aspect?: 'wide' | 'tablet' | 'mobile';
}

export interface ProjectCaseStudy {
	slug: string;
	title: string;
	shortTitle: string;
	category: ProjectCategory;
	tags: string[];
	role: string;
	timeline: string;
	platform: string;
	organization: string;
	summary: string;
	impactHighlight: string;
	schematic: SchematicType;
	tldr: {
		problem: string;
		approach: string;
		outcome: string;
	};
	metrics: CaseStudyMetric[];
	sections: CaseStudySection[];
	artifacts: CaseStudyArtifact[];
}

export const projects: ProjectCaseStudy[] = [
	{
		slug: 'design-system',
		title: 'Scaling Enterprise Consistency: The Facilitron Design System',
		shortTitle: 'Facilitron Design System',
		category: 'Design Systems',
		tags: ['System Architecture', 'WCAG AA/AAA', 'Governance', 'Design-to-Code'],
		role: 'Principal UX Designer (System Architecture, Governance, Cross-Team Adoption)',
		timeline: '2024 — Present',
		platform: 'Multi-Product Web & Native Mobile',
		organization: 'Facilitron',
		summary:
			'Multi-product component architecture, WCAG accessibility overhaul, cross-team design governance, and design-to-code workflow optimization.',
		impactHighlight: 'Elevated legacy palette from failing WCAG to widespread AA/AAA compliance',
		schematic: 'design-system',
		tldr: {
			problem:
				'Rapid product expansion created missing core components, fragmented ad-hoc UI across products, and a legacy color palette that failed baseline WCAG AA compliance.',
			approach:
				'Rebuilt semantic color/typography/spacing tokens with Light & Dark modes, expanded and cataloged variant-driven Figma libraries, and instituted cross-team governance with engineering.',
			outcome:
				'Eliminated systemic accessibility blockers across core products, cut duplicate design work, and established a single source of truth shared by product and engineering.'
		},
		metrics: [
			{
				label: 'Accessibility Standard',
				value: 'WCAG AA → AAA',
				detail: 'Full palette recalibrated to pass AA minimum, with most tokens achieving AAA.'
			},
			{
				label: 'Token Architecture',
				value: '138+ Variables',
				detail: '101 color tokens, 10 typography tokens, and 27 spacing/number tokens with theme modes.'
			},
			{
				label: 'Team Adoption & Velocity',
				value: 'Add Metric',
				detail: 'e.g., "% reduction in UI QA defects or feature handoff time across N product squads"',
				placeholder: true
			}
		],
		sections: [
			{
				id: 'challenge',
				eyebrow: '01 · Core Challenge',
				title: 'Fragmentation and accessibility debt at enterprise scale',
				intro:
					'At Facilitron, I lead the end-to-end evolution and governance of our multi-product design system. As our product ecosystem expanded across web and native mobile, we hit two critical walls:',
				items: [
					{
						heading: 'The Component Void',
						body: 'Product teams were frequently missing core reusable components, leading to ad-hoc UI creation, duplicated effort, and severe visual and behavioral fragmentation across products.'
					},
					{
						heading: 'The Accessibility Failure',
						body: 'A comprehensive audit revealed that our legacy color palette failed WCAG compliance—falling short even of baseline AA contrast ratios—creating real usability barriers for institutional and public-sector users.'
					}
				]
			},
			{
				id: 'architecture',
				eyebrow: '02 · System Overhaul',
				title: 'Accessibility-first tokens and scalable component architecture',
				intro:
					'Rather than treating the system as a static sticker sheet, I architected a foundation built for inclusivity, scalability, and speed of adoption:',
				items: [
					{
						heading: 'WCAG AA to AAA Color Refactor',
						body: 'Systematically audited and rebuilt our semantic color tokens. Every token was recalibrated to meet at least WCAG AA contrast, with nearly the entire palette elevated to strict AAA compliance.'
					},
					{
						heading: 'Scalable Component Cataloging',
						body: 'Engineered a major expansion of the component library, organizing primitives and patterns into dedicated, structured Figma pages to drastically reduce discovery friction for designers.'
					},
					{
						heading: 'Variable-Driven Light & Dark Modes',
						body: 'Leveraged Figma variables and structured component variants for states, densities, and seamless light/dark mode toggling—making specs predictable for engineers and fast for designers.'
					}
				]
			},
			{
				id: 'governance',
				eyebrow: '03 · Governance & Handoff',
				title: 'Bridging the execution gap between design and engineering',
				intro:
					'A design system only creates value when teams actually adopt it. To eliminate inconsistent engineering execution and close the handoff gap:',
				items: [
					{
						heading: 'In-Context Usage Guidelines',
						body: 'Embedded clear documentation, anatomy rules, do/don’t examples, and exposed property variants directly inside Figma files so teams could build correctly on the first pass.'
					},
					{
						heading: 'Cross-Team Governance Loop',
						body: 'Established a structured review and contribution loop with product and engineering stakeholders to govern new component proposals—ensuring the system scaled in sync with company goals rather than accumulating isolated debt.'
					}
				]
			},
			{
				id: 'impact',
				eyebrow: '04 · Impact',
				title: 'Inclusive by default, faster by design',
				items: [
					{
						heading: 'Accessibility Blockers Eliminated',
						body: 'Achieved widespread WCAG AA/AAA compliance across core products, positioning Facilitron to meet strict public-sector and educational institution accessibility mandates.'
					},
					{
						heading: 'Elevated Cross-Team Velocity',
						body: 'Reduced duplicate design work and component hunting time through clean cataloging and standardized variant structures, creating a true single source of truth for the organization.'
					}
				]
			}
		],
		artifacts: [
			{
				title: 'Semantic Token & Variable Matrix',
				caption:
					'Variables used for colors, fonts, strokes, and spacing—integrated across components with Light and Dark mode parity.',
				recommendation:
					'Replace with a crisp, uncropped export of your semantic token architecture + before/after WCAG contrast ratio table.',
				aspect: 'wide'
			},
			{
				title: 'Checkbox & Selection Control Matrix',
				caption:
					'Standardized interactive states (default, hover, focus-visible, checked, indeterminate, disabled) with keyboard & contrast specs.',
				recommendation:
					'Show the component anatomy and state matrix alongside a brief note on how it maps 1:1 to frontend code props.',
				aspect: 'wide'
			},
			{
				title: 'Input Field & Modal Pattern Specs',
				caption:
					'Form inputs, validation states, and modal dialog patterns built for high-density enterprise workflows.',
				recommendation:
					'Include a governance flowchart or contribution decision tree (e.g., "When to promote a local pattern to the core system").',
				aspect: 'wide'
			}
		]
	},
	{
		slug: 'employee-scheduler',
		title: 'Employee Scheduler Redesign',
		shortTitle: 'Employee Scheduler',
		category: 'Enterprise Workflows',
		tags: ['Workflow Optimization', 'Information Architecture', 'Direct Manipulation', 'Enterprise SaaS'],
		role: 'Senior / Principal UX Designer',
		timeline: '2024',
		platform: 'Enterprise Web Application',
		organization: 'Facilitron',
		summary:
			'Redesigning a high-density drag-and-drop scheduling workspace so operations managers can assign work orders quickly without losing context.',
		impactHighlight: 'Transformed a high-friction scheduling grid into a self-explanatory, context-preserving workspace',
		schematic: 'scheduler',
		tldr: {
			problem:
				'Managers relied heavily on the drag-and-drop scheduler to assign work orders, but unclear filters, hidden job ordering, and lost scroll context made a core daily workflow slow and error-prone.',
			approach:
				'Applied three UX principles—self-explanatory controls, persistent spatial orientation, and direct manipulation—to separate filter scopes, lock sticky headers/panels, and support in-place edits.',
			outcome:
				'Reduced cognitive load and back-and-forth scrolling, enabling both new and experienced managers to assign, inspect, and update jobs confidently without assistance.'
		},
		metrics: [
			{
				label: 'Primary Workflow',
				value: 'Direct Manipulation',
				detail: 'Drag-and-drop assignment with explicit drop targets, hover inspection, and inline modal edits.'
			},
			{
				label: 'Spatial Orientation',
				value: 'Zero Lost Context',
				detail: 'Sticky work-order panel, sticky date headers, and collapsible employee directory.'
			},
			{
				label: 'Efficiency / Support Impact',
				value: 'Add Metric',
				detail: 'e.g., "Time-on-task reduction or drop in scheduler support tickets post-release"',
				placeholder: true
			}
		],
		sections: [
			{
				id: 'challenge',
				eyebrow: '01 · Core Challenge',
				title: 'A high-demand tool undermined by cognitive friction',
				intro:
					'Operations managers use the scheduler daily to match incoming work orders with technicians on a calendar. Despite high demand, even experienced users needed help completing routine scheduling tasks:',
				items: [
					{
						heading: 'Ambiguous Filter Controls',
						body: 'Users couldn’t tell what each filter affected—the job queue or the calendar—or discover that filters supported multi-selection.'
					},
					{
						heading: 'Opaque Job Queue',
						body: 'It wasn’t clear which work orders were currently visible or how the list was sorted, forcing managers to hunt manually.'
					},
					{
						heading: 'Lost Spatial Context',
						body: 'Horizontal scrolling pushed the job queue and employee names off-screen; vertical scrolling hid date headers, making it easy to drop a job on the wrong day.'
					},
					{
						heading: 'Excessive Back-and-Forth Scrolling',
						body: 'Assigning multiple jobs required constant panning between the unassigned list and the calendar grid, slowing down batch scheduling.'
					}
				]
			},
			{
				id: 'principles',
				eyebrow: '02 · UX Strategy & Principles',
				title: 'Clarity, persistent context, and direct action',
				intro:
					'The redesign centered on three interaction principles: make every control self-explanatory, keep users spatially oriented at all times, and let them act directly on the schedule:',
				items: [
					{
						heading: 'Filters That Explain Themselves',
						body: 'Separated job-list filters from calendar filters and placed each directly beside the content it controls. Added explicit labels, multi-select with “Select all,” and a dedicated date range filter.'
					},
					{
						heading: 'Navigation That Preserves Context',
						body: 'Locked the job list and calendar date headers as sticky regions during scroll. Introduced a focused 1-week calendar view with clear date headers and one-click jumps (Today, Last Week, Next Week).'
					},
					{
						heading: 'An Adaptive Workspace',
						body: 'Added a collapsible employee panel, a full-screen focus mode for heavy scheduling sessions, and tightened color and spacing hierarchy so active work orders stand out immediately.'
					},
					{
						heading: 'Direct Manipulation & Progressive Disclosure',
						body: 'Drag work-order cards directly onto an employee’s row with unmistakable drop targets; hover cards to inspect details without losing place; edit status, date, or assignee in-place via a lightweight modal.'
					}
				]
			},
			{
				id: 'impact',
				eyebrow: '03 · Outcome',
				title: 'Faster, lower-error daily operations',
				callout: {
					label: 'UX Lesson',
					text: 'In enterprise scheduling tools, the biggest win rarely comes from adding features—it comes from eliminating spatial disorientation and making existing system state legible at a glance.'
				},
				items: [
					{
						heading: 'Self-Service Usability',
						body: 'By separating filter scopes and introducing explicit drop cues and hover summaries, managers could schedule complex work orders without relying on tribal knowledge or support.'
					}
				]
			}
		],
		artifacts: [
			{
				title: 'Final Workspace — Sticky Grid & Direct Drag-and-Drop',
				caption:
					'Drag and drop work-order cards directly onto a technician’s row with clear drop zones and persistent date headers.',
				recommendation:
					'Add a side-by-side Before vs. After annotated comparison calling out the 4 pain points you solved.',
				aspect: 'wide'
			},
			{
				title: 'Progressive Disclosure — Hover Detail Popover',
				caption:
					'Inspecting site location, priority, and work-order metadata on hover without navigating away from the calendar.',
				recommendation:
					'Pair this with a short micro-interaction note on keyboard accessibility and error prevention.',
				aspect: 'wide'
			},
			{
				title: 'Scoped Multi-Select Filtering',
				caption:
					'Explicitly scoped condition filters with multi-select and clear active-state indicators.',
				recommendation:
					'Double-check the screenshot copy (fix "Narrrow your list" typo in the mockup) before uploading.',
				aspect: 'wide'
			}
		]
	},
	{
		slug: 'inspection-app',
		title: 'Inspection App: From Checklist to Offline-First Platform',
		shortTitle: 'Inspection App',
		category: '0→1 Mobile',
		tags: ['0→1 Mobile', 'Field Research', 'Offline-First UX', 'Compliance Reporting'],
		role: 'Principal UX Designer',
		timeline: '2023 — 2025',
		platform: 'iOS / iPadOS Mobile & Web Admin',
		organization: 'Facilitron',
		summary:
			'Evolving a rigid single-purpose checklist into a configurable, offline-first mobile and web platform built for high-stakes fire and life-safety inspections.',
		impactHighlight: 'Eliminated paper cheat sheets and post-walkthrough report rebuilding through field-shadow research',
		schematic: 'inspection',
		tldr: {
			problem:
				'Legacy v1 only supported one fixed checklist, broke down in poor connectivity, required too many taps per violation, and exported reports that failed fire marshal compliance review.',
			approach:
				'Shadowed school fire inspectors in the field, then re-architected the platform around offline-first capture, pass-by-default exception logging, plain-language code templates, and a customizable report builder.',
			outcome:
				'Enabled inspectors to log hundreds of potential violations rapidly on-site, convert findings into pre-filled repair requests in one tap, and export compliance-ready reports directly from mobile.'
		},
		metrics: [
			{
				label: 'Research Method',
				value: 'Live Field Shadowing',
				detail: 'Walked real school fire inspections to uncover tap-count friction and paper workarounds.'
			},
			{
				label: 'Field Architecture',
				value: '100% Offline-First',
				detail: 'Search, photo capture, filtering, and violation templates all work seamlessly without signal.'
			},
			{
				label: 'Field Speed / Adoption',
				value: 'Add Metric',
				detail: 'e.g., "% faster inspection completion or # of districts/inspectors using fire inspection mode"',
				placeholder: true
			}
		],
		sections: [
			{
				id: 'problem',
				eyebrow: '01 · Discovery & Field Research',
				title: 'What shadowing a real school fire inspection revealed',
				intro:
					'The original v1 app only ran one fixed inspection type against a fixed rating scale. It had four structural gaps—rigid scope, schedule-only creation, fragile offline handling, and weak reporting—but walking an actual school fire inspection exposed the deepest UX failures:',
				callout: {
					label: 'Key Field Insight',
					text: 'Logging a single deficiency took so many taps (mark deficient → notes → camera → re-enter everything into a separate repair request) that inspectors abandoned the app mid-walkthrough, took raw camera photos, and rebuilt reports from memory later—relying on a handwritten cheat sheet to map plain-language issues like “blocked exit sign” to deep fire-code chapters.'
				},
				items: [
					{
						heading: 'Rigid Scope & Schedule Lock-In',
						body: 'Organizations couldn’t run fire, playground, or general safety inspections, nor spin up an ad hoc inspection when walking a site.'
					},
					{
						heading: 'Fragile Connectivity in the Field',
						body: 'Inspectors frequently walk basements, boiler rooms, and concrete schools with dead zones. Dropped connections blocked photo uploads and repair-request submissions.'
					},
					{
						heading: 'Compliance-Failing Exports',
						body: 'Generated reports merged multiple violations into a single row, repeated signature blocks on every page with dashed lines, lacked custom agency logos, and couldn’t be exported from a phone.'
					}
				]
			},
			{
				id: 'platform',
				eyebrow: '02 · Platform Architecture',
				title: 'A configurable, offline-first system across web and mobile',
				items: [
					{
						heading: 'Configurable Workflows',
						body: 'Admins define standards, tasks, and rating scales that dynamically trigger follow-up steps—such as required reason codes, photos, comments, or pre-filled repair requests.'
					},
					{
						heading: 'Actionable Daily Dashboard & Calendar',
						body: 'Unified inspections and repair requests in one daily view grouped by property, filterable by region and priority, with quick search and two-tap ad hoc inspection creation.'
					},
					{
						heading: 'Location Context & Bulk Actions',
						body: 'Surfaced location-level history during walkthroughs so inspectors immediately see recurring vs. new issues, alongside bulk “mark good” actions so they only edit exceptions.'
					},
					{
						heading: 'True Offline-First Execution',
						body: 'Engineered search, photo capture, filtering, and template lookups to operate completely offline with automatic background sync once connectivity returns.'
					},
					{
						heading: 'Audience-Driven Report Builder',
						body: 'Built a drag-and-drop PDF/Excel report builder allowing admins to configure sections, grouping, and custom logos—plus selectable export sections and explicit completion sign-off states (Open → Pending Review → Complete).'
					}
				]
			},
			{
				id: 'fire-workflow',
				eyebrow: '03 · High-Stakes Use Case',
				title: 'Designing the fire & life-safety inspection workflow',
				intro:
					'Fire inspections were the ultimate stress test: hundreds of possible code violations per building and strict review by a fire marshal.',
				items: [
					{
						heading: 'Pass by Default, Log by Exception',
						body: 'Inspectors swipe to pass clean locations in a single gesture and only slow down when logging a violation.'
					},
					{
						heading: 'Photo-First Capture & Plain-Language Templates',
						body: 'Start directly from the camera or gallery, attach multiple photos, and pick from searchable, favorited code references or plain-language templates (“blocked exit sign”) that work offline—retiring paper cheat sheets.'
					},
					{
						heading: 'From Finding to Fix in One Tap',
						body: 'Converted logged violations into pre-filled repair requests carrying over photos, location, and comments automatically, plus confirmation/undo safeguards for fast field use.'
					},
					{
						heading: 'Re-Inspections & Compliance-Ready Reports',
						body: 'Carried forward unresolved violations for follow-up visits and redesigned PDF exports with one row per violation, inline photos (no appendix cross-referencing), continuous end-of-report signature lines, custom branding, and direct mobile export.'
					}
				]
			}
		],
		artifacts: [
			{
				title: 'iPad Field Capture — Photo-First Violation Logging',
				caption:
					'Location view (Admin Building · Principal’s Office) with one-tap Camera, Gallery, and exception completion controls.',
				recommendation:
					'Ensure the top tab bar ("All Locations / With Violations Only") is uncropped and pair it with a field journey map.',
				aspect: 'tablet'
			},
			{
				title: 'Unified Daily Schedule & Property Grouping',
				caption:
					'Calendar and inspection list combining scheduled inspections, overdue items, and color-coded repair requests.',
				recommendation:
					'Add a simple "Before vs. After Tap Count" diagram showing how you eliminated duplicate data entry.',
				aspect: 'wide'
			},
			{
				title: 'Compliance Report Redesign',
				caption:
					'One violation per row, inline photo evidence, custom agency logo, and direct mobile PDF export.',
				recommendation:
					'Show a blurred/anonymized Before vs. After PDF page so hiring managers immediately see the compliance transformation.',
				aspect: 'wide'
			}
		]
	},
	{
		slug: 'travel-app',
		title: 'Travelers: Collaborative Group Trip Planning',
		shortTitle: 'Travelers (Side Project)',
		category: 'Product & Side Projects',
		tags: ['Product Management', '0→1 Concept', 'Mobile UX', 'Full-Stack Prototyping'],
		role: 'Product Manager, UX Designer, Engineer & QA',
		timeline: 'Ongoing Side Project',
		platform: 'Mobile App (iOS / Cross-Platform)',
		organization: 'Independent Project',
		summary:
			'An end-to-end collaborative travel workspace designed and built as a side project to replace scattered group chats, spreadsheets, and maps.',
		impactHighlight: 'Wearing every hat—product strategy, UX architecture, design system, and implementation',
		schematic: 'travelers',
		tldr: {
			problem:
				'Group trip planning is chaotic and disproportionately burdens one organizer, fragmenting ideas, votes, itineraries, and expenses across group chats, spreadsheets, and map apps.',
			approach:
				'Defined the product roadmap, researched group travel friction, and designed a mobile-first workspace combining an upvotable Ideas Board, chronological daily agendas, and built-in cost splitting.',
			outcome:
				'Created a cohesive, light/dark-mode mobile architecture with a clear phased roadmap (Explore, Cost Splitting, and AI-assisted itinerary creation).'
		},
		metrics: [
			{
				label: 'Product Scope',
				value: 'End-to-End 0→1',
				detail: 'Owned problem framing, roadmap prioritization, UX architecture, UI system, and engineering.'
			},
			{
				label: 'Core Workflows',
				value: '3 Pillars',
				detail: 'Democratic Ideas Board, Contextual Daily Agendas, and Group Cost Splitting.'
			},
			{
				label: 'Validation Signal',
				value: 'Add Metric',
				detail: 'e.g., "Insights from N traveler interviews or beta test feedback from friends/family trips"',
				placeholder: true
			}
		],
		sections: [
			{
				id: 'problem',
				eyebrow: '01 · Problem Space',
				title: 'Why group travel breaks down before takeoff',
				intro:
					'Coordinating a trip with friends or family almost always falls onto a single overwhelmed organizer. Travelers bounce between messengers, spreadsheets, and map pins—causing casual ideas to vanish in chat history, group decisions to stall without consensus, and fragmented schedules to create decision fatigue on the trip itself.'
			},
			{
				id: 'solution',
				eyebrow: '02 · Product & UX Architecture',
				title: 'Bridging spontaneous ideation with structured execution',
				intro:
					'Built as a single collaborative workspace, Travelers moves a group smoothly from “where should we go?” to a live daily itinerary:',
				items: [
					{
						heading: 'Democratic Ideation (Ideas Board)',
						body: 'A shared Ideas Board with custom tagging and lightweight upvoting turns scattered suggestions into consensus-backed itinerary items.'
					},
					{
						heading: 'Contextual Daily Agendas',
						body: 'Chronological event cards pair timing, locations, transit connections, and cost tracking in one scannable timeline.'
					},
					{
						heading: 'High-Utility Mobile UX',
						body: 'Designed a gesture-friendly mobile system with overlay bottom sheets, clear typographic hierarchy, and responsive Light/Dark modes suited for bright outdoor travel or late-night planning.'
					}
				]
			},
			{
				id: 'roadmap',
				eyebrow: '03 · Product Roadmap & PM Lens',
				title: 'Phased prioritization beyond the MVP',
				items: [
					{
						heading: 'Phase 1 · Core Trip Workspace (Current)',
						body: 'Trip creation, collaborator invites, shared Ideas Board, daily itineraries, and group cost splitting.'
					},
					{
						heading: 'Phase 2 · Discovery & AI Assistance (Planned)',
						body: 'Destination Explore feed, automated expense settlement, and AI-assisted trip drafting that turns group preferences into a starter itinerary.'
					}
				]
			}
		],
		artifacts: [
			{
				title: 'My Trips Dashboard & Live Trip State',
				caption:
					'Active trip card highlighting dates, live status, and traveler roster alongside upcoming trips.',
				recommendation:
					'Show your product prioritization framework (e.g., MVP vs. Phase 2 matrix) to appeal strongly to Design-Focused PM hiring managers.',
				aspect: 'mobile'
			},
			{
				title: 'Trip Details & Daily Event Agenda',
				caption:
					'Chronological itinerary view pairing schedules, locations, and quick-edit bottom sheets.',
				recommendation:
					'Highlight a key UX trade-off you made (e.g., how you kept voting lightweight without turning it into a complex polling tool).',
				aspect: 'mobile'
			},
			{
				title: 'Integrated Cost Splitting',
				caption:
					'Tracking shared trip expenses directly alongside itinerary events instead of in a separate spreadsheet.',
				recommendation:
					'Include a brief note on what you learned building it yourself as both PM and engineer.',
				aspect: 'mobile'
			}
		]
	}
];

export function getProjectBySlug(slug: string): ProjectCaseStudy | undefined {
	return projects.find((p) => p.slug === slug);
}
