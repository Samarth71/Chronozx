FROM python:3.12-slim
WORKDIR /app
RUN apt-get update && apt-get install -y --no-install-recommends tesseract-ocr
COPY . .
RUN pip install --no-cache-dir -r backend/requirements.txt
CMD uvicorn main:app --app-dir backend --host 0.0.0.0 --port ${PORT:-8000}
