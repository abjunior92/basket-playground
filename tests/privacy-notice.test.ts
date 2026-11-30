import { existsSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

test('esiste una informativa pubblica coerente con i servizi usati', async () => {
	expect(existsSync('app/routes/_guest.privacy.tsx')).toBe(true)

	const { privacyNoticeText } = await import('~/lib/privacy-notice')

	expect(privacyNoticeText).toMatch(/GoatCounter/)
	expect(privacyNoticeText).toMatch(/auth_session/)
	expect(privacyNoticeText).toMatch(/Google Maps/)
	expect(privacyNoticeText).toMatch(/nome, cognome e anno di nascita/)
	expect(privacyNoticeText).not.toMatch(/fonts\.googleapis|banner cookie|Cookiebot/i)
})

test('le pagine pubbliche linkano l’informativa', () => {
	const guestLayout = readFileSync('app/routes/_guest.tsx', 'utf8')

	expect(guestLayout).toContain('to="/privacy"')
	expect(guestLayout).toContain('Informativa privacy')
})
