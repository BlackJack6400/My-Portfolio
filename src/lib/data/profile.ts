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
	title: string;
	description: string;
}

export const profile = {
	fullName: 'Jonathan “Jack” Galloway',
	displayName: 'Jack Galloway',
	shortName: 'JG',
	title: 'Principal UX Designer',
	location: 'Austin, TX',
	availability: 'Open to Principal/Senior UX & Product Design roles',
	phone: '408-612-5517',
	email: 'j13galloway@gmail.com',
	linkedin: 'https://www.linkedin.com/in/jgalloway13/',
	heroHeadline: 'I turn complex tools into simple, friendly experiences.',
	heroSubheadline:
		'Principal UX Designer with 7+ years designing enterprise SaaS, 0→1 mobile apps, and accessible design systems—grounded in psychology and hands-on frontend craft.',
	pillars: [
		{
			title: 'Research First',
			description:
				'I shadow real users and map workflows before touching layouts so we solve the right problem.'
		},
		{
			title: 'Accessible Systems',
			description:
				'I build clear component libraries and WCAG-ready tokens that help teams ship consistently.'
		},
		{
			title: 'Design to Code',
			description:
				'Fluent in frontend code, I partner closely with engineers and PMs from early ideas to launch.'
		}
	] satisfies Pillar[],
	resumeSummary:
		'Principal UX Designer with 7+ years scaling enterprise SaaS platforms, native mobile apps, and company-wide design systems. Focused on turning complex operational workflows into intuitive, accessible products.',
	experience: [
		{
			company: 'Facilitron',
			period: '2020 — Present',
			roles: [
				{
					title: 'Principal UX Designer',
					period: 'July 2025 — Present',
					highlights: [
						'Lead company-wide design system architecture, WCAG accessibility standards, and cross-team governance.',
						'Guide product vision and design quality across web and native mobile initiatives.'
					]
				},
				{
					title: 'Senior UX Designer',
					period: 'July 2022 — July 2025',
					highlights: [
						'Led UX across 4 enterprise SaaS and native mobile launches from discovery through release.',
						'Spearheaded 0→1 offline-first mobile workflows based on live field shadowing with inspectors.'
					]
				},
				{
					title: 'UX/UI Designer & Frontend Developer',
					period: 'June 2021 — July 2022',
					highlights: [
						'Modernized core enterprise UI patterns and partnered directly with engineering on frontend implementation.',
						'Presented prototypes and product direction to executive stakeholders.'
					]
				},
				{
					title: 'UX Designer Intern',
					period: 'March 2020 — September 2020',
					highlights: [
						'Audited public web flows and built early prototypes for reservation experiences.'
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
						'Unified UX across iOS and web platforms and built Angular admin tools for internal teams.'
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
			note: 'Focus on HCI, cognitive load, and digital behavior.'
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
		'Design Systems',
		'Field & UX Research',
		'Information Architecture',
		'WCAG AA/AAA Accessibility',
		'Interactive Prototyping',
		'Frontend (Svelte, React, Angular)',
		'Figma Variables'
	],
	about: {
		intro: [
			'Hi, I’m Jack—a Principal UX Designer with 7+ years of experience making complicated enterprise tools feel approachable. I’ve always loved the intersection of psychology and design: understanding how people think so software gets out of their way.',
			'I’m currently pursuing a Ph.D. in Cyberpsychology while staying hands-on with frontend code (including building this site in Svelte). That mix helps me bridge user empathy, product thinking, and real-world engineering.'
		],
		hobbies:
			'Outside of work, I love wrenching on and racing cars, building side-project apps with my brothers, and playing drums along to rock songs. Someday I’d love to restore a classic Mustang.'
	}
};
