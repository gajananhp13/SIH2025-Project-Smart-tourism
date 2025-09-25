import { useTranslation } from 'react-i18next'

const options = [
	{ code: 'en', label: 'English' },
	{ code: 'hi', label: 'हिन्दी' },
	{ code: 'bn', label: 'বাংলা' },
	{ code: 'ta', label: 'தமிழ்' },
	{ code: 'te', label: 'తెలుగు' },
	{ code: 'mr', label: 'मराठी' },
	{ code: 'gu', label: 'ગુજરાતી' },
	{ code: 'kn', label: 'ಕನ್ನಡ' },
	{ code: 'ml', label: 'മലയാളം' },
	{ code: 'pa', label: 'ਪੰਜਾਬੀ' },
	{ code: 'or', label: 'ଓଡ଼ିଆ' },
	{ code: 'ur', label: 'اردو' },
	{ code: 'as', label: 'অসমীয়া' },
]

export default function LanguageSelector(){
	const { i18n } = useTranslation()
	return (
		<select className="rounded-md border border-slate-200 bg-white px-3 py-2 text-sm" value={i18n.language} onChange={(e)=> i18n.changeLanguage(e.target.value)}>
			{options.map(o => (
				<option key={o.code} value={o.code}>{o.label}</option>
			))}
		</select>
	)
}
