FROM node:20-bookworm

WORKDIR /app

# Python layer
RUN apt-get update && apt-get install -y python3 python3-pip python3-venv && rm -rf /var/lib/apt/lists/* && \
    python3 -m venv /opt/venv
ENV PATH="/opt/venv/bin:$PATH"

COPY requirements.txt ./
RUN pip install --no-cache-dir -r requirements.txt

# Node layer (Baileys)
COPY package*.json ./
RUN npm ci --omit=dev || npm install --omit=dev

COPY . .
CMD ["uvicorn", "bots.freezer.main:app", "--host", "0.0.0.0", "--port", "8001"]