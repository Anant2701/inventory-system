from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session

from app.database import SessionLocal
from app.models import Order, Product, Customer

router = APIRouter(
    prefix="/orders",
    tags=["Orders"]
)


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.get("/")
def get_orders(
    db: Session = Depends(get_db)
):

    orders = db.query(Order).all()

    result = []

    for order in orders:
        result.append({
            "id": order.id,
            "customer_name": order.customer.name,
            "product_name": order.product.name,
            "quantity": order.quantity,
            "total_amount": float(order.total_amount),
            "status": order.status
        })

    return result

@router.post("/")
def create_order(
    order: dict,
    db: Session = Depends(get_db)
):

    customer = db.query(Customer).filter(
        Customer.id == order["customer_id"]
    ).first()

    if not customer:
        raise HTTPException(
            status_code=404,
            detail="Customer not found"
        )

    product = db.query(Product).filter(
        Product.id == order["product_id"]
    ).first()

    if not product:
        raise HTTPException(
            status_code=404,
            detail="Product not found"
        )

    if product.stock_quantity < order["quantity"]:
        raise HTTPException(
            status_code=400,
            detail="Insufficient stock"
        )

    total_amount = (
        float(product.price)
        * order["quantity"]
    )

    new_order = Order(
        customer_id=order["customer_id"],
        product_id=order["product_id"],
        quantity=order["quantity"],
        total_amount=total_amount,
        status="Completed"
    )

    db.add(new_order)

    # Reduce stock
    product.stock_quantity -= order["quantity"]

    db.commit()
    db.refresh(new_order)

    return new_order

@router.delete("/{order_id}")
def delete_order(
    order_id: int,
    db: Session = Depends(get_db)
):

    order = db.query(Order).filter(
        Order.id == order_id
    ).first()

    if not order:
        raise HTTPException(
            status_code=404,
            detail="Order not found"
        )

    db.delete(order)

    db.commit()

    return {
        "message": "Order deleted"
    }