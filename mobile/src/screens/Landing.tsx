import React, { useState } from 'react'
import { SafeAreaView, View, Text, ScrollView, Pressable } from 'react-native'
import SafetyScore from '../components/SafetyScore'
import FeatureCard from '../components/FeatureCard'

// Simple icon placeholders using text emoji; replace with heroicons later
function Icon({ children }: { children: React.ReactNode }){
	return <Text style={{color:'#fff', fontSize:18}}>{children}</Text>
}

export default function Landing(){
	const [tab, setTab] = useState<'home'|'features'|'about'|'contact'>('home')
	return (
		<SafeAreaView style={{flex:1, backgroundColor:'#ffffff'}}>
			<View style={{paddingHorizontal:16,paddingTop:8,paddingBottom:8, borderBottomWidth:1, borderColor:'#e5e7eb', backgroundColor:'#ffffff'}}>
				<View style={{flexDirection:'row', justifyContent:'space-between', alignItems:'center'}}>
					<Text style={{fontSize:18,fontWeight:'800'}}>Smart Tourist Safety</Text>
					<View style={{flexDirection:'row', gap:12}}>
						{(['home','features','about','contact'] as const).map(k => (
							<Pressable key={k} onPress={()=>setTab(k)}>
								<Text style={{fontWeight: tab===k ? '800':'600', color: tab===k ? '#111827' : '#6b7280'}}>{k.toUpperCase()}</Text>
							</Pressable>
						))}
					</View>
				</View>
			</View>
			<ScrollView style={{flex:1}} contentContainerStyle={{padding:16, gap:16}}>
				{/* Hero section */}
				<View style={{padding:20, backgroundColor:'#eef2ff', borderRadius:16, gap:8}}>
					<Text style={{fontSize:22,fontWeight:'800'}}>Travel safer with AI + Blockchain</Text>
					<Text style={{color:'#334155'}}>Digital Tourist ID, geo-fencing alerts, panic assistance, and an authority dashboard — all in one secure app.</Text>
					<View style={{flexDirection:'row', gap:12}}>
						<Pressable style={({pressed})=>({backgroundColor:'#2563eb', paddingVertical:10,paddingHorizontal:14,borderRadius:10, opacity: pressed?0.9:1})}><Text style={{color:'#fff',fontWeight:'700'}}>Get Started</Text></Pressable>
						<Pressable style={({pressed})=>({backgroundColor:'#e5e7eb', paddingVertical:10,paddingHorizontal:14,borderRadius:10, opacity: pressed?0.9:1})}><Text style={{color:'#111827',fontWeight:'700'}}>Learn More</Text></Pressable>
					</View>
				</View>

				{/* Feature highlights */}
				<View style={{gap:12}}>
					<Text style={{fontSize:18,fontWeight:'800'}}>Core Features</Text>
					<View style={{gap:12}}>
						<FeatureCard title='Digital Tourist ID' description='Onboard securely with KYC. Get a time-limited blockchain-registered ID and QR.'>
							<Icon>🪪</Icon>
						</FeatureCard>
						<FeatureCard title='Tourist Safety Score' description='AI analyzes travel patterns and zones to compute a safety score.' accent='#16a34a'>
							<Icon>🧠</Icon>
						</FeatureCard>
						<FeatureCard title='Geo-fencing Alerts' description='Get notified on entering/exiting restricted or high-risk areas.' accent='#f59e0b'>
							<Icon>📍</Icon>
						</FeatureCard>
						<FeatureCard title='Panic & Sharing' description='One-tap panic to share live location with police and contacts.' accent='#ef4444'>
							<Icon>🚨</Icon>
						</FeatureCard>
						<FeatureCard title='Multilingual & Accessible' description='Switch languages and use voice/text to reach help.' accent='#0ea5e9'>
							<Icon>🌐</Icon>
						</FeatureCard>
						<FeatureCard title='Authority Dashboard' description='Heatmaps, risk overlays, verification, and E-FIR automation.' accent='#7c3aed'>
							<Icon>🛡️</Icon>
						</FeatureCard>
					</View>
				</View>

				{/* Interactive widgets mock */}
				<View style={{gap:12}}>
					<Text style={{fontSize:18,fontWeight:'800'}}>Live Preview</Text>
					<View style={{flexDirection:'row', gap:16, alignItems:'center'}}>
						<SafetyScore initial={0.82} />
						<View style={{flex:1, padding:12, borderWidth:1, borderColor:'#e5e7eb', borderRadius:12, gap:8}}>
							<Text style={{fontWeight:'700'}}>Geo-fencing Mock</Text>
							<Text style={{color:'#334155'}}>Map with high-risk zones highlighted. Alerts trigger on entry/exit.</Text>
							<View style={{height:120, borderRadius:8, backgroundColor:'#fee2e2', alignItems:'center', justifyContent:'center'}}>
								<Text style={{color:'#b91c1c'}}>High-risk Zone</Text>
							</View>
						</View>
					</View>
					<View style={{padding:12, borderWidth:1, borderColor:'#e5e7eb', borderRadius:12, gap:8}}>
						<Text style={{fontWeight:'700'}}>Panic Button</Text>
						<Pressable style={({pressed})=>({backgroundColor: pressed ? '#be123c' : '#e11d48', paddingVertical:12, borderRadius:999, alignItems:'center'})}>
							<Text style={{color:'#fff', fontWeight:'800'}}>Press & Hold</Text>
						</Pressable>
					</View>
				</View>

				{/* Language selector & Footer */}
				<View style={{gap:12}}>
					<Text style={{fontSize:18,fontWeight:'800'}}>Language & Links</Text>
					<View style={{flexDirection:'row', gap:12}}>
						<Pressable style={({pressed})=>({paddingVertical:8,paddingHorizontal:12,borderRadius:8, backgroundColor: pressed ? '#e5e7eb' : '#f3f4f6'})}><Text>English</Text></Pressable>
						<Pressable style={({pressed})=>({paddingVertical:8,paddingHorizontal:12,borderRadius:8, backgroundColor: pressed ? '#e5e7eb' : '#f3f4f6'})}><Text>हिन्दी</Text></Pressable>
					</View>
					<View style={{padding:16, borderRadius:12, backgroundColor:'#111827'}}>
						<Text style={{color:'#fff', fontWeight:'800', marginBottom:8}}>Get the App</Text>
						<Text style={{color:'#d1d5db'}}>Soon on App Store and Google Play</Text>
						<View style={{flexDirection:'row', gap:12, marginTop:8}}>
							<Text style={{color:'#9ca3af'}}>Twitter</Text>
							<Text style={{color:'#9ca3af'}}>LinkedIn</Text>
							<Text style={{color:'#9ca3af'}}>GitHub</Text>
						</View>
					</View>
				</View>
			</ScrollView>
		</SafeAreaView>
	)
}
