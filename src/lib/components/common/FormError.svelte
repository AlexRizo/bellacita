<script lang="ts">
	import * as Alert from '$lib/components/ui/alert';
	import { cn } from '$lib/utils';
	import { OctagonX } from '@lucide/svelte';

	let {
		title = 'Ha ocurrido un error',
		message,
		submitting
	}: { title?: string; message: string; submitting: boolean } = $props();
</script>

<Alert.Root variant="destructive" class={cn(submitting && 'opacity-50', 'transition-opacity')}>
	<OctagonX />
	<Alert.Title>{title}</Alert.Title>
	<Alert.Description>{message}</Alert.Description>
</Alert.Root>
