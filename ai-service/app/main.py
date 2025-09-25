from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional
import math

app = FastAPI(title="AI Safety Service", version="0.1.0")

class Location(BaseModel):
	lat: float
	lng: float
	ts: Optional[int] = None

class SafetyScoreRequest(BaseModel):
	user_id: str
	locations: List[Location]
	zone_risk: Optional[float] = 0.3

class SafetyScoreResponse(BaseModel):
	score: float
	reasons: List[str]

@app.get('/health')
def health():
	return {"ok": True}

@app.post('/score', response_model=SafetyScoreResponse)
def compute_score(body: SafetyScoreRequest):
	reasons: List[str] = []
	score: float = 0.9
	if len(body.locations) == 0:
		score -= 0.2
		reasons.append("no recent location data")
	if body.zone_risk and body.zone_risk > 0.6:
		score -= min(0.5, body.zone_risk)
		reasons.append("high risk zone")
	score = max(0.0, min(1.0, score))
	return {"score": score, "reasons": reasons}

class AnomalyRequest(BaseModel):
	user_id: str
	itinerary_points: List[Location]
	current: Location
	max_distance_m: float = 1000.0

class AnomalyResponse(BaseModel):
	deviated: bool
	distance_m: float

@app.post('/anomaly', response_model=AnomalyResponse)
def anomaly(body: AnomalyRequest):
	def haversine(a: Location, b: Location) -> float:
		R = 6371000
		dlat = math.radians(b.lat - a.lat)
		dlng = math.radians(b.lng - a.lng)
		lat1 = math.radians(a.lat)
		lat2 = math.radians(b.lat)
		h = math.sin(dlat/2)**2 + math.cos(lat1)*math.cos(lat2)*math.sin(dlng/2)**2
		return 2*R*math.asin(math.sqrt(h))
	if not body.itinerary_points:
		return {"deviated": False, "distance_m": 0.0}
	nearest = min((haversine(p, body.current) for p in body.itinerary_points))
	return {"deviated": nearest > body.max_distance_m, "distance_m": nearest}
