<script lang="ts">
    import type { LayoutData } from '../$types';
    import { locale, t, type Locale } from '#lib/i18n.ts';
    import { Stack, Flex, Button, Badge } from 'teletype-ui';

    type SkillCategory = {
        category: string;
        skills: string[];
    };

    let { data }: { data: LayoutData } = $props();

    const enseeihtFr = $derived(data.enseeihtfr as SkillCategory[]);
    const enseeihtEn = $derived(data.enseeihten as SkillCategory[]);

    const currentSkills = $derived($locale === 'fr' ? enseeihtFr : enseeihtEn);
</script>

<svelte:head>
    <title>ENSEEIHT</title> 
</svelte:head>

<Stack>
    <h2>{t('courses.title', $locale)}</h2>
    <p>{t('courses.description', $locale)}</p>
</Stack>

<Stack paddingVertical="zero">
    <hr />
</Stack>

<Stack>
    {#each currentSkills as group (group.category)}
        <Stack>
            <h3>{group.category}</h3>
            <Flex gap="s4">
                {#each group.skills as skill (skill)}
                    <Badge variant="outline">{skill}</Badge>
                {/each}
            </Flex>
        </Stack>
    {/each}
</Stack>

<Stack paddingVertical="zero">
    <hr />
</Stack>

<Stack>
    <h2>{t('seemore', $locale)}</h2>
    <Flex>
        <Button variant="secondary" href="/projects">{t('sections.projects', $locale)}</Button>
    </Flex>
</Stack>
