import './i18n'
import './index.css'
import { AuthProvider } from './contexts/AuthContext'
import Landing from './screens/Landing'

export default function App(){
	return (
		<AuthProvider>
			<Landing />
		</AuthProvider>
	)
}
