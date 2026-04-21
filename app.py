from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
import joblib
import numpy as np
import pandas as pd
from datetime import datetime

app = FastAPI(title="DoS Detection API")

# Load all artefacts at startup (not per-request)
model   = joblib.load("model.pkl")
scaler  = joblib.load("scaler.pkl")
le      = joblib.load("label_encoder.pkl")
FEATURES = joblib.load("features.pkl")

# ── Request schema (matches the 13 features we trained on) ───────────────────
class TrafficSample(BaseModel):
    flow_duration: float
    total_fwd_packets: float
    total_backward_packets: float
    total_length_fwd_packets: float
    fwd_packet_length_mean: float
    flow_bytes_per_sec: float
    flow_packets_per_sec: float
    flow_iat_mean: float
    syn_flag_count: float
    rst_flag_count: float
    ack_flag_count: float
    average_packet_size: float
    avg_fwd_segment_size: float

class PredictionResult(BaseModel):
    label: str           # "BENIGN" or "DDoS"
    confidence: float    # probability of predicted class
    is_attack: bool
    timestamp: str

@app.get("/health")
def health():
    return {"status": "ok", "model": "XGBoost"}

@app.post("/predict", response_model=PredictionResult)
def predict(sample: TrafficSample):
    try:
        # Build DataFrame in the exact feature order the scaler expects
        row = pd.DataFrame([[
            sample.flow_duration, sample.total_fwd_packets,
            sample.total_backward_packets, sample.total_length_fwd_packets,
            sample.fwd_packet_length_mean, sample.flow_bytes_per_sec,
            sample.flow_packets_per_sec, sample.flow_iat_mean,
            sample.syn_flag_count, sample.rst_flag_count,
            sample.ack_flag_count, sample.average_packet_size,
            sample.avg_fwd_segment_size
        ]], columns=FEATURES)

        scaled = scaler.transform(row)
        pred   = model.predict(scaled)[0]
        proba  = model.predict_proba(scaled)[0][pred]
        label  = le.inverse_transform([pred])[0]

        return PredictionResult(
            label=label,
            confidence=round(float(proba), 4),
            is_attack=(label != "BENIGN"),
            timestamp=datetime.utcnow().isoformat()
        )
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

# Run with: uvicorn app:app --host 0.0.0.0 --port 8000 --reload