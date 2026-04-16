<script lang="ts">
	import { goto } from '$app/navigation';
	import { resolve } from '$app/paths';
	import { authClient } from '$lib/auth-client';
	import Button from '$lib/components/ui/button/button.svelte';

	const session = authClient.useSession();

	const handleLogout = async () => {
		await authClient.signOut({
			fetchOptions: {
				onSuccess: () => {
					goto(resolve('/auth/login'));
				}
			}
		});
	};
</script>

{#if $session.data}
	<Button type="submit" onclick={handleLogout}>Cerrar sesión</Button>
{/if}
