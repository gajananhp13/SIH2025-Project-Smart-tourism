import LanguageSelector from './LanguageSelector'
import { FaFacebook, FaTwitter, FaLinkedin, FaInstagram, FaShieldAlt, FaLock } from 'react-icons/fa'

export default function Footer(){
	const year = new Date().getFullYear()
	return (
		<footer className="border-t border-slate-200 bg-white/90">
			<div className="mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 py-10 md:grid-cols-4">
				{/* Brand & Newsletter */}
				<div className="space-y-3">
					<div className="text-lg font-extrabold text-slate-900">TourShield</div>
					<p className="text-sm text-slate-600">Smart Tourist Safety Monitoring & Incident Response.</p>
					<form className="flex gap-2" onSubmit={(e)=> e.preventDefault()} aria-label="newsletter">
						<input className="w-full rounded-md border border-slate-200 px-3 py-2 text-sm" placeholder="Email for updates" />
						<button className="rounded-md bg-primary px-3 py-2 text-sm font-bold text-white">Subscribe</button>
					</form>
				</div>

				{/* Quick Links */}
				<nav className="space-y-2 text-sm">
					<div className="font-bold text-slate-900">Quick Links</div>
					<ul className="space-y-1">
						<li><a href="#" className="text-slate-600 hover:text-slate-900">Home</a></li>
						<li><a href="#features" className="text-slate-600 hover:text-slate-900">Features</a></li>
						<li><a href="#about" className="text-slate-600 hover:text-slate-900">About Us</a></li>
						<li><a href="#faq" className="text-slate-600 hover:text-slate-900">FAQ</a></li>
						<li><a href="#contact" className="text-slate-600 hover:text-slate-900">Contact Us</a></li>
						<li><a href="#privacy" className="text-slate-600 hover:text-slate-900">Privacy Policy</a></li>
						<li><a href="#terms" className="text-slate-600 hover:text-slate-900">Terms of Service</a></li>
					</ul>
				</nav>

				{/* Contact & Social */}
				<div className="space-y-2 text-sm">
					<div className="font-bold text-slate-900">Contact</div>
					<div className="text-slate-600">support@tourshield.app</div>
					<div className="text-slate-600">+91 99999 88888</div>
					<div className="mt-2 flex items-center gap-3 text-slate-500">
						<a href="#" aria-label="Facebook" className="hover:text-slate-900"><FaFacebook /></a>
						<a href="#" aria-label="Twitter" className="hover:text-slate-900"><FaTwitter /></a>
						<a href="#" aria-label="LinkedIn" className="hover:text-slate-900"><FaLinkedin /></a>
						<a href="#" aria-label="Instagram" className="hover:text-slate-900"><FaInstagram /></a>
					</div>
					<div className="mt-3">
						<LanguageSelector />
					</div>
				</div>

				{/* Accessibility & Trust */}
				<div className="space-y-2 text-sm">
					<div className="font-bold text-slate-900">Accessibility & Trust</div>
					<a href="#accessibility" className="block text-slate-600 hover:text-slate-900">Accessibility Statement</a>
					<div className="flex items-center gap-2 text-slate-600"><FaLock /> End-to-end encryption</div>
					<div className="flex items-center gap-2 text-slate-600"><FaShieldAlt /> GDPR-ready privacy</div>
					<div className="flex items-center gap-2 text-slate-600"><FaShieldAlt /> Verified blockchain logs</div>
					<div className="flex items-center gap-2">
						<button className="rounded-md border border-slate-200 px-2 py-1 text-xs">High Contrast</button>
						<button className="rounded-md border border-slate-200 px-2 py-1 text-xs">A+</button>
					</div>
				</div>
			</div>
			<div className="border-t border-slate-200">
				<div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 text-xs text-slate-500">
					<div>© {year} TourShield • All rights reserved</div>
					<div><a href="#privacy" className="hover:text-slate-700">Data privacy & security</a></div>
				</div>
			</div>
		</footer>
	)
}
