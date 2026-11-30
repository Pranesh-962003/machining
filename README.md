# machining
git clone Pranesh-962003/machining
cd Logistics

Create two terminal to run the application 
Client and Server

<!-- .env -->
Create a dotenv in Server root folder
add a key MONGODB_URI = <your mongodb uri>


<!-- Running the application -->
To run Client 
cd ./Client
npm install
npm run dev

To run Server
cd ./Server
npm install
npm run dev

<!-- for authentication -->
for role based Features we can add the email passowrd with roles. Based upon the roles the set of restrication can be provided using midleware 
export const isAdmin = (req, res, next) => {
  if (req.user?.role !== 'Admin') {
    return res.status(403).json({ error: 'Access denied: Admins only' });
  }

  next(); // User is Admin -> allow them into createOrder
};
by this way we can give permission
