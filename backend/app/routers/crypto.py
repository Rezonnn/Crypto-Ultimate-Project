
from datetime import datetime, timezone
from typing import Annotated
import httpx
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc

from ..database import get_db
from ..models import PriceSnapshot
from ..schemas import LivePriceResponse, PriceSnapshotRead
from ..deps import get_current_user
from ..config import settings

router = APIRouter(prefix="/crypto", tags=["crypto"])

COINDESK_URL = "https://api.coindesk.com/v1/bpi/currentprice/BTC.json"

@router.get("/live", response_model=LivePriceResponse)
async def get_live_price(
    db: Annotated[AsyncSession, Depends(get_db)],
    user: Annotated[object, Depends(get_current_user)],
):
    try:
        async with httpx.AsyncClient(timeout=10.0) as client:
            resp = await client.get(COINDESK_URL)
            data = resp.json()
    except Exception as e:
        raise HTTPException(status_code=502, detail=f"Failed to fetch live data: {e}")

    price = float(data["bpi"]["USD"]["rate_float"])
    now = datetime.now(timezone.utc)

    snap = PriceSnapshot(asset="BTC", currency="USD", price=price, fetched_at=now)
    db.add(snap)
    await db.commit()

    return LivePriceResponse(
        asset="BTC",
        currency="USD",
        price=price,
        source="Coindesk",
        fetched_at=now,
    )

@router.get("/history", response_model=list[PriceSnapshotRead])
async def get_history(
    limit: int = 100,
    db: Annotated[AsyncSession, Depends(get_db)] = Depends(get_db),
    user: Annotated[object, Depends(get_current_user)] = Depends(get_current_user),
):
    result = await db.execute(
        select(PriceSnapshot).order_by(desc(PriceSnapshot.fetched_at)).limit(limit)
    )
    snaps = result.scalars().all()
    return snaps
