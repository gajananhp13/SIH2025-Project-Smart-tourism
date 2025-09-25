import { useMemo } from 'react'

export default function SafetyScore({ score = 0.82, reasons = [] as string[] }: { score?: number; reasons?: string[] }) {
	const level = useMemo(()=>{
		if (score >= 0.85) return { label: 'Excellent', ring: 'from-green-400 to-emerald-500' }
		if (score >= 0.7) return { label: 'Good', ring: 'from-emerald-400 to-green-500' }
		if (score >= 0.5) return { label: 'Moderate', ring: 'from-amber-400 to-yellow-500' }
		return { label: 'Caution', ring: 'from-orange-400 to-red-500' }
	}, [score])
	return (
		<div className="flex flex-col items-center gap-2">
			<div className="rounded-full p-1 transition hover:drop-shadow-brand">
				<div className={`bg-gradient-to-br ${level.ring} rounded-full p-1`}>
					<div className="flex h-28 w-28 items-center justify-center rounded-full bg-white">
						<div className="text-center">
							<div className="text-3xl font-extrabold text-slate-900">{Math.round(score*100)}</div>
							<div className="text-xs text-slate-500">Safety</div>
						</div>
					</div>
				</div>
			</div>
			<div className="text-sm font-semibold text-slate-700">{level.label}</div>
			{reasons.length > 0 && (
				<div className="text-center text-xs text-slate-500">Why: {reasons.join(', ')}</div>
			)}
		</div>
	)
}
