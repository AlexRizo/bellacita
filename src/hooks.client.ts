import '$lib/envs/public/env';
import type { Handle } from '@sveltejs/kit';

export const handle: Handle = async ({ event, resolve }) => {
	try {
		const response = await resolve(event);
		return response;
	} catch (error) {
		console.log(error);
		return new Response('Internal Server Error', { status: 500 });
	}
};
