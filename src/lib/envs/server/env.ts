import { env as privateEnv } from '$env/dynamic/private';
import z from 'zod';

const serverEnvSchema = z.object({
	DATABASE_URL: z.url(),
	DB_USER: z.string(),
	DB_PASSWORD: z.string(),
	DB_NAME: z.string(),
	DB_PORT: z.string().transform((value) => Number(value)),
	BETTER_AUTH_SECRET: z.string(),
	API_URL: z.url()
});

export const env = serverEnvSchema.parse(privateEnv);
