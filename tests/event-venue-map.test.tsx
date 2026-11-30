import { createElement } from 'react'
import { renderToStaticMarkup } from 'react-dom/server'
import { expect, test } from 'vitest'
import { EventVenueMap } from '~/components/EventVenueMap'

test('la mappa Google non è nel primo HTML', () => {
	const html = renderToStaticMarkup(createElement(EventVenueMap))

	expect(html).not.toContain('google.com/maps')
	expect(html).not.toContain('<iframe')
	expect(html).toContain('Mostra la mappa')
	expect(html).toContain('Apri in Google Maps')
})
