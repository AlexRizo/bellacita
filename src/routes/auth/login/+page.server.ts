import { loginSchema } from '$lib/components/auth/login/login-schema';
import { auth } from '$lib/server/auth.js';
import { fail, redirect } from '@sveltejs/kit';
import { isAPIError } from 'better-auth/api';
import { setError, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';

export const load = async () => {
	return {
		form: await superValidate(zod4(loginSchema))
	};
};

export const actions = {
	default: async ({ request }) => {
		const form = await superValidate(request, zod4(loginSchema));

		if (!form.valid) {
			return fail(400, { form });
		}

		const { email, password } = form.data;

		try {
			await auth.api.signInEmail({
				body: { email, password }
			});
		} catch (error) {
			if (isAPIError(error)) {
				return setError(form, '', 'Correo electrónico o contraseña inválidos');
			}

			console.log(error);
			return setError(form, '', 'Ocurrió un error inesperado');
		}
		redirect(303, '/dashboard');
	}
};
