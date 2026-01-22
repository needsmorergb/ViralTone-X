# ViralTone X

Production-ready automated article generation system.

## Setup

1. **Infrastructure**:
   ```bash
   cd infra
   docker-compose up -d
   ```

2. **Backend**:
   ```bash
   cd backend
   npm install
   cp .env.example .env # Update with your keys
   npx prisma migrate dev
   npm run dev
   ```

3. **Frontend**:
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Architecture
- **Collector**: Periodic ingest of X data via official v2 API.
- **Ranker**: Linear-log scoring with exponential decay.
- **ViralTone Model**: Tone and structure extraction logic.
- **Worker**: Orchestration via BullMQ running every 4 hours.

## Compliance
- No scraping.
- No copyrighted text storage.
- Respectful harvesting of OG metadata only.
