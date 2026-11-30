import {
	Links,
	Meta,
	Outlet,
	Scripts,
	ScrollRestoration,
	useLoaderData,
} from '@remix-run/react'

import './fonts/inter.css'
import './tailwind.css'
import { GoatCounter } from '~/components/goat-counter'
import { Toaster } from '~/components/ui/toaster'

export const loader = async () => {
	const siteCode = process.env.GOATCOUNTER_SITE_CODE?.trim()

	return {
		goatCounterEndpoint: siteCode
			? `https://${siteCode}.goatcounter.com/count`
			: null,
		goatCounterAllowLocal: process.env.NODE_ENV !== 'production',
	}
}

const App = () => {
	const { goatCounterEndpoint, goatCounterAllowLocal } =
		useLoaderData<typeof loader>()

	return (
		<html lang="en">
			<head>
				<meta charSet="utf-8" />
				<meta name="viewport" content="width=device-width, initial-scale=1" />
				<Meta />
				<Links />
			</head>
			<body>
				<Outlet />
				<Toaster />
				{goatCounterEndpoint ? (
					<GoatCounter
						endpoint={goatCounterEndpoint}
						allowLocal={goatCounterAllowLocal}
					/>
				) : null}
				<ScrollRestoration />
				<Scripts />
			</body>
		</html>
	)
}

export default App
