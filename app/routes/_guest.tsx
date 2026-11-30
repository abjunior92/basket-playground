import { Link, Outlet } from '@remix-run/react'

export default function Layout() {
	return (
		<div className="relative container mx-auto flex min-h-screen w-full flex-col">
			<div className="flex flex-1 flex-col">
				<Outlet />
			</div>
			<footer className="px-4 py-4 text-center">
				<Link
					to="/privacy"
					className="inline-flex min-h-11 items-center text-sm font-medium text-slate-800 underline underline-offset-2 focus-visible:ring-2 focus-visible:ring-slate-400 focus-visible:ring-offset-2 focus-visible:outline-none"
				>
					Informativa privacy
				</Link>
			</footer>
		</div>
	)
}
