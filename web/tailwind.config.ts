import type { Config } from 'tailwindcss'

export default {
	content: [
		'./index.html',
		'./src/**/*.{ts,tsx}',
	],
	theme: {
		extend: {
			colors: {
				primary: {
					DEFAULT: '#2563eb',
					soft: '#dbeafe'
				},
				success: '#16a34a',
				warning: '#f59e0b',
				danger: '#e11d48'
			},
			boxShadow: {
				soft: '0 10px 30px -12px rgba(0,0,0,0.15)',
				glow: '0 0 0 6px rgba(37,99,235,0.12)'
			},
			dropShadow: {
				brand: '0 10px 25px rgba(37,99,235,0.35)'
			},
			keyframes: {
				fadeIn: { '0%': { opacity: '0', transform: 'translateY(8px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
				fadeInFast: { '0%': { opacity: '0', transform: 'translateY(6px)' }, '100%': { opacity: '1', transform: 'translateY(0)' } },
				float: { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(-6px)' } },
				shimmer: { '0%': { backgroundPosition: '-200% 0' }, '100%': { backgroundPosition: '200% 0' } }
			},
			animation: {
				'fade-in': 'fadeIn 600ms ease-out both',
				'fade-in-fast': 'fadeInFast 400ms ease-out both',
				float: 'float 6s ease-in-out infinite',
				shimmer: 'shimmer 2s linear infinite'
			}
		}
	},
	plugins: []
} satisfies Config
