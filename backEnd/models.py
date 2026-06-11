from sqlalchemy import Column, Integer, String, DateTime,Float,ForeignKey
from sqlalchemy.sql import func
from database import Base


# created a table for the users data
class User(Base):
    __tablename__  = "users"
# fields for user table
  #id,name,email,password_hash,role,created_at

    id = Column(Integer, primary_key = True, index=True)
    name = Column(String,nullable=False)
    email = Column(String,unique= True, nullable=False)
    password_hash = Column(String,nullable=False)
    role = Column(String,nullable=False)
    created_at = Column(DateTime, server_default=func.now())


    # table for products

class Product(Base):
    __tablename__ = 'products'

    #field:id ,name ,description,price, image_url,category,stock_quantity,discount,created_at

    id =  Column(Integer,primary_key=True,unique=True,nullable= False)
    name = Column(String,nullable= False)
    description = Column(String, nullable=False)
    price = Column(Float,nullable=False)
    image_url = Column(String,nullable=False)
    category = Column(String,nullable= False)
    stock_quantity= Column(Integer, nullable=False)
    discount= Column(Float, nullable=False)
    created_at = Column(DateTime, server_default=func.now())


    #table schema for cart
class ShoppingCart(Base):
    __tablename__ = 'cart'

    #field : id ,user_id,product_id,quantity

    id =  Column(Integer,primary_key=True,unique=True,nullable= False)
    user_id = Column(Integer,ForeignKey("users.id"),nullable=False)
    product_id = Column(Integer,ForeignKey("products.id"),nullable=False)
    quantity = Column(Integer, nullable = False)


    #table schema for orders

class Order(Base):
    __tablename__='orders'

    # fields: id,user_id,total_amount,status,created_at
    id =  Column(Integer,primary_key=True,unique=True,nullable= False)
    user_id = Column(Integer,ForeignKey("users.id"),nullable=False)
    total_amount = Column(Float,nullable= False, default=0.00)
    status = Column(String,nullable=False)
    created_at = Column(DateTime, server_default=func.now())

    #table for order items


class OrderItem(Base):
    __tablename__ = 'order_item'

    #field : id ,order_id,product_id,quantity,price_at_purchase
    id =  Column(Integer,primary_key=True,unique=True,nullable= False)
    order_id = Column(Integer,ForeignKey("orders.id"),nullable=False)
    product_id = Column(Integer,ForeignKey("products.id"),nullable=False)
    quantity = Column(Integer,nullable = False)
    price_at_purchase = Column(Float,nullable= False)



