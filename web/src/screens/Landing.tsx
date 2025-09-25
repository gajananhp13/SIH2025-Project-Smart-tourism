import { useTranslation } from 'react-i18next'
import { FaQrcode, FaShieldAlt, FaLanguage, FaBell, FaRoute, FaExternalLinkAlt } from 'react-icons/fa'
import FeatureCard from '../components/FeatureCard'
import SafetyScore from '../components/SafetyScore'
import DigitalIdCard from '../components/DigitalIdCard'
import AlertList from '../components/AlertList'
import LanguageSelector from '../components/LanguageSelector'
import Footer from '../components/Footer'
import DemoAuthButtons from '../components/DemoAuthButtons'
import VerifyDigitalId from '../components/VerifyDigitalId'
import { useAuth } from '../contexts/AuthContext'

const mockKyc = { name: 'Aarav Sharma', nationality: 'India', passportNumber: 'P1234567' }
const mockScore = { score: 0.82, reasons: ['low-risk itinerary', 'daytime travel'] }
const mockAlerts = [
	{ id: '1', type: 'geofence_enter' as const, at: '2025-09-25 09:30', location: 'Red Fort Zone' },
	{ id: '2', type: 'geofence_exit' as const, at: '2025-09-25 10:15', location: 'Red Fort Zone' },
	{ id: '3', type: 'panic' as const, at: '2025-09-25 21:05', location: 'Connaught Place' },
]

export default function Landing(){
	const { t } = useTranslation()
	const { isAuthenticated, user } = useAuth()
	return (
		<div className="min-h-screen bg-gradient-to-b from-white via-primary-soft to-white">
			<header className="sticky top-0 z-10 border-b border-slate-200 bg-white/70 backdrop-blur">
				<div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
					<div className="flex items-center gap-2">
						<img src="/logo.png" alt="TourShield logo" className="h-8 w-8" />
						<div className="text-lg font-extrabold text-slate-900 drop-shadow-sm">{t('appName')}</div>
					</div>
					<nav className="hidden items-center gap-6 md:flex">
						<a href="#features" className="text-sm font-semibold text-slate-700 transition hover:text-slate-900">{t('nav.features')}</a>
						<a href="#score" className="text-sm font-semibold text-slate-700 transition hover:text-slate-900">{t('nav.score')}</a>
						<a href="#alerts" className="text-sm font-semibold text-slate-700 transition hover:text-slate-900">{t('nav.alerts')}</a>
						<a href="#contact" className="text-sm font-semibold text-slate-700 transition hover:text-slate-900">{t('nav.contact')}</a>
						<LanguageSelector />
						<DemoAuthButtons />
					</nav>
				</div>
			</header>

			<main>
				<section className="bg-gradient-to-br from-primary-soft via-white to-sky-50">
					<div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-2">
						<div className="animate-fade-in">
							<h1 className="text-3xl font-extrabold text-slate-900 md:text-5xl">{t('tagline')}</h1>
							<p className="mt-3 max-w-prose text-slate-600">Digital ID, AI safety score, geo-fencing alerts, and an authority dashboard — all in one secure app.</p>
							<div className="mt-6 flex gap-3">
								<a href="#features" className="rounded-md bg-gradient-to-br from-primary to-sky-500 px-5 py-2 text-sm font-bold text-white shadow-soft transition hover:-translate-y-0.5 hover:opacity-90 active:scale-95">{t('cta.getStarted')}</a>
								<a href="#about" className="rounded-md bg-white px-5 py-2 text-sm font-bold text-slate-900 ring-1 ring-slate-200 transition hover:bg-slate-50 active:scale-95">{t('cta.learnMore')}</a>
							</div>
						</div>
						<div className="animate-fade-in-fast rounded-xl border border-slate-200 bg-white/90 p-4 shadow-soft backdrop-blur">
							{isAuthenticated ? (
								<DigitalIdCard user={user} />
							) : (
								<DigitalIdCard kyc={mockKyc} />
							)}
						</div>
					</div>
				</section>

				{isAuthenticated && user?.role === 'authority' && (
					<section className="bg-slate-50">
						<div className="mx-auto max-w-4xl px-4 py-12">
							<h2 className="mb-6 text-2xl font-extrabold text-slate-900">Authority Dashboard</h2>
							<VerifyDigitalId />
						</div>
					</section>
				)}

				<section id="features">
					<div className="mx-auto max-w-6xl px-4 py-12">
						<h2 className="mb-6 text-2xl font-extrabold text-slate-900">{t('sections.coreFeatures')}</h2>
						<div className="grid grid-cols-1 gap-5 md:grid-cols-3">
							<FeatureCard title={t('features.id')} description={t('features.idDesc')}><FaQrcode /></FeatureCard>
							<FeatureCard title={t('features.score')} description={t('features.scoreDesc')}><FaShieldAlt /></FeatureCard>
							<FeatureCard title={t('features.geofence')} description={t('features.geofenceDesc')}><FaRoute /></FeatureCard>
							<FeatureCard title={t('features.panic')} description={t('features.panicDesc')}><FaBell /></FeatureCard>
							<FeatureCard title={t('features.multi')} description={t('features.multiDesc')}><FaLanguage /></FeatureCard>
							<FeatureCard title={t('features.auth')} description={t('features.authDesc')}><FaShieldAlt /></FeatureCard>
						</div>
					</div>
				</section>

				<section id="score" className="bg-slate-50">
					<div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-12 md:grid-cols-2">
						<div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-soft transition hover:shadow-lg">
							<h3 className="mb-3 text-lg font-bold text-slate-900">{t('nav.score')}</h3>
							<SafetyScore score={mockScore.score} reasons={mockScore.reasons} />
						</div>
						<div className="space-y-5">
							<div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-soft">
								<h3 className="mb-3 text-lg font-bold text-slate-900">{t('sections.geoMock')}</h3>
								<div className="flex h-44 items-center justify-center rounded-lg bg-gradient-to-br from-red-50 to-rose-50 text-red-700 shadow-inner">{t('highRiskZone')}</div>
							</div>
							<div className="rounded-2xl border border-slate-200 bg-white/90 p-6 shadow-soft">
								<h3 className="mb-3 text-lg font-bold text-slate-900">{t('sections.panic')}</h3>
								<button className="rounded-full bg-gradient-to-r from-danger to-rose-500 px-6 py-2 text-sm font-bold text-white shadow-soft transition hover:opacity-90 active:scale-95">{t('cta.pressHold')}</button>
							</div>
						</div>
					</div>
				</section>

				<section id="alerts">
					<div className="mx-auto max-w-6xl px-4 py-12">
						<h3 className="mb-4 text-lg font-bold text-slate-900">{t('sections.recentAlerts')}</h3>
						<AlertList items={mockAlerts} />
						<div className="mt-4 text-sm text-slate-600">{t('verificationPreview')} <FaExternalLinkAlt className="inline" /></div>
					</div>
				</section>
			</main>

			<Footer />
		</div>
	)
}
