import { useTranslation } from 'react-i18next'
import { useState, useEffect } from 'react'
import { useAuth } from '../contexts/AuthContext'

type Kyc = { name: string; nationality: string; passportNumber?: string; aadhaar?: string }
type User = { id: string; email: string; name: string; role: 'tourist' | 'authority' }

interface DigitalIdData {
  id: string
  qr: string
  expiresAt: string
  tx: string
}

export default function DigitalIdCard({ kyc, user }: { kyc?: Kyc; user?: User }){
	const { t } = useTranslation()
	const { token, isAuthenticated } = useAuth()
	const [digitalId, setDigitalId] = useState<DigitalIdData | null>(null)
	const [loading, setLoading] = useState(false)
	const [error, setError] = useState<string | null>(null)

	useEffect(() => {
		if (isAuthenticated && user?.role === 'tourist') {
			fetchDigitalId()
		}
	}, [isAuthenticated, user])

	const fetchDigitalId = async () => {
		if (!token) return
		
		setLoading(true)
		try {
			const response = await fetch('/api/digital-id/me', {
				headers: {
					'Authorization': `Bearer ${token}`,
				},
			})
			
			if (response.ok) {
				const data = await response.json()
				setDigitalId(data)
			} else {
				setDigitalId(null)
			}
		} catch (err) {
			setError('Failed to fetch digital ID')
		} finally {
			setLoading(false)
		}
	}

	const issueDigitalId = async () => {
		if (!token) return
		
		setLoading(true)
		setError(null)
		try {
			const response = await fetch('/api/digital-id/issue', {
				method: 'POST',
				headers: {
					'Authorization': `Bearer ${token}`,
					'Content-Type': 'application/json',
				},
			})
			
			if (response.ok) {
				const data = await response.json()
				setDigitalId(data)
			} else {
				const errorData = await response.json()
				setError(errorData.error || 'Failed to issue digital ID')
			}
		} catch (err) {
			setError('Failed to issue digital ID')
		} finally {
			setLoading(false)
		}
	}

	const displayKyc = kyc || (user ? { name: user.name, nationality: 'IN' } : { name: 'Demo User', nationality: 'IN' })

	return (
		<div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-soft">
			<div className="bg-gradient-to-r from-primary to-sky-400 p-3 text-white">
				<div className="text-xs uppercase tracking-wide opacity-90">{t('features.id')}</div>
			</div>
			<div className="flex items-center gap-4 p-4">
				<div className="flex-1">
					<div className="text-sm"><span className="font-semibold">{t('labels.name')}:</span> {displayKyc.name}</div>
					<div className="text-sm"><span className="font-semibold">{t('labels.nationality')}:</span> {displayKyc.nationality}</div>
					{displayKyc.passportNumber && <div className="text-sm"><span className="font-semibold">{t('labels.passport')}:</span> {displayKyc.passportNumber}</div>}
					{displayKyc.aadhaar && <div className="text-sm"><span className="font-semibold">{t('labels.aadhaar')}:</span> {displayKyc.aadhaar}</div>}
				</div>
				<div className="h-20 w-20 rounded bg-[length:200%_100%] bg-gradient-to-r from-slate-200 via-slate-100 to-slate-200 animate-shimmer" aria-label="QR placeholder">
					{digitalId?.qr && (
						<img src={digitalId.qr} alt="Digital ID QR Code" className="h-full w-full rounded" />
					)}
				</div>
			</div>
			<div className="border-t border-slate-200 p-3">
				{isAuthenticated && user?.role === 'tourist' ? (
					<div className="space-y-2">
						{digitalId ? (
							<div className="text-xs text-slate-500">
								{t('labels.expires')}: {new Date(digitalId.expiresAt).toLocaleString()} • {t('labels.onchainTx')}: {digitalId.tx.slice(0, 6)}…{digitalId.tx.slice(-3)}
							</div>
						) : (
							<div className="text-xs text-slate-500">No active digital ID</div>
						)}
						<button
							onClick={digitalId ? fetchDigitalId : issueDigitalId}
							disabled={loading}
							className="w-full rounded bg-blue-500 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-blue-600 disabled:opacity-50"
						>
							{loading ? 'Loading...' : (digitalId ? 'Refresh' : 'Issue Digital ID')}
						</button>
						{error && <div className="text-xs text-red-500">{error}</div>}
					</div>
				) : (
					<div className="text-xs text-slate-500">{t('labels.expires')}: 24h • {t('labels.onchainTx')}: 0xabc…123</div>
				)}
			</div>
		</div>
	)
}
