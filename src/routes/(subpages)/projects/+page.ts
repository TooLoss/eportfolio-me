import type { PageLoad } from './$types';
import type { Project } from '#lib/types/types.ts';

export const load: PageLoad = async ({ fetch }) => {
    const response = await fetch('/data/projects.json');
    if (!response.ok) {
        return { projects: [] };
    }
    
    const data = await response.json();

    const projects : Project[] = data.map(({ id, name, shortdesc, images, tags, stacks, url }: any) => ({
        id,
        name,
        description: shortdesc,
        src: images?.[0],
        tags,
        stacks,
        url
    }));

    return { projects };
};
