from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

from app.database import SessionLocal
from app.models import Order, Product, Customer

router = APIRouter(prefix="/dashboard", tags=["Dashboard"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/")
def dashboard(db: Session = Depends(get_db)):

    # KPIs
    revenue = db.query(func.sum(Order.total_amount)).scalar() or 0
    orders = db.query(Order).count()
    customers = db.query(Customer).count()
    products = db.query(Product).count()

    # Order status pie
    status_data = db.query(
        Order.status,
        func.count(Order.id)
    ).group_by(Order.status).all()

    order_status = [
        {"name": s, "value": c}
        for s, c in status_data
    ]

    # Customer revenue chart
    customer_data = db.query(
        Customer.name,
        func.sum(Order.total_amount)
    ).join(Order, Order.customer_id == Customer.id)\
     .group_by(Customer.name).all()

    customer_revenue = [
        {"customer": name, "revenue": float(total or 0)}
        for name, total in customer_data
    ]

    # Product sales chart
    product_data = db.query(
        Product.name,
        func.sum(Order.quantity)
    ).join(Order, Order.product_id == Product.id)\
     .group_by(Product.name).all()

    product_sales = [
        {"product": name, "sold": int(qty or 0)}
        for name, qty in product_data
    ]

    # Monthly revenue
    monthly_data = db.query(
    func.to_char(Order.created_at, "YYYY-MM"),
    func.sum(Order.total_amount)
).group_by(
    func.to_char(Order.created_at, "YYYY-MM")
).order_by(
    func.to_char(Order.created_at, "YYYY-MM")
).all()

    monthly_sales = [
        {"month": m, "revenue": float(r or 0)}
        for m, r in monthly_data
    ]

    # City distribution
    city_data = db.query(
        Customer.city,
        func.count(Customer.id)
    ).group_by(Customer.city).all()

    city_distribution = [
        {"city": c, "count": n}
        for c, n in city_data
    ]

    # Recent orders
    recent_orders = db.query(Order).order_by(Order.id.desc()).limit(5).all()

    return {
        "kpis": {
            "revenue": float(revenue),
            "orders": orders,
            "customers": customers,
            "products": products
        },
        "order_status": order_status,
        "customer_revenue": customer_revenue,
        "product_sales": product_sales,
        "monthly_sales": monthly_sales,
        "city_distribution": city_distribution,
        "recent_orders": [
            {
                "id": o.id,
                "amount": o.total_amount,
                "status": o.status
            }
            for o in recent_orders
        ]
    }