This is a simple mock ecommerce web application I built for learning purpose. The goal was to understand how full MERN stack projects work together: Frontend (React) + Backend (Express) + Database (MongoDB).
The website allows users to browse products, add them to cart, update quantity, remove and finally do a mock checkout.

🚀 Features I Completed

Display product list in a clean responsive grid UI
Each product has:
Image
Title
Description
Price
Add to Cart button

Working shopping cart:
Add item
Increase / Decrease quantity
Remove item
Shows total amount

Checkout page (Mock, no real payment)
Order receipt modal design (with nice UI popup)
Product images scale properly and doesn’t overflow on hover

| Area     | Tech                                                |
| -------- | --------------------------------------------------- |
| Frontend | React, CSS                                          |
| Backend  | Node.js + Express.js                                |
| Database | MongoDB + Mongoose                                  |
| Extra    | FakeStore API (optional product source for testing) |


Project Structure
root/
 ├─ client/        # React frontend
 ├─ server/        # Express backend
 ├─ models/        # Mongoose schemas (Product, CartItem)
 ├─ routes/        # API routes
 └─ README.md

How I Setup the Project
1.Install packages
Backend:
cd backend
npm install all packages  


2.Frontend:
cd frontend
npm install all packages  

3. Setup MongoDB
Create a .env file inside server/:
MONGO_URI=mongodb://localhost:27017/mockecom


4. Run Project
   npm run dev

   
Challenges I Faced During Development

Image scaling UI issue:
When hovering over product image, it was leaking outside the card. I fixed it by adding overflow-hidden and using object-fit: cover properly.

Cart not adding items first time:
I had typo in backend (MOCKUSER vs MOCK_USER) which caused 500 error. After debugging with console logs, fixed that.

Populate product details inside cart:
Initially cart only returned product id, so no image or description. Had to use:.populate('product')
in Mongoose to fix it and send full product details.

Designing UI to look premium:
Took time to tune spacing, box shadows, hover animations so everything look smooth not cheap 😅



