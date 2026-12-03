import type { Project } from '#lib/types/types.ts';
import type { PageLoad, EntryGenerator } from './$types';

export const prerender = true;

const modules = import.meta.glob<{ default: Project[] }>('/static/data/projects.json', {
    eager: true
});

export const entries: EntryGenerator = () => {
    const projects = modules['/static/data/projects.json']?.default ?? [];

    return projects.map((p) => ({
        id: p.id.toString()
    }));
};

export const load: PageLoad = async ({ params, fetch }) => {
    const res = await fetch('/data/projects.json');
    const projects: Project[] = res.ok ? await res.json() : [];

    const project = projects.find((p) => p.id.toString() === params.id);

    return {
        project: project ?? null
    };
};
