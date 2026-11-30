import { afterEach, expect, test, vi } from 'vitest'

const originalSecret = process.env.SESSION_SECRET

afterEach(() => {
	if (originalSecret === undefined) delete process.env.SESSION_SECRET
	else process.env.SESSION_SECRET = originalSecret
	vi.resetModules()
})

test('rifiuta di avviarsi senza SESSION_SECRET', async () => {
	delete process.env.SESSION_SECRET
	vi.resetModules()

	await expect(import('~/session.server')).rejects.toThrow(/SESSION_SECRET/)
})

test('non accetta un cookie firmato con un altro SESSION_SECRET', async () => {
	process.env.SESSION_SECRET = 'secret-a-32-characters-minimum!!'
	vi.resetModules()
	const first = await import('~/session.server')
	const session = await first.authSessionStorage.getSession()
	session.set('isAdmin', true)
	const cookie = await first.authSessionStorage.commitSession(session)

	process.env.SESSION_SECRET = 'secret-b-32-characters-minimum!!'
	vi.resetModules()
	const second = await import('~/session.server')
	const restored = await second.authSessionStorage.getSession(cookie)

	expect(restored.get('isAdmin')).toBeUndefined()
})
