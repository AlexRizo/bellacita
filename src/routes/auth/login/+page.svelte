<script lang="ts">
	import LoginForm from '$lib/components/auth/login/login-form.svelte';
	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();

</script>

<section class="flex size-full flex-row">
	<div class="flex size-full items-center justify-center bg-primary"></div>
	<div class="flex size-full items-center justify-center bg-white">
		<LoginForm data={data.form} />
	</div>
</section>
