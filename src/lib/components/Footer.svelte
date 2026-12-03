<script lang="ts">
    import { Stack, Flex } from 'teletype-ui';

    type SocialItem = {
        platform: string;
        name: string;
        icon: string;
        url: string;
    };

    interface Props {
        socials?: SocialItem[];
    }

    let {
        socials = []
    }: Props = $props();
</script>

<footer>
    <hr />

    <Flex justify="center" align="center" gap="s2" class="footer-links">
        {#each socials as s, i}
            <span>
                {s.platform}: <a href={s.url} target="_blank" rel="noreferrer">{s.name}</a>
            </span>
        {/each}
    </Flex>

    <hr />

    <Stack align="center" gap="s4" class="footer-meta">
        <span>Built with <a href="https://svelte.dev/" target="_blank" rel="noreferrer">Svelte</a> &amp; <a href="https://teletype.bilele.tech/" target="_blank" rel="noreferrer">teletype-ui</a></span>
        <span>© {new Date().getFullYear()} Bilèle El Haddadi. All rights reserved.</span>
    </Stack>
</footer>

<style>
    footer {
        width: 100%;
        color: rgba(255, 255, 255, 0.45);
        font-size: 0.9rem;
    }

    hr {
        width: min(90%, 1400px);
        margin: auto;
        border: none;
        border-top: 1px solid rgba(255, 255, 255, 0.1);
    }

    :global(.footer-links) {
        padding: var(--size-s3) 1rem;
        flex-wrap: wrap;
        text-align: center;
    }

    :global(.footer-meta) {
        padding: var(--size-s3) 1rem;
        text-align: center;
    }

    footer a {
        color: rgba(255, 255, 255, 0.65);
        text-decoration: none;
        transition: color 0.2s ease;
    }

    footer a:hover {
        color: #ffffff;
        text-decoration: underline;
    }
</style>
