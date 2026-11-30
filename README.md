# machining
git clone Pranesh-962003/machining
cd Logistics

Create two terminal to run the application 
Client and Server

<!-- .env -->
Create a dotenv in Server root and Client root folder

# CLient
add the client as well as server endpoints respectively with port to connect
Client .env -->
 VITE_API_BASE = <Server running port address eg http://localhost:6001/>
# server
Server .env -->
CLIENT_URI = <Client running port address eg http://localhost:5173"/>
MONGODB_URI = <Mongodb uri>
PORT = 4000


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
