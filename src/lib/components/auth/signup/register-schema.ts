import z from 'zod';

export const registerSchema = z
	.object({
		name: z.string({ error: 'El nombre es requerido.' }).min(3),
		email: z.email({ error: 'El correo es requerido.' }),
		password: z
			.string({ error: 'La contraseña es requerida.' })
			.min(6, 'La contraseña debe tener al menos 6 caracteres.'),
		confirmPassword: z
			.string({ error: 'La confirmación de la contraseña es requerida.' })
			.min(1, { error: 'La confirmación de la contraseña es requerida.' })
	})
	.refine((data) => data.password === data.confirmPassword, {
		message: 'Las contraseñas no coinciden.',
		path: ['confirmPassword']
	});

export type RegisterSchema = typeof registerSchema;
