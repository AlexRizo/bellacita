<script lang="ts">
	import * as Form from '$lib/components/ui/form';
	import { Input } from '$lib/components/ui/input';
	import { superForm, type Infer, type SuperValidated } from 'sveltekit-superforms';
	import { zod4Client } from 'sveltekit-superforms/adapters';
	import { registerSchema, type RegisterSchema } from './register-schema';
	import Button from '$lib/components/ui/button/button.svelte';
	import FormError from '$lib/components/common/FormError.svelte';
	import { Spinner } from '$lib/components/ui/spinner';
	import { resolve } from '$app/paths';

	let { data }: { data: { form: SuperValidated<Infer<RegisterSchema>> } } = $props();

	// svelte-ignore state_referenced_locally
	const form = superForm(data.form, {
		validators: zod4Client(registerSchema)
	});

	const { form: formData, enhance, submitting, errors } = form;
</script>

<form method="POST" use:enhance class="w-xs space-y-5">
	<Form.Field {form} name="name">
		<Form.FormControl>
			{#snippet children({ props })}
				<Form.Label>Nombre</Form.Label>
				<Input
					{...props}
					type="text"
					placeholder="Nombre"
					autocomplete="name"
					bind:value={$formData.name}
				/>
			{/snippet}
		</Form.FormControl>
		<Form.FormFieldErrors />
	</Form.Field>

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
					autocomplete="new-password"
					bind:value={$formData.password}
				/>
			{/snippet}
		</Form.FormControl>
		<Form.FormFieldErrors />
	</Form.Field>

	<Form.Field {form} name="confirmPassword">
		<Form.FormControl>
			{#snippet children({ props })}
				<Form.FormLabel>Confirma tu contraseña</Form.FormLabel>
				<Input
					{...props}
					type="password"
					placeholder="••••••••"
					autocomplete="new-password"
					bind:value={$formData.confirmPassword}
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
			Registrando...
		{:else}
			Registrarse
		{/if}
	</Button>
	<div class="flex flex-col items-center justify-between">
		<a href={resolve('/auth/login')}>¿Ya tienes una cuenta? Inicia Sesión</a>
	</div>
</form>
