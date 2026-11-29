export interface ExperienceRole {
	title: string;
	period: string;
	highlights: string[];
}

export interface ExperienceCompany {
	company: string;
	period: string;
	roles: ExperienceRole[];
}

export interface EducationItem {
	institution: string;
	degree: string;
	date: string;
	note?: string;
}

export interface Pillar {
	number: string;
	title: string;
	description: string;
	signals: string[];
}

export const profile = {
	fullName: 'Jonathan “Jack” Galloway',
	displayName: 'Jack Galloway',
	shortName: 'JG',
	title: 'Principal UX Designer & Product Systems Leader',
	location: 'Austin, TX',
	availability: 'Open to Principal/Senior UX, Product Design & Design-Focused PM roles',
	phone: '408-612-5517',
	email: 'j13galloway@gmail.com',
	linkedin: 'https://www.linkedin.com/in/jgalloway13/',
	heroHeadline: 'Turning operational complexity into intuitive, human-centered systems.',
	heroSubheadline:
		'Principal UX Leader with 7+ years scaling enterprise SaaS platforms, 0→1 mobile ecosystems, and WCAG-accessible design systems—bridging behavioral research, systems architecture, and cross-functional product delivery.',
	signals: [
		'Enterprise SaaS & 0→1 Mobile',
		'Design Systems & Governance',
		'Ph.D. Candidate · Cyberpsychology',
		'Frontend Architecture Fluent'
	],
	pillars: [
		{
			number: '01',
			title: 'Research-Grounded Product Strategy',
			description:
				'I pair mixed-methods UX research—field shadowing, workflow audits, usability testing, and analytics—with behavioral psychology to identify the root problem before touching pixels.',
			signals: ['Field Ethnography', 'Mixed-Methods Research', 'Cyberpsychology Lens']
		},
		{
			number: '02',
			title: 'Scalable Systems & Governance',
			description:
				'I architect multi-product design systems, semantic token frameworks, and governance rituals that elevate WCAG AA/AAA accessibility and accelerate engineering velocity.',
			signals: ['Token Architecture', 'WCAG AA/AAA', 'Design-to-Code']
		},
		{
			number: '03',
			title: 'Cross-Functional Delivery & Ownership',
			description:
				'Fluent in frontend engineering and product strategy, I align PMs, engineers, and executives around measurable user and business outcomes from 0→1 discovery through launch.',
			signals: ['Product Strategy', 'Executive Alignment', 'Frontend Fluency']
		}
	] satisfies Pillar[],
	resumeSummary:
		'Principal UX Leader with 7+ years of experience scaling enterprise SaaS platforms, multi-platform mobile apps, and company-wide design systems. Skilled at transforming operational complexity into intuitive, user-centered ecosystems that align cross-functional teams and drive measurable business growth.',
	experience: [
		{
			company: 'Facilitron',
			period: '2020 — Present',
			roles: [
				{
					title: 'Principal UX Designer',
					period: 'July 2025 — Present',
					highlights: [
						'Led company-wide design system governance to accelerate feature delivery velocity across product, design, and engineering teams.',
						'Directed design quality and product vision through cross-functional reviews, aligning product, engineering, and business goals with enterprise standards.',
						'Architected an omnichannel web and native mobile experience unifying complex user journeys to boost engagement and platform retention.'
					]
				},
				{
					title: 'Senior UX Designer',
					period: 'July 2022 — July 2025',
					highlights: [
						'Led a cross-functional UX and engineering team to ship 4 enterprise SaaS and mobile products on schedule and within scope.',
						'Spearheaded 0→1 native mobile initiatives, driving adoption across a national customer base of enterprise clients and administrators.',
						'Leveraged mixed-methods research—combining qualitative user testing with quantitative analytics—to streamline core workflows and increase user retention.'
					]
				},
				{
					title: 'UX/UI Designer & Frontend Developer',
					period: 'June 2021 — July 2022',
					highlights: [
						'Integrated modern UX patterns and technical frameworks to future-proof core enterprise products.',
						'Presented wireframes, interactive prototypes, and product strategy directly to executive leadership.'
					]
				},
				{
					title: 'UX Designer Intern',
					period: 'March 2020 — September 2020',
					highlights: [
						'Partnered with Marketing to audit and optimize public-facing web pages and facility reservation flows.',
						'Created designs, prototypes, and early component explorations for stakeholder presentations.'
					]
				}
			]
		},
		{
			company: 'We the People',
			period: '2019 — 2021',
			roles: [
				{
					title: 'UX Designer',
					period: 'March 2019 — June 2021',
					highlights: [
						'Directed end-to-end UX across iOS and web platforms to unify product architecture.',
						'Engineered Angular web applications to optimize internal administrative workflows.'
					]
				}
			]
		}
	] satisfies ExperienceCompany[],
	education: [
		{
			institution: 'Capitol Technology University',
			degree: 'Ph.D. in Cyberpsychology',
			date: 'Expected May 2028',
			note: 'Research focus on human-computer interaction, cognitive load, and digital behavior.'
		},
		{
			institution: 'Arizona State University',
			degree: 'M.S. in User Experience Design',
			date: 'May 2022'
		},
		{
			institution: 'University of California, Irvine',
			degree: 'UX/UI Bootcamp Certificate',
			date: 'Dec 2019'
		},
		{
			institution: 'California State University, Fullerton',
			degree: 'B.A. in Psychology',
			date: 'Dec 2018'
		}
	] satisfies EducationItem[],
	competencies: [
		'Product Design & Strategy',
		'Design Systems & Governance',
		'UX Research & A/B Testing',
		'Information Architecture',
		'WCAG AA/AAA Accessibility',
		'Interactive Prototyping',
		'Frontend Architecture (Svelte, React, Angular)',
		'Cross-Functional Leadership',
		'Figma Variables & Architecture'
	],
	about: {
		intro: [
			'I am a Principal UX Designer and Product Systems Leader with 7+ years in the field. I have always been drawn to the intersection of human psychology and design—understanding how people think, decide, and navigate complex tools—so building a career around improving user experience was a natural fit.',
			'I love to learn and constantly strive to expand my toolbox. Right now, I am pursuing my Ph.D. in Cyberpsychology while staying hands-on with frontend architecture (building this portfolio in Svelte alongside experience in React and Angular) so I can bridge design strategy and engineering reality.'
		],
		hobbies:
			'Outside of UX and research, I love working on and racing cars, building side-project apps with my brothers, and playing the drums. If I’m not on the track or behind my computer, I’m probably playing along to my favorite rock songs. Someday I’d love to restore a classic Mustang in my spare time—right after balancing school, work, and time with friends and family.'
	}
};
