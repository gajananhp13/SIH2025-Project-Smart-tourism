import { PropsWithChildren } from 'react'

export default function FeatureCard({ title, description, children }: PropsWithChildren<{ title: string; description: string }>) {
	return (
		<div className="group rounded-2xl border border-slate-200 bg-white/80 p-5 shadow-soft backdrop-blur transition hover:-translate-y-1 hover:shadow-lg">
			<div className="mb-3 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-sky-400 text-white drop-shadow-brand transition group-hover:scale-105">
				{children}
			</div>
			<h3 className="text-lg font-bold text-slate-900">{title}</h3>
			<p className="text-sm text-slate-600">{description}</p>
		</div>
	)
}
