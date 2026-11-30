import { MapPin, Navigation } from 'lucide-react'
import { useState } from 'react'
import { Button } from '~/components/ui/button'
import {
	eventVenueGoogleMapsEmbedUrl,
	eventVenueGoogleMapsUrl,
	eventVenueName,
} from '~/lib/event-venue-map'

export function EventVenueMap() {
	const [showMap, setShowMap] = useState(false)

	return (
		<div className="space-y-4">
			{showMap ? (
				<div className="overflow-hidden rounded-xl border border-slate-300/70 bg-white/80 shadow-inner">
					<iframe
						title={`Mappa di ${eventVenueName}`}
						src={eventVenueGoogleMapsEmbedUrl}
						className="h-80 w-full border-0 sm:h-96"
						loading="lazy"
						referrerPolicy="no-referrer"
						allowFullScreen
					/>
				</div>
			) : (
				<div className="flex h-80 flex-col items-center justify-center gap-3 rounded-xl border border-slate-300/70 bg-slate-100 px-6 text-center sm:h-96">
					<MapPin className="h-8 w-8 text-red-600" aria-hidden />
					<p className="text-base font-semibold text-slate-950">
						{eventVenueName}
					</p>
					<p className="max-w-sm text-sm leading-relaxed text-slate-800">
						La mappa è su Google, si apre solo al tuo click.
					</p>
					<Button type="button" onClick={() => setShowMap(true)}>
						Mostra la mappa
					</Button>
				</div>
			)}

			<div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
				<p className="flex items-center gap-2 text-sm text-slate-800">
					<MapPin className="h-4 w-4 shrink-0 text-red-600" aria-hidden />
					<a
						href={eventVenueGoogleMapsUrl}
						target="_blank"
						rel="noreferrer"
						className="font-medium text-slate-950 underline underline-offset-2 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:outline-none"
					>
						{eventVenueName}
					</a>
				</p>
				<a
					href={eventVenueGoogleMapsUrl}
					target="_blank"
					rel="noreferrer"
					className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-950 shadow-sm transition hover:bg-slate-50 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:outline-none"
				>
					<Navigation className="h-4 w-4" aria-hidden />
					Apri in Google Maps
				</a>
			</div>
		</div>
	)
}
