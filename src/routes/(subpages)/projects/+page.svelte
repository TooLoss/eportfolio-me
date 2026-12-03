<script lang="ts">
    import type { PageData } from './$types';
    import type { Project } from '#lib/types/types.ts';
    import { Flex, Stack, Button } from 'teletype-ui';
    import { locale, t } from '#lib/i18n.ts';
    import { ArrowRight, ArrowLeft } from '@lucide/svelte';
    import Card from '#lib/components/Card.svelte';
    import Filter from '#lib/components/Filter.svelte';

    let { data }: { data: PageData } = $props();

    const projects: Project[] = $derived(data.projects);

    // Filters
    const tagEntries = $derived(
        Object.entries(
            projects
                .flatMap((project) => project.tags ?? [])
                .reduce<Record<string, number>>((acc, tag) => {
                    acc[tag] = (acc[tag] || 0) + 1;
                    return acc;
                }, {})
        )
    );

    const filters: string[] = $derived(
        tagEntries.map(([tag, count]) => `${tag} (${count})`)
    );

    let filterIndexes: number[] = $state([]);

    const selectedTags = $derived(
        filterIndexes
            .map((index) => tagEntries[index]?.[0])
            .filter((tag): tag is string => Boolean(tag))
    );

    const filteredProjects = $derived(
        selectedTags.length === 0
            ? projects
            : projects.filter((project) =>
                  selectedTags.some((tag) => project.tags?.includes(tag))
              )
    );

    // Pagination
    let currentPage = $state(1);
    const pageSize = 6;

    $effect(() => {
        filterIndexes.length;
        currentPage = 1;
    });

    let totalPages = $derived(Math.max(1, Math.ceil(filteredProjects.length / pageSize)));
    let paginatedProjects = $derived(
        filteredProjects.slice((currentPage - 1) * pageSize, currentPage * pageSize)
    );

    function nextPage() {
        if (currentPage < totalPages) {
            currentPage++;
        }
    }

    function prevPage() {
        if (currentPage > 1) {
            currentPage--;
        }
    }
</script>

<svelte:head>
    <title>Projects</title> 
</svelte:head>

<Stack>
    <Stack paddingHorizontal="zero">
        <Flex justify="space-between" align="center">
            <h2>{t('sections.projects', $locale)}</h2>
            {#if totalPages > 1}
                <small>Page {currentPage} of {totalPages}</small>
            {/if}
        </Flex>
        <Filter {filters} bind:activeIndexes={filterIndexes} />
    </Stack>

    <Flex>
        {#each paginatedProjects as project (project.id)}
            <Card 
                name={project.name} 
                description={project.description} 
                src={project.src?.[0]}
                stacks={project.stacks} 
                href={`/projects/o/${project.id}`} 
                url={project.url}
            />
        {/each}
    </Flex>

    {#if totalPages > 1}
        <Flex justify="center" align="center" gap="s2" style="margin-top: 2rem;">
            <Button 
                onclick={prevPage} 
                disabled={currentPage === 1}
                icon={ArrowLeft}
                variant="secondary"
            />

            <span>Page {currentPage} / {totalPages}</span>

            <Button 
                onclick={nextPage} 
                disabled={currentPage === totalPages}
                icon={ArrowRight}
                variant="secondary"
            />
        </Flex>
    {/if}
</Stack>
