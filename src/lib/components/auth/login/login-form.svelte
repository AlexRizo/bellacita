<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import { superForm, type Infer, type SuperValidated } from 'sveltekit-superforms';
	import { loginSchema, type LoginSchema } from './login-schema';
	import Button from '$lib/components/ui/button/button.svelte';
	import FormError from '$lib/components/common/FormError.svelte';
	import { Spinner } from '$lib/components/ui/spinner';
	import { resolve } from '$app/paths';
	import { zod4Client } from 'sveltekit-superforms/adapters';

	let { data }: { data: SuperValidated<Infer<LoginSchema>> } = $props();

	// Aquí falla: lifecycle_outside_component
	const form = superForm(data, {
		validators: zod4Client(loginSchema)
	});

	const { form: formData, enhance, errors, submitting } = form;
</script>

<form method="POST" use:enhance class="w-xs space-y-5">
	<Form.Field {form} name="email">
		<Form.FormControl>
			{#snippet children({ props })}
				<Form.Label>Correo</Form.Label>
				<Input
					{...props}
					type="email"
					placeholder="correo@ejemplo.com"
					autocomplete="email"
					bind:value={$formData.email}
				/>
			{/snippet}
		</Form.FormControl>
		<Form.FormFieldErrors />
	</Form.Field>

	<Form.Field {form} name="password">
		<Form.FormControl>
			{#snippet children({ props })}
				<Form.FormLabel>Contraseña</Form.FormLabel>
				<Input
					{...props}
					type="password"
					placeholder="••••••••"
					autocomplete="current-password"
					bind:value={$formData.password}
				/>
			{/snippet}
		</Form.FormControl>
		<Form.FormFieldErrors />
	</Form.Field>

	{#if $errors._errors?.[0]}
		<FormError message={$errors._errors?.[0]} submitting={$submitting} />
	{/if}

	<Button type="submit" class="w-full" disabled={$submitting}>
		{#if $submitting}
			<Spinner />
			Entrando...
		{:else}
			Entrar
		{/if}
	</Button>
	<div class="flex flex-col items-center justify-between">
		<p>¿Olvidaste tu contraseña?</p>
		<a href={resolve('/auth/signup')}>Registrarse</a>
	</div>
</form>
