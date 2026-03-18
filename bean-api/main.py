from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
from PIL import Image
import io, base64

import numpy as np
import cv2

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

model = YOLO("best3.pt")

LABEL_MAP = {
    "broken":               "Broken",
    "cut":                  "Cut",
    "dry-cherry":           "Dry Cherry",
    "fade":                 "Fade",
    "floater":              "Floater",
    "full-black":           "Full Black",
    "full-sour":            "Full Sour",
    "fungus-damage":        "Fungus Damage",
    "husk":                 "Husk",
    "immature":             "Immature",
    "parchment":            "Parchment",
    "partial-black":        "Partial Black",
    "partial-sour":         "Partial Sour",
    "severe-insect-damage": "Severe Insect Damage",
    "shell":                "Shell",
    "slight-insect-damage": "Slight Insect Damage",
    "withered":             "Withered",
}

GOOD_LABELS = set()

@app.post("/analyze")
async def analyze(file: UploadFile = File(...)):
    contents = await file.read()    

    # Fix color channel order
    nparr = np.frombuffer(contents, np.uint8)
    bgr = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    image_pil = Image.fromarray(rgb)

    results = model(image_pil, conf=0.25)[0]

    # Annotated image
    annotated = results.plot()  # returns BGR numpy array
    annotated_rgb = cv2.cvtColor(annotated, cv2.COLOR_BGR2RGB)  # fix colors here too
    annotated_pil = Image.fromarray(annotated_rgb)
    buffer = io.BytesIO()
    annotated_pil.save(buffer, format="JPEG", quality=90)
    annotated_b64 = base64.b64encode(buffer.getvalue()).decode("utf-8")

    # --- Detection data ---
    detections = []
    for box in results.boxes:
        raw_label = model.names[int(box.cls)]
        display_label = LABEL_MAP.get(raw_label, raw_label)
        confidence = float(box.conf)
        detections.append({
            "label": display_label,
            "raw_label": raw_label,
            "confidence": confidence,
            "is_defect": raw_label not in GOOD_LABELS,
        })

    total_beans = len(detections)
    defects = [d for d in detections if d["is_defect"]]
    defect_types = list(set(d["label"] for d in defects))
    avg_confidence = (
        sum(d["confidence"] for d in detections) / total_beans if total_beans > 0 else 0
    )

    return {
        "totalBeans": total_beans,
        "defectsFound": len(defects),
        "defectTypes": defect_types,
        "confidence": round(avg_confidence * 100, 1),
        "detections": detections,
        "annotatedImage": f"data:image/jpeg;base64,{annotated_b64}",
    }

@app.post("/preview")
async def preview(file: UploadFile = File(...), conf: float = 0.4):
    contents = await file.read()
    nparr = np.frombuffer(contents, np.uint8)
    bgr = cv2.imdecode(nparr, cv2.IMREAD_COLOR)
    rgb = cv2.cvtColor(bgr, cv2.COLOR_BGR2RGB)
    image_pil = Image.fromarray(rgb)

    results = model(image_pil, conf=conf, imgsz=640)[0]

    boxes = []
    for box in results.boxes:
        x1, y1, x2, y2 = box.xyxyn[0].tolist()  # normalized 0-1 coordinates
        raw_label = model.names[int(box.cls)]
        boxes.append({
            "x1": x1, "y1": y1,
            "x2": x2, "y2": y2,
            "label": LABEL_MAP.get(raw_label, raw_label),
            "confidence": round(float(box.conf) * 100, 1),
        })

    return { "boxes": boxes }