import '$lib/envs/server/env';
import { auth } from '$lib/server/auth';
import { redirect, type Handle } from '@sveltejs/kit';
import { svelteKitHandler } from 'better-auth/svelte-kit';

const AUTH_ROUTES = ['/auth'];
const PROTECTED_PREFIXES = ['/dashboard'];

export const handle: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({
		headers: event.request.headers
	});

	event.locals.session = session?.session ?? null;
	event.locals.user = session?.user ?? null;

	const { pathname, search } = event.url;
	const isLoggedIn = !!event.locals.session;

	const isAuthRoute = AUTH_ROUTES.some((route) => pathname.startsWith(route));
	const isProtectedRoute = PROTECTED_PREFIXES.some((prefix) => pathname.startsWith(prefix));

	if (!isLoggedIn && isProtectedRoute) {
		const redirectTo = pathname + search;

		throw redirect(302, `/auth/login?redirectTo=${encodeURIComponent(redirectTo)}`);
	}

	if (isLoggedIn && isAuthRoute) {
		throw redirect(302, '/dashboard');
	}

	return svelteKitHandler({
		auth,
		event,
		resolve,
		building: false
	});
};
