# 🎓 Student Management API

A RESTful API built using Node.js, Express, and MongoDB that allows you to perform CRUD operations on student data.

---

## 🚀 Features

* ➕ Create a new student
* 📖 Get all students
* ✏️ Update student details
* ❌ Delete a student

---

## 🛠 Tech Stack

* Node.js
* Express.js
* MongoDB
* Mongoose

---

## 📂 Project Structure

```
studentAPI/
│
├── config/         # Database connection
├── model/          # Mongoose schema
├── controllers/    # Business logic
├── routes/         # API routes
├── mongo.js        # Entry point
├── .env            # Environment variables (ignored)
└── .gitignore
```

---

## ⚙️ Installation & Setup

1. Clone the repository:

```
git clone https://github.com/your-username/student-api.git
```

2. Navigate into the project:

```
cd student-api
```

3. Install dependencies:

```
npm install
```

4. Create a `.env` file and add:

```
MONGO_URI=your_mongodb_connection_string
```

5. Run the server:

```
npm run dev
```

---

## 📡 API Endpoints

| Method | Endpoint      | Description      |
| ------ | ------------- | ---------------- |
| POST   | /students     | Create a student |
| GET    | /students     | Get all students |
| PUT    | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

---

## 📦 Example Request (POST)

```
POST /students
```

```
{
  "name": "Vijay",
  "age": 22,
  "course": "Computer Science",
  "email": "vijay@gmail.com"
}
```

---

## 🧠 Future Improvements

* Input validation
* Authentication (JWT)
* Pagination & filtering
* Frontend integration

---

## 👨‍💻 Author

VIJAY

Developed as a backend practice project to understand CRUD operations and API structuring.
