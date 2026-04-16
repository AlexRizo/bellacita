<script lang="ts">
	import RegisterForm from '$lib/components/auth/signup/register-form.svelte';
	let { data } = $props();
</script>

<section class="flex size-full flex-row">
	<div class="flex size-full items-center justify-center bg-primary"></div>
	<div class="flex size-full items-center justify-center bg-white">
		<RegisterForm {data} />
	</div>
</section>
