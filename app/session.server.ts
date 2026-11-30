import { createCookieSessionStorage } from '@remix-run/node'

const sessionSecret = process.env.SESSION_SECRET

if (!sessionSecret) {
	throw new Error('SESSION_SECRET must be set')
}

export const authSessionStorage = createCookieSessionStorage({
	cookie: {
		name: 'auth_session',
		secrets: [sessionSecret],
		secure: process.env.NODE_ENV === 'production',
		httpOnly: true,
		path: '/',
		maxAge: 60 * 60 * 24 * 30,
		sameSite: 'lax',
	},
})
