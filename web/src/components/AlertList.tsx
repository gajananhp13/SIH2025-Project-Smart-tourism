import { useTranslation } from 'react-i18next'

type Alert = { id: string; type: 'panic'|'geofence_enter'|'geofence_exit'; at: string; location?: string }

export default function AlertList({ items }: { items: Alert[] }){
	const { t } = useTranslation()
	const iconFor = (tpe: Alert['type']) => tpe==='panic' ? '🚨' : (tpe==='geofence_enter' ? '⬅️' : '➡️')
	const labelFor = (tpe: Alert['type']) => tpe==='panic' ? t('alerts.panic') : (tpe==='geofence_enter' ? t('alerts.entered') : t('alerts.exited'))
	return (
		<div className="divide-y divide-slate-200 rounded-xl border border-slate-200 bg-white">
			{items.map(a => (
				<div key={a.id} className="flex items-center justify-between p-3">
					<div className="flex items-center gap-2">
						<span className="text-lg">{iconFor(a.type)}</span>
						<div>
							<div className="text-sm font-semibold text-slate-900">{labelFor(a.type)}</div>
							<div className="text-xs text-slate-500">{a.at}{a.location ? ` • ${a.location}` : ''}</div>
						</div>
					</div>
				</div>
			))}
		</div>
	)
}
