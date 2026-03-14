
# RESTful API Activity - Hero Del Mundo

## Best Practices Implementation

### **1. Environment Variables:**

- **Why did we put `BASE_URI` in `.env` instead of hardcoding it?**  
- **Answer:**  
To make the configuration easy to change without editing the source code and to follow best practices by separating config from logic.

---

### **2. Resource Modeling:**

- **Why did we use plural nouns (e.g., `/rooms`) for our routes?**  
- **Answer:**  
Plural nouns represent a collection of resources and follow standard REST API conventions.

---

### **3. Status Codes:**

- **When do we use `201 Created` vs `200 OK`?**  
- **Answer:**  
`200 OK` for successful retrieval or update.  
`201 Created` when a new resource is successfully added.

- **Why is it important to return `404` instead of just an empty array or a generic error?**  
- **Answer:**  
It clearly tells the client that the requested resource does not exist.

---

### **4. Testing:**

- ![GET Request Screenshot](get.png)

 - **Why did I choose to Embed the Maintenance Log?**
    -Maintenance logs belong only to a specific room.
    -They are not used separately from the room.
    -Embedding keeps all room-related data together for easier tracking.
- **Why did I choose to Reference the Guest (via Booking)?**
    -A guest can have multiple bookings.
    -Guests exist independently of rooms.
    -Referencing avoids duplicating guest information and maintains proper relationships.

**1. Authentication vs Authorization**
Answer:
Authentication is when the system checks if the user is really who they say they are, usually by verifying their login credentials like email and password. Authorization happens after that and decides what the user is allowed to access in the system. In our code, authentication happens during login, while authorization protects certain routes using a token.

**2. Security (bcrypt)**
Answer:
We used bcryptjs to protect user passwords by converting them into a hashed format before storing them in MongoDB. This makes the passwords much harder to read if someone gains access to the database. It adds an extra layer of security compared to saving passwords as plain text.

**3. JWT Structure**
Answer:
The protect middleware checks the JWT token sent by the user to make sure they are authenticated. It verifies the token and reads the user information inside it. If the token is valid, the user is allowed to access the protected route; if not, the request is denied.
