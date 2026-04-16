<script lang="ts">
	let { children } = $props();
</script>

<main class="flex h-screen w-screen flex-row">
	{@render children()}
</main>
