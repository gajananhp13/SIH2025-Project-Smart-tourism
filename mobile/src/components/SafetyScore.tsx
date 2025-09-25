import React, { useMemo, useState } from 'react'
import { View, Text, Pressable } from 'react-native'

// SafetyScore widget shows a radial-like mock and a numeric score
export default function SafetyScore({ initial = 0.82 }: { initial?: number }){
	const [score, setScore] = useState(initial)
	const level = useMemo(()=>{
		if (score >= 0.85) return { label: 'Excellent', color: '#16a34a' }
		if (score >= 0.7) return { label: 'Good', color: '#22c55e' }
		if (score >= 0.5) return { label: 'Moderate', color: '#eab308' }
		return { label: 'Caution', color: '#f97316' }
	}, [score])
	return (
		<View style={{alignItems:'center', gap:8}}>
			<View style={{height:120, width:120, borderRadius:60, borderWidth:10, borderColor:level.color, alignItems:'center', justifyContent:'center'}}>
				<Text style={{fontSize:28, fontWeight:'800'}}>{Math.round(score*100)}</Text>
				<Text style={{fontSize:12, color:'#6b7280'}}>Safety</Text>
			</View>
			<Text style={{fontWeight:'600', color: level.color}}>{level.label}</Text>
			<Pressable onPress={()=> setScore(s=> Math.max(0, Math.min(1, Number((s + (Math.random()*0.2-0.1)).toFixed(2))))) } style={({pressed})=>({paddingVertical:8,paddingHorizontal:12,borderRadius:8, backgroundColor: pressed ? '#e5e7eb' : '#f3f4f6'})}>
				<Text>Randomize</Text>
			</Pressable>
		</View>
	)
}
