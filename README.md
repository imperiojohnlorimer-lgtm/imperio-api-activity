 Markdown
John Lorimer Imperio
1. Authentication vs Authorization: 
o What is the difference between Authentication and Authorization in our 
code? 
o Answer: Authentication is the process of verifying the identity of a user. In our code, this happens during the login process, where the system checks the user's email and password. If the credentials are correct, the system generates a JWT token that confirms the user is authenticated.
Authorization determines what actions the authenticated user is allowed to perform. After the user is authenticated, the system checks the user's role (admin, manager, or user) using middleware to decide if they can access certain routes or perform specific actions.
2. Security (bcrypt): 
o Why did we use bcryptjs instead of saving passwords as plain text in 
MongoDB? 
o Answer: We use bcryptjs to hash passwords before storing them in the database. This improves security because hashed passwords cannot easily be converted back to the original password. If passwords were stored as plain text, anyone who gains access to the database could see all user passwords. By using bcryptjs, we ensure that user passwords are protected even if the database is compromised.
3. JWT Structure: 
o What does the protect middleware do when it receives a JWT from the 
client? 
o Answer: When the protect middleware receives a JWT from the client, it first checks the Authorization header for the token. It then verifies the token using the JWT secret key to ensure it is valid. If the token is valid, the middleware decodes the token to get the user's ID and retrieves the user information from the database. The user information is then attached to the request object (req.user) so that the system can identify the user and apply further authorization checks. If the token is missing or invalid, the middleware returns a 401 Unauthorized error.



<img width="1364" height="717" alt="image" src="https://github.com/user-attachments/assets/4e5ec3a6-938c-47a9-869f-2729138ae875" />
<img width="1364" height="718" alt="image" src="https://github.com/user-attachments/assets/12348ed2-3b8e-4433-98a5-b63b05336ac7" />
<img width="1365" height="710" alt="image" src="https://github.com/user-attachments/assets/9bea114e-45ff-422b-bb86-dea96dc7cd2c" />


