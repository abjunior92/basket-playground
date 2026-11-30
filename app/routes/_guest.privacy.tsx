import { type MetaFunction } from '@remix-run/node'
import Header from '~/components/Header'
import { privacySections } from '~/lib/privacy-notice'

export const meta: MetaFunction = () => {
	return [
		{ title: 'Informativa privacy' },
		{
			name: 'description',
			content: 'Informativa privacy del Torneo 3vs3 Longara',
		},
	]
}

export default function PrivacyPage() {
	return (
		<main className="mx-auto max-w-2xl space-y-6 px-4 py-6">
			<Header title="Informativa privacy" backLink="/playground/showcase" />
			<p className="text-sm leading-relaxed text-slate-800">
				Questa pagina descrive i dati trattati dal sito del Torneo 3vs3 Longara,
				usato per calendari, risultati e rose. I caratteri e i conteggi di
				visita non installano cookie sul tuo dispositivo.
			</p>
			{privacySections.map((section) => (
				<section key={section.heading} className="section-blur space-y-2">
					<h2 className="text-lg font-semibold text-slate-950">
						{section.heading}
					</h2>
					{section.paragraphs.map((paragraph) => (
						<p
							key={paragraph}
							className="text-sm leading-relaxed text-slate-800"
						>
							{paragraph}
						</p>
					))}
				</section>
			))}
			<p className="text-sm leading-relaxed text-slate-800">
				<a
					href="https://www.goatcounter.com/help/privacy"
					target="_blank"
					rel="noreferrer"
					className="font-medium text-slate-950 underline underline-offset-2 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:outline-none"
				>
					Informativa di GoatCounter
				</a>
			</p>
		</main>
	)
}
