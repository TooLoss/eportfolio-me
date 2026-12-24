<script lang="ts">
    import { ArrowRight, SquareArrowUpRightExit } from '@lucide/svelte';
    import { locale, t, type Locale } from '#lib/i18n.ts';
    import type { LayoutData } from './$types';
    import type { PageData } from './$types';

    import TimelineItem from '#lib/components/TimelineItem.svelte';
    import Card from '#lib/components/Card.svelte';
    import Social from '#lib/components/Social.svelte';

    import {
        Header,
        Stack,
        Color,
        Flex,
        Button,
        TableOfContents,
        PictureGroup,
        Frame,
        hackreveal,
        typewriter
    } from 'teletype-ui';

    let { data }: { data: LayoutData } = $props();

    const socials = $derived(data.socials);
    const career = $derived(data.career);
    const education = $derived(data.education);
    const volunteering = $derived(data.volunteering);

    type CareerItem = PageData['career'][number];
    type EducationItem = CareerItem;

    function getJsonDate(item: CareerItem | EducationItem, locale: Locale) {
        const start = item.startMonth 
            ? formatDate(item.startYear, item.startMonth, locale) 
            : item.startYear.toString();

        if (item.current) {
            return `${start} - ${t('education.current', locale)}`;
        }

        if (item.endYear) {
            const end = item.endMonth 
                ? formatDate(item.endYear, item.endMonth, locale) 
                : item.endYear.toString();
            return `${start} - ${end}`;
        }

        return start;
    }

    function formatDate(year: number, month: number, locale: Locale) {
        const date = new Date(year, month - 1);
        return new Intl.DateTimeFormat(locale === 'fr' ? 'fr-FR' : 'en-US', {
            month: 'short',
            year: 'numeric'
        }).format(date);
    }

    const resumeLinkFR: string = "http://typst.bilele.tech/resume-resume-fr.pdf";
    const resumeLinkEN: string = "";
</script>

<svelte:head>
    <title>Home</title> 
</svelte:head>

<Header>
    <Stack gap="s2">
        <Flex direction="row" align="center" justify="space-between" style="flex-wrap: wrap-reverse; width: 100%;">
            <Stack style="width: auto; margin: 0;" paddingHorizontal="zero" paddingVertical="zero">
                <Stack gap="s4" paddingHorizontal="zero" paddingVertical="zero">
                    {#key $locale}
                        <h2 use:hackreveal={{ duration: 1500, inViewOptions: { threshold: 0.5 } }}>
                            {t('hero.greeting', $locale)}
                        </h2>
                    {/key}
                    <Flex>
                        {#each socials as s}
                            <Social {...s} />
                        {/each}
                    </Flex>
                </Stack>
                <Stack gap="s4" paddingVertical="zero">
                    <span>{t('hero.status', $locale)}</span>
                    <span style="text-transform: uppercase;">{t('a', $locale)} <a href="https://www.enseeiht.fr/fr/index.html" target="_blank" style="font-weight: bold;">ENSEEIHT</a></span>
                    <span>{t('hero.location', $locale)}</span>
                </Stack>
            </Stack>
            
            <img class="header-logo" src="/logo-bilele.webp" alt="logo" />
        </Flex>
        <p>
            {@html t('hero.bio', $locale)}
        </p>
        <Frame>
            <Stack paddingVertical="zero">
                <h5><b>{@html t('announcement.title', $locale)}</b></h5>
                <span><small>{@html t('announcement.description', $locale)}</small></span>
                <Flex gap="s4">
                    {#each socials as s}
                    <Social {...s} size="1.2rem" />
                    {/each}
                </Flex>
                <Flex>
                    <!-- resume -->
                    <Button variant="default" target="_blank" href={resumeLinkFR}>{t('hero.resume', $locale)}</Button>
                </Flex>
            </Stack>
        </Frame>
    </Stack>
</Header>

{#key $locale}
<article>

<Color>
    <Stack>
        <TableOfContents depth={3} />
    </Stack>
</Color>

<Stack>
    <h2 use:typewriter={{ duration: 1000, inViewOptions: { threshold: 0.5 } }}>
        {t('sections.ppp', $locale) ?? 'Professional Project (PPP)'}
    </h2>
    <span class="muted">
        Direct links to all required documents and sections for the ENSEEIHT PPP evaluation.
    </span>

    Note : This section will soon be ready.

    <Flex style="flex-wrap: wrap; gap: var(--size-s3);">
        <!-- 1. Dossier de candidature -->
        <Frame style="flex: 1 1 100%">
            <Stack gap="s2" paddingVertical="zero">
                <Stack gap="zero" paddingVertical="zero">
                    <h4>Application File</h4>
                    <span class="muted">Job ad, Cover Letter & CV (FR / EN)</span>
                </Stack>
                <Flex gap="s4" style="flex-wrap: wrap;">
                    <Button variant="secondary" href={resumeLinkFR} target="_blank">CV (FR)</Button>
                    <Button variant="secondary" href={resumeLinkEN} target="_blank">CV (EN)</Button>
                    <Button variant="variant" href="" target="_blank">Cover Letter</Button>
                    <Button variant="variant" href="https://www.irit.fr/faire-son-stage-a-lirit/" target="_blank">Job Ad</Button>
                </Flex>
            </Stack>
        </Frame>

        <Flex style="flex-wrap: wrap; gap: var(--size-s3); align-items: stretch; width: 100%;">
            <!-- 2. Stages & LinkedIn -->
            <Frame style="flex: 1 1 0; min-width: 280px;">
                <Stack gap="s2" paddingVertical="zero">
                    <Stack gap="zero" paddingVertical="zero">
                        <h4>Career & Network</h4>
                        <span class="muted">Internship reports & LinkedIn profile</span>
                    </Stack>
                    <Flex gap="s4" style="flex-wrap: wrap;">
                        <Button variant="variant" href="#experience">Internship Report</Button>
                        <Button variant="secondary" href="https://www.linkedin.com/in/TON-LIEN" target="_blank" icon={SquareArrowUpRightExit}>LinkedIn</Button>
                    </Flex>
                </Stack>
            </Frame>

            <!-- 3. Pitch Vidéo & Slides -->
            <Frame style="flex: 1 1 0; min-width: 280px;">
                <Stack gap="s2" paddingVertical="zero">
                    <Stack gap="zero" paddingVertical="zero">
                        <h4>Pitch & Presentation</h4>
                        <span class="muted">Video pitch and January PPT</span>
                    </Stack>
                    <Flex gap="s4" style="flex-wrap: wrap;">
                        <Button variant="secondary" href="https://lien-vers-ta-video" target="_blank" icon={ArrowRight}>Video Pitch (2-3 min)</Button>
                        <!-- <Button href="/ppp/january-presentation.pdf" target="_blank">January Slides (PPT/PDF)</Button> -->
                    </Flex>
                </Stack>
            </Frame>
        </Flex>

        <!-- 4. Mobilité, Carbone & Networking -->
        <Frame style="flex: 1 1 100%">
            <Stack gap="s2" paddingVertical="zero">
                <Stack gap="zero" paddingVertical="zero">
                    <h4>Mobility</h4>
                    <span class="muted">Roadmap, carbon footprint & networking</span>
                </Stack>
                <Flex gap="s4" style="flex-wrap: wrap;">
                    <Button variant="variant" href="#mobility">Mobility Section</Button>
                    <!-- <Button href="/ppp/mobility-roadmap.pdf" target="_blank">Roadmap & CO₂</Button> -->
                    <!-- <Button href="/ppp/mjg-certificate.pdf" target="_blank">MJG Certificate</Button> -->
                </Flex>
            </Stack>
        </Frame>

        <!-- 5. Liens rapides vers les autres onglets requis -->
        <Frame style="flex: 1 1 100%">
            <Flex justify="space-between" align="center" style="flex-wrap: wrap; gap: var(--size-s3);">
                <span><b>Other Required Tabs:</b></span>
                <Flex gap="s4" style="flex-wrap: wrap;">
                    <Button variant="variant" href="#Projets">Technical Projects</Button>
                    <Button variant="variant" href="#rse">RSE & Civic Engagement</Button>
                </Flex>
            </Flex>
        </Frame>
    </Flex>
</Stack>

<Stack id="experience">
    <h2 use:typewriter={{ duration: 1500, inViewOptions: { threshold: 0.5 } }}>
        {t('sections.career', $locale)}
    </h2>
    <Stack gap="s1">
        {#each career as c}
            <TimelineItem
                item={c}
                locale={$locale}
                date={getJsonDate(c, $locale)}
                noline
            />
        {/each}
    </Stack>
</Stack>

<!-- PROJECTS -->

<Stack id="Projets">
    <h2 use:typewriter={{ duration: 1000, inViewOptions: { threshold: 0.5 } }}>
        {t('sections.projects', $locale)}
    </h2>

    <Stack>
        <Flex>
            <Card
                name="teletype-ui"
                stacks={["Svelte", "TypeScript"]}
                src="showcase/teletype-ui1.webp"
                description="A classic computer-science-inspired UI component library designed for developer portfolios, technical showcases, and minimalist web applications." 
                href="/projects"
            />
            <Card
                name="Entropix"
                stacks={["C++"]}
                src="showcase/entropix1.webp"
                description="Entropix is a 2D grid-based particle simulation game developed in C++."
                href="/projects"
            />
            <Frame>
                <Flex direction="column" justify="center" style="flex-grow: 1; height: 100%;">
                    <span style="font-family: 'Space Mono'; font-size: 1.5 rem"><b>{t('seeprojectsdesc', $locale)}</b></span>
                    <Button href="/projects" icon={ArrowRight}>
                        {t('seeprojects', $locale)}
                    </Button>
                </Flex>
            </Frame>
        </Flex>
    </Stack>
</Stack>

<Stack>
    <h2 use:typewriter={{ duration: 1000, inViewOptions: { threshold: 0.5 } }}>
        {t('sections.education', $locale)}
    </h2>
    <Stack gap="zero">
        {#each education as e, i}
            <TimelineItem 
                item={e} 
                locale={$locale} 
                date={getJsonDate(e, $locale)} 
                end={i === education.length - 1} 
                spacing="3rem"
            />
        {/each}
    </Stack>
</Stack>

<Stack>
    <h2 use:typewriter={{ duration: 1000, inViewOptions: { threshold: 0.5 } }}>
        {t('sections.interests', $locale)}
    </h2>
    <Stack>
        <h3>Art</h3>

        <p>{@html t('interests.graph', $locale)}</p>

        <p>{@html t('interests.graphnet7', $locale)}</p>

        <div style="max-width: min(100%, 700px); margin: auto; margin-top: var(--size-s2)">
            <PictureGroup height="40rem" srcs={["showcase/net7-swerc.webp", "showcase/net7-cdl.webp", "showcase/net7-cdl-2.webp"]} />
        </div>

        <Flex justify="center" style="width: 70%;">
            <div class="sketchfab-embed-wrapper"> 
                <iframe title="Blastech DH-17 Star Wars Blaster" frameborder="0" allow="fullscreen" src="https://sketchfab.com/models/d5f8a98ddf1f45cc8dca359c5521d5ab/embed"></iframe> 
            </div>
            <div class="sketchfab-embed-wrapper"> 
                <iframe title="Star Wars Empire Troop Transport | Andor" frameborder="0" allow="fullscreen" src="https://sketchfab.com/models/a33a4d5fceb74b929dbabb3cb5506b29/embed"></iframe> 
            </div>
            <div class="sketchfab-embed-wrapper"> 
                <iframe title="Blastech B1-NA | Star Wars Blaster" frameborder="0" allow="fullscreen" src="https://sketchfab.com/models/a815aa634beb4aba8316b5850c20a00b/embed"></iframe> 
            </div>
        </Flex>
        
        <h3 style="margin-top: var(--size-s6);">{t('interests.volunteeringtitle', $locale)}</h3>
        <p>{@html t('interests.volunteeringdesc', $locale)}</p>

        <Stack gap="s1" id="rse" style="margin-top: var(--size-s3);">
            {#each volunteering as v}
                <div>
                    <Flex justify="space-between" align="center">
                        <h4>{v.title}</h4>
                        <small class="muted">{v.date}</small>
                    </Flex>
                    <p class="muted">{@html t(v.description as any, $locale)}</p>
                    
                    {#if v.images && v.images.length > 0}
                        <div style="max-width: min(100%, 700px); margin: auto; margin-top: var(--size-s2)">
                            <PictureGroup height="20rem" srcs={v.images} />
                        </div>
                    {/if}
                </div>
            {/each}
        </Stack>
    </Stack>
</Stack>

<Stack id="mobility">
    <h2>{t('sections.mobility', $locale)}</h2>
    <p>{@html t('mobility.description', $locale)}</p>
</Stack>

<Color>
    <Stack gap="s2">
        <Stack paddingVertical="zero" gap="s3">
            <h2 use:typewriter={{ duration: 1000, inViewOptions: { threshold: 0.5 } }}>
                {t('sections.contacts', $locale)}
            </h2>
            <Flex>
                {#each socials as s}
                    <Social {...s} />
                {/each}
            </Flex>
        </Stack>

        <Stack paddingVertical="zero" gap="s4">
            <span><b>Bilèle El Haddadi</b></span>
            <span class="text-secondary text-sm">
                Engineering Student at ENSEEIHT • Based in Toulouse, France
            </span>
        </Stack>
    </Stack>
</Color>

</article>
{/key}

<style>
    .header-logo {
        max-width: 200px;
        max-height: 100%;
        width: auto;
        object-fit: contain;
        min-height: 0;
    }

    h4 {
        margin-bottom: 1rem;
        font-size: 1.5rem;
    }
</style>
