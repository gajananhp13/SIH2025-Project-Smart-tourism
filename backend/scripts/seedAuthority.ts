import 'dotenv/config'
import mongoose from 'mongoose'
import bcrypt from 'bcrypt'
import { User } from '../src/models/User.js'

async function main(){
	const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sih_safety'
	await mongoose.connect(MONGO_URI)
	const email = 'authority@example.com'
	const existing = await User.findOne({ email })
	if (existing) {
		console.log('Authority user already exists:', email)
	} else {
		const password = await bcrypt.hash('Authority@123', 10)
		await User.create({ email, password, name: 'Authority', role: 'authority' })
		console.log('Created authority user:', email, 'password: Authority@123')
	}
	await mongoose.disconnect()
}

main().catch(e=>{ console.error(e); process.exit(1) })
