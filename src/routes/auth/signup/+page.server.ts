import { registerSchema } from '$lib/components/auth/signup/register-schema';
import { auth } from '$lib/server/auth';
import { fail, redirect } from '@sveltejs/kit';
import { isAPIError } from 'better-auth/api';
import { setError, superValidate } from 'sveltekit-superforms';
import { zod4 } from 'sveltekit-superforms/adapters';

export const load = async () => {
	const form = await superValidate(zod4(registerSchema));

	return { form };
};

export const actions = {
	default: async ({ request }) => {
		const form = await superValidate(request, zod4(registerSchema));

		if (!form.valid) {
			return fail(400, { form });
		}

		const { name, email, password } = form.data;

		try {
			await auth.api.signUpEmail({
				body: { name, email, password }
			});
		} catch (error) {
			if (isAPIError(error)) {
				if (error.message.includes('already exists')) {
					return setError(form, 'email', 'El correo electrónico ya está registrado.');
				}
				return setError(form, '', error.message);
			}
			console.log(error);
			return setError(form, '', 'Ocurrió un error inesperado');
		}

		throw redirect(303, '/dashboard');
	}
};
