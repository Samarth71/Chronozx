from google.auth.transport import requests
from google.oauth2 import id_token
from pathlib import Path
from fastapi import FastAPI, Depends, File, Header, HTTPException, Query, UploadFile
from fastapi.staticfiles import StaticFiles
from engines import ontology, pk, pubmed, scan

app = FastAPI(title="ChronosZX")

def user(authorization: str = Header("")):
    try:
        claims = id_token.verify_firebase_token(authorization.removeprefix("Bearer "), requests.Request(), audience="chronozx")
    except Exception:
        claims = None
    if not claims or claims.get("iss") != "https://securetoken.google.com/chronozx" or not claims.get("email_verified"):
        raise HTTPException(401, "Please log in again.")

@app.post("/api/labs", dependencies=[Depends(user)])
def read_upload(file: UploadFile, limit: int) -> bytes:
    data = file.file.read(limit + 1)
    if len(data) > limit:
        raise HTTPException(413, "File is too large.")
    return data

def labs(file: UploadFile = File(...)):
    data = read_upload(file, 8_000_000)
    try:
        return {"results": ontology.parse(scan.text_from(data))}
    except Exception:
        raise HTTPException(400, "This file could not be read.")

@app.post("/api/dicom", dependencies=[Depends(user)])
def dicom(file: UploadFile = File(...)):
    data = read_upload(file, 30_000_000)
    try:
        return scan.dicom_info(data)
    except Exception:
        raise HTTPException(400, "This is not a readable DICOM file.")

@app.get("/api/pk", dependencies=[Depends(user)])
def clearance(dose: float = Query(gt=0), half_life: float = Query(gt=0), hours: float = Query(ge=0)):
    return pk.remaining(dose, half_life, hours)

@app.get("/api/research", dependencies=[Depends(user)])
async def research(term: str = Query(max_length=60)):
    return {"studies": await pubmed.search(term)}

app.mount("/", StaticFiles(directory=Path(__file__).parent.parent / "frontend", html=True))
