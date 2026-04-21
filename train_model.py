import pandas as pd
import numpy as np
from sklearn.ensemble import RandomForestClassifier
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder, StandardScaler
from sklearn.metrics import classification_report
import xgboost as xgb
import joblib
import warnings
warnings.filterwarnings('ignore')

# ── 1. Load & clean ──────────────────────────────────────────────────────────
df = pd.read_csv("Friday-WorkingHours-Afternoon-DDos.pcap_ISCX.csv")
df.columns = df.columns.str.strip()          # remove trailing spaces in headers

# Keep only the features that matter
FEATURES = [
    'Flow Duration', 'Total Fwd Packets', 'Total Backward Packets',
    'Total Length of Fwd Packets', 'Fwd Packet Length Mean',
    'Flow Bytes/s', 'Flow Packets/s', 'Flow IAT Mean',
    'SYN Flag Count', 'RST Flag Count', 'ACK Flag Count',
    'Average Packet Size', 'Avg Fwd Segment Size'
]
TARGET = 'Label'

df = df[FEATURES + [TARGET]]
df.replace([np.inf, -np.inf], np.nan, inplace=True)
df.dropna(inplace=True)

# ── 2. Encode labels (BENIGN → 0, DDoS → 1) ─────────────────────────────────
le = LabelEncoder()
df[TARGET] = le.fit_transform(df[TARGET])
print("Classes:", le.classes_)   # confirm mapping

# ── 3. Split ──────────────────────────────────────────────────────────────────
X = df[FEATURES]
y = df[TARGET]
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.2, random_state=42, stratify=y
)

# ── 4. Scale ──────────────────────────────────────────────────────────────────
scaler = StandardScaler()
X_train_sc = scaler.fit_transform(X_train)
X_test_sc  = scaler.transform(X_test)

# ── 5. Train Random Forest (start simple) ────────────────────────────────────
rf = RandomForestClassifier(n_estimators=100, random_state=42, n_jobs=-1)
rf.fit(X_train_sc, y_train)
print("\n── Random Forest ──")
print(classification_report(y_test, rf.predict(X_test_sc), target_names=le.classes_))

# ── 6. Train XGBoost (upgrade for resume) ────────────────────────────────────
xgb_model = xgb.XGBClassifier(
    n_estimators=200, max_depth=6, learning_rate=0.1,
    use_label_encoder=False, eval_metric='logloss', random_state=42
)
xgb_model.fit(X_train_sc, y_train)
print("\n── XGBoost ──")
print(classification_report(y_test, xgb_model.predict(X_test_sc), target_names=le.classes_))

# ── 7. Save everything ────────────────────────────────────────────────────────
joblib.dump(xgb_model, "model.pkl")
joblib.dump(scaler,    "scaler.pkl")
joblib.dump(le,        "label_encoder.pkl")
joblib.dump(FEATURES,  "features.pkl")
print("\nSaved: model.pkl, scaler.pkl, label_encoder.pkl, features.pkl")