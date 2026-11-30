import { readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

test('le pagine non contattano Google Fonts', () => {
	const root = readFileSync('app/root.tsx', 'utf8')
	const css = readFileSync('app/tailwind.css', 'utf8')
	const fontCss = readFileSync('app/fonts/inter.css', 'utf8')
	const sources = `${root}\n${css}\n${fontCss}`

	expect(sources).not.toMatch(/fonts\.googleapis\.com|fonts\.gstatic\.com/)
	expect(fontCss).toMatch(/@font-face/)
	expect(fontCss).toMatch(/font-family:\s*'Inter'/)
	expect(root).toContain(`import './fonts/inter.css'`)
})
