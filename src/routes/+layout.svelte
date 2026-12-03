<script lang="ts">
    import { setLucideProps } from '@lucide/svelte/context';
    import favicon from '#lib/assets/favicon.svg';
    import { locale } from '#lib/i18n.ts';
    import type { LayoutProps } from './$types';
    import Footer from '#lib/components/Footer.svelte';

    import 'teletype-ui/tokens.css';
    import 'teletype-ui/base.css';

    import { Button } from 'teletype-ui';

    let { data, children }: LayoutProps = $props();

    setLucideProps({
        color: 'var(--bg-app)'
    });
</script>

<svelte:head>
    <link rel="icon" href={favicon} />
</svelte:head>

<div style="position: fixed; top: 0; left: 0; width: 100%; z-index: 1000; pointer-events: none;">
    <div style="max-width: 1200px; margin: 0 auto; position: relative; width: 100%; pointer-events: auto;">
        <div style="position: absolute; top: 1rem; right: 1rem;">
            <Button variant="secondary" onclick={() => ($locale = $locale === 'fr' ? 'en' : 'fr')}>
                {#if $locale === 'en'}
                    🇫🇷
                {:else}
                    🇬🇧
                {/if}
                Language
            </Button>
        </div>
    </div>
</div>

{@render children()}

<br />

<Footer socials={data.socials} />
