<script lang="ts">
    import type { PageData } from './$types';
    import type { Project } from '#lib/types/types.ts';

    let { data }: { data: PageData } = $props();

    const project: Project = $derived(data.projects);
</script>
