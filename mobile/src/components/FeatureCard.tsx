import React from 'react'
import { View, Text, Pressable } from 'react-native'

export default function FeatureCard({
	title,
	description,
	accent = '#2563eb',
	children
}: {
	title: string
	description: string
	accent?: string
	children?: React.ReactNode
}){
	return (
		<Pressable style={({pressed})=>({
			padding:16,
			borderRadius:12,
			backgroundColor: pressed ? '#eef2ff' : '#f8fafc',
			borderWidth:1,
			borderColor:'#e5e7eb',
			gap:8
		})}
		>
			<View style={{height:40,width:40,borderRadius:8,backgroundColor:accent,alignItems:'center',justifyContent:'center'}}>
				{children}
			</View>
			<Text style={{fontSize:16,fontWeight:'700'}}>{title}</Text>
			<Text style={{color:'#334155'}}>{description}</Text>
		</Pressable>
	)
}
