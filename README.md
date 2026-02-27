# Student Management REST API

A Spring Boot REST API for managing student records with full CRUD operations, validation, pagination, exception handling, and Swagger documentation.

---

## Tech Stack

- Java 17
- Spring Boot 3.5
- Spring Data JPA
- MySQL
- Lombok
- SpringDoc OpenAPI (Swagger)
- Maven

---

## Project Structure

```
src/main/java/com/example/demo/
│
├── controller/
│     ├── HelloController.java
│     └── StudentController.java
│
├── service/
│     ├── StudentService.java
│     └── StudentServiceImpl.java
│
├── repository/
│     └── StudentRepository.java
│
├── model/
│     └── Student.java
│
├── exception/
│     ├── ResourceNotFoundException.java
│     └── GlobalExceptionHandler.java
│
└── StudentApiApplication.java
```

---

## Getting Started

### Prerequisites

- Java 17+
- MySQL 8+
- Maven

### Setup

1. Clone the repository
```bash
git clone https://github.com/YOUR_USERNAME/student-management-api.git
cd student-management-api
```

2. Copy the example properties file and fill in your credentials
```bash
cp src/main/resources/application-example.properties src/main/resources/application.properties
```

3. Edit `application.properties` with your MySQL credentials
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_db?createDatabaseIfNotExist=true&useSSL=false&serverTimezone=UTC
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

4. Run the application
```bash
./mvnw spring-boot:run
```

The app starts on **http://localhost:8080**

---

## API Endpoints

### Base URL: `http://localhost:8080/api/students`

| Method | Endpoint | Description | Status Code |
|--------|----------|-------------|-------------|
| `POST` | `/api/students` | Create a new student | `201 Created` |
| `GET` | `/api/students` | Get all students (paginated) | `200 OK` |
| `GET` | `/api/students/{id}` | Get student by ID | `200 OK` |
| `PUT` | `/api/students/{id}` | Update student by ID | `200 OK` |
| `DELETE` | `/api/students/{id}` | Delete student by ID | `204 No Content` |

---

### POST /api/students — Create Student

**Request Body:**
```json
{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@email.com"
}
```

**Response (201):**
```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@email.com"
}
```

---

### GET /api/students — Get All Students (Paginated)

**Query Params:**

| Param | Default | Description |
|-------|---------|-------------|
| `page` | `0` | Page number (0-based) |
| `size` | `10` | Number of results per page |

**Example:** `GET /api/students?page=0&size=5`

**Response (200):**
```json
{
  "content": [
    { "id": 1, "firstName": "John", "lastName": "Doe", "email": "john@email.com" }
  ],
  "totalElements": 1,
  "totalPages": 1,
  "pageNumber": 0,
  "pageSize": 5
}
```

---

### GET /api/students/{id} — Get Student by ID

**Example:** `GET /api/students/1`

**Response (200):**
```json
{
  "id": 1,
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@email.com"
}
```

**Response (404):**
```json
{
  "timestamp": "2026-02-27T10:00:00",
  "status": 404,
  "error": "Not Found",
  "message": "Student not found with id: 1"
}
```

---

### PUT /api/students/{id} — Update Student

**Request Body:**
```json
{
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane.doe@email.com"
}
```

**Response (200):**
```json
{
  "id": 1,
  "firstName": "Jane",
  "lastName": "Doe",
  "email": "jane.doe@email.com"
}
```

---

### DELETE /api/students/{id} — Delete Student

**Example:** `DELETE /api/students/1`

**Response:** `204 No Content`

---

## Validation

All fields are validated on `POST` and `PUT`:

| Field | Rule | Error |
|-------|------|-------|
| `firstName` | Cannot be blank | `First name is required` |
| `lastName` | Cannot be blank | `Last name is required` |
| `email` | Must be valid format | `Email must be valid` |

**Invalid request returns 400:**
```json
{
  "status": 400,
  "error": "Bad Request",
  "messages": {
    "email": "Email must be valid",
    "firstName": "First name is required"
  }
}
```

---

## Swagger UI

After starting the app, visit:

```
http://localhost:8080/swagger-ui/index.html
```

Full interactive API documentation — test all endpoints directly from the browser.

---

## Error Responses

| Status | Meaning |
|--------|---------|
| `200 OK` | Request successful |
| `201 Created` | Student created |
| `204 No Content` | Student deleted |
| `400 Bad Request` | Validation failed |
| `404 Not Found` | Student not found |
| `500 Internal Server Error` | Unexpected error |
