import { env as publicEnv } from '$env/dynamic/public';
import z from 'zod';

const publicEnvSchema = z.object({
	PUBLIC_API_URL: z.url()
});

export const env = publicEnvSchema.parse(publicEnv);
