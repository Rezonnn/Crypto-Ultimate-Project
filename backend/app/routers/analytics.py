
from typing import Annotated
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, desc

from ..database import get_db
from ..models import PriceSnapshot
from ..schemas import MovingAverageResponse
from ..deps import get_current_user

router = APIRouter(prefix="/analytics", tags=["analytics"])

@router.get("/moving-average", response_model=MovingAverageResponse)
async def moving_average(
    asset: str = "BTC",
    currency: str = "USD",
    window: int = 10,
    db: Annotated[AsyncSession, Depends(get_db)] = Depends(get_db),
    user: Annotated[object, Depends(get_current_user)] = Depends(get_current_user),
):
    result = await db.execute(
        select(PriceSnapshot)
        .where(PriceSnapshot.asset == asset, PriceSnapshot.currency == currency)
        .order_by(desc(PriceSnapshot.fetched_at))
        .limit(window)
    )
    snaps = result.scalars().all()
    if not snaps:
        return MovingAverageResponse(asset=asset, currency=currency, window=window, moving_average=None)
    avg_price = sum(s.price for s in snaps) / len(snaps)
    return MovingAverageResponse(asset=asset, currency=currency, window=window, moving_average=avg_price)
