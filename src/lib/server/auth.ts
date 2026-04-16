import { getRequestEvent } from '$app/server';
import { env } from '$env/dynamic/private';
import { prismaAdapter } from '@better-auth/prisma-adapter';
import { betterAuth } from 'better-auth/minimal';
import { sveltekitCookies } from 'better-auth/svelte-kit';
import { PrismaPg } from '@prisma/adapter-pg';
import { PrismaClient } from '@prisma/client';

const adapter = new PrismaPg({
	connectionString: env.DATABASE_URL
});

const prisma = new PrismaClient({
	adapter
});

export const auth = betterAuth({
	secret: env.BETTER_AUTH_SECRET,
	baseURL: env.API_URL,
	database: prismaAdapter(prisma, {
		provider: 'postgresql'
	}),
	emailAndPassword: {
		enabled: true,
		minPasswordLength: 6
	},
	plugins: [sveltekitCookies(getRequestEvent)]
});
