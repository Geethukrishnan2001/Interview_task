# Vendor Product Management System

A full-stack web application that allows vendors to register, log in, and manage their products. Built using Django REST Framework for the backend and Next.js for the frontend.


# Features

*  User Registration & Login (JWT Authentication)
*  Add Products
*  View Products
*  Delete Products
*  Vendor-specific product management
*  REST API integration
*  Clean frontend with navigation


# Tech Stack

Backend

* Python
* Django
* Django REST Framework
* JWT Authentication

Frontend

* Next.js
* React
* Fetch API


# Installation & Setup

Backend Setup

```bash
pip install virtualenv
virtualenv vendor_env
env\Scripts\activate 
pip install django djangorestframework djangorestframework-simplejwt django-cors-headers  

python manage.py makemigrations
python manage.py migrate
python manage.py runserver
```

Frontend Setup

```bash
cd frontend
npm install
npm run dev
```


# API Endpoints

| Endpoint              | Method | Description    |
| --------------------- | ------ | -------------- |
| `/api/register/`      | POST   | Register user  |
| `/api/login/`         | POST   | Get JWT token  |
| `/api/products/`      | GET    | List products  |
| `/api/products/`      | POST   | Add product    |
| `/api/products/<id>/` | DELETE | Delete product |


# Authentication

* JWT Token-based authentication
* Token stored in browser localStorage
* Sent via Authorization header:

```
Authorization: Bearer <token>
```


# Screens

* Login Page
* Dashboard
* Product List


# Author

* Geethu Krishnan


# Conclusion

This project demonstrates full-stack development skills including API creation, authentication, and frontend integration.
