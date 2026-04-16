<script lang="ts">
	import Button from '$lib/components/ui/button/button.svelte';

	let { children, data } = $props();
</script>

<section class="flex h-screen flex-col items-center justify-center">
	<p>{data.user?.email}</p>
	{@render children()}
	<form action="/dashboard/logout" method="POST">
		<Button type="submit">Cerrar sesión</Button>
	</form>
</section>
