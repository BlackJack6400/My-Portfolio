import { error } from '@sveltejs/kit';
import { getProjectBySlug, projects } from '$lib/data/projects';
import type { EntryGenerator, PageLoad } from './$types';

export const entries: EntryGenerator = () => {
	return projects.map((project) => ({ slug: project.slug }));
};

export const load: PageLoad = ({ params }) => {
	const project = getProjectBySlug(params.slug);
	if (!project) {
		error(404, 'Case study not found');
	}

	const index = projects.findIndex((p) => p.slug === params.slug);
	const prevProject = index > 0 ? projects[index - 1] : projects[projects.length - 1];
	const nextProject = index < projects.length - 1 ? projects[index + 1] : projects[0];

	return {
		project,
		prevProject,
		nextProject
	};
};
