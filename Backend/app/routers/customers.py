from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Customer

router = APIRouter(
    prefix="/customers",
    tags=["Customers"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# Get all customers
@router.get("/")
def get_customers(
    db: Session = Depends(get_db)
):
    return db.query(Customer).all()


# Create customer
@router.post("/")
def create_customer(
    customer: dict,
    db: Session = Depends(get_db)
):

    new_customer = Customer(**customer)

    db.add(new_customer)
    db.commit()
    db.refresh(new_customer)

    return new_customer
