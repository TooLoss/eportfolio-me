<script lang="ts">
    import type { PageData } from './$types';
    import type { Project } from '#lib/types/types.ts';
    import { Flex, Stack, Button, Badge, PictureGroup, TableOfContents } from 'teletype-ui';
    import { SquareArrowUpRightExit } from '@lucide/svelte';

    let { data }: { data: PageData } = $props();

    const project: Project | null = $derived(data.project);
</script>

<svelte:head>
    <title>{project?.name ?? 'Project'}</title>
</svelte:head>

{#if project}
    <Stack>
        <Stack paddingHorizontal="zero">
            <h2>{project.name}</h2>
            {#if project.tags?.length}
                <Flex gap="s4">
                    {#each project.tags as tag}
                        <Badge>{tag}</Badge>
                    {/each}
                </Flex>
            {/if}
        </Stack>
        <PictureGroup
            height="600"
            srcs={project.src}
        />

        <TableOfContents />

        <Stack paddingHorizontal="zero">
            <h2>Why</h2>
                {#each project.why as w}
                    <p>{w}</p>
                {/each}
            <h2>How</h2>
                {#each project.how as h}
                    <p>{h}</p>
                {/each}
            <h2>Result</h2>
                {#each project.result as r}
                    <p>{r}</p>
                {/each}
        </Stack>

        <Flex justify="end" gap="s4">
            {#if project.demo}
                <Button icon={SquareArrowUpRightExit} target="_blank" href={project.demo}>Demo</Button>
            {/if}
            {#if project.demo}
                <Button icon={SquareArrowUpRightExit} variant="secondary" href={project.url} target="_blank">Repository</Button>
            {/if}
        </Flex>
    </Stack>
{:else}
    <Stack>
        <h2>Project not found</h2>
        <Button href="/projects">Back to projects</Button>
    </Stack>
{/if}
