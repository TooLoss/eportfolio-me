import fs from 'node:fs';
import type { Project } from '#lib/types/types.ts';
import type { PageLoad, EntryGenerator } from './$types';

export const prerender = true;

export const entries: EntryGenerator = () => {
    const raw = fs.readFileSync('static/data/projects.json', 'utf-8');
    const projects: { id: number }[] = JSON.parse(raw);

    return projects.map((p) => ({
        id: p.id.toString()
    }));
};

export const load: PageLoad = async ({ params, fetch }) => {
    const res = await fetch('/data/projects.json');
    if (!res.ok) {
        return { project: null, projects: [] };
    }

    const rawData = await res.json();

    const projects: Project[] = rawData.map(({ id, name, shortdesc, images, tags, stacks, url, why, how, result, demo }: any) => ({
        id,
        name,
        description: shortdesc,
        src: images ?? [],
        tags,
        stacks,
        url,
        why,
        how,
        result,
        demo
    }));

    const project = projects.find((p) => p.id.toString() === params.id) ?? null;

    return {
        project,
        projects
    };
};
