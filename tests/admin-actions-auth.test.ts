import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'
import { expect, test } from 'vitest'

const publicActions = new Set([
	'app/routes/_guest.login.tsx',
	'app/routes/logout.tsx',
	'app/routes/_guest.playground.$playgroundId.calendar._index.tsx',
])

function listRouteFiles(directory: string): string[] {
	return readdirSync(directory).flatMap((entry) => {
		const path = join(directory, entry)
		if (statSync(path).isDirectory()) return listRouteFiles(path)
		return path.endsWith('.tsx') ? [path] : []
	})
}

test('le action di scrittura richiedono la sessione admin', () => {
	const missing = listRouteFiles('app/routes').flatMap((file) => {
		const source = readFileSync(file, 'utf8')
		const hasAction = /export (const action|async function action)/.test(source)
		if (!hasAction || publicActions.has(file)) return []
		return source.includes('checkUserIsLoggedIn') ? [] : [file]
	})

	expect(missing).toEqual([])
})
