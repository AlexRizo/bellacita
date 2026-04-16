<script lang="ts">
	import { invalidateAll } from '$app/navigation';
	import Logout from '$lib/components/auth/logout/logout.svelte';
	import { onMount } from 'svelte';

	let { children, data } = $props();
	onMount(async () => {
		await invalidateAll();
	});
</script>

<section class="flex h-screen flex-col items-center justify-center">
	<p>{data.user?.email}</p>
	{@render children()}
	<Logout />
</section>
