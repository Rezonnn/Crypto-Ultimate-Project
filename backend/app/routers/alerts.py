
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select

from ..database import get_db
from ..models import Alert
from ..schemas import AlertCreate, AlertRead
from ..deps import get_current_user

router = APIRouter(prefix="/alerts", tags=["alerts"])

@router.post("/", response_model=AlertRead)
async def create_alert(
    alert_in: AlertCreate,
    db: Annotated[AsyncSession, Depends(get_db)] = Depends(get_db),
    user = Depends(get_current_user),
):
    alert = Alert(
        asset=alert_in.asset,
        currency=alert_in.currency,
        threshold_price=alert_in.threshold_price,
        direction=alert_in.direction,
        owner_id=user.id,
    )
    db.add(alert)
    await db.commit()
    await db.refresh(alert)
    return alert

@router.get("/", response_model=list[AlertRead])
async def list_alerts(
    db: Annotated[AsyncSession, Depends(get_db)] = Depends(get_db),
    user = Depends(get_current_user),
):
    result = await db.execute(select(Alert).where(Alert.owner_id == user.id))
    alerts = result.scalars().all()
    return alerts

@router.delete("/{alert_id}")
async def delete_alert(
    alert_id: int,
    db: Annotated[AsyncSession, Depends(get_db)] = Depends(get_db),
    user = Depends(get_current_user),
):
    result = await db.execute(select(Alert).where(Alert.id == alert_id, Alert.owner_id == user.id))
    alert = result.scalar_one_or_none()
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    await db.delete(alert)
    await db.commit()
    return {"status": "deleted"}
