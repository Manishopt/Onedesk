# OneDesk Backend API

A comprehensive complaint management system with role-based access control, JWT authentication, and email notifications.

## 🚀 Features

- **User Authentication** with JWT tokens
- **Role-based Access Control** (Student, Faculty, Admin)
- **Complaint Management** with ticket numbering
- **Email Notifications** for status updates
- **Advanced Filtering & Pagination**
- **File Attachments Support**
- **Rating & Feedback System**

## 📋 API Endpoints

### Authentication Endpoints

#### Register User
```bash
POST /api/auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "role": "student",
  "department": "Computer Science"
}
```

#### Login User
```bash
POST /api/auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "password123"
}
```

#### Get Current User
```bash
GET /api/auth/me
Authorization: Bearer <jwt_token>
```

### Complaint Endpoints

#### Create Complaint (Students Only)
```bash
POST /api/complaints
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "title": "WiFi not working in library",
  "description": "The WiFi connection is very slow in the library area",
  "department": "IT",
  "priority": "High",
  "attachments": ["https://example.com/file1.pdf"]
}
```

#### List Complaints
```bash
# Get all complaints (Admin)
GET /api/complaints?page=1&limit=10&department=IT&status=Pending&search=WiFi

# Get user's complaints (Student)
GET /api/complaints?page=1&limit=10
```

#### Get Single Complaint
```bash
GET /api/complaints/:id
Authorization: Bearer <jwt_token>
```

#### Update Complaint
```bash
# Student updating description (if status is Pending)
PUT /api/complaints/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "description": "Updated description"
}

# Student adding rating/feedback (if status is Resolved)
PUT /api/complaints/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "rating": 5,
  "feedback": "Great service!"
}

# Admin updating status/priority
PUT /api/complaints/:id
Authorization: Bearer <jwt_token>
Content-Type: application/json

{
  "status": "In-Progress",
  "priority": "High"
}
```

#### Delete Complaint (Admin Only)
```bash
DELETE /api/complaints/:id
Authorization: Bearer <jwt_token>
```

## 👥 Role-Based Access Control

### Student Permissions
- ✅ Create complaints
- ✅ View own complaints
- ✅ Update description (if status = Pending)
- ✅ Add rating/feedback (if status = Resolved)
- ❌ View other users' complaints
- ❌ Update status/priority
- ❌ Delete complaints

### Admin Permissions
- ✅ All student permissions
- ✅ View all complaints
- ✅ Update any complaint's status/priority
- ✅ Delete any complaint
- ✅ Access all filtering options

## 🧪 Testing with Seeded Users

### Sample Users for Testing

#### Admin User
```json
{
  "email": "admin@onedesk.test",
  "password": "admin123",
  "role": "admin",
  "name": "System Admin"
}
```

#### Student Users
```json
{
  "email": "student1@onedesk.test",
  "password": "student123",
  "role": "student",
  "name": "John Student",
  "department": "Computer Science"
}
```

```json
{
  "email": "student2@onedesk.test",
  "password": "student123",
  "role": "student",
  "name": "Jane Student",
  "department": "Electrical Engineering"
}
```

### Testing Scenarios

#### 1. Student Creates Complaint
```bash
# Login as student
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"student1@onedesk.test","password":"student123"}'

# Create complaint (use token from login response)
curl -X POST http://localhost:5000/api/complaints \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "title": "WiFi Issue",
    "description": "WiFi not working in classroom",
    "department": "IT",
    "priority": "Medium"
  }'
```

#### 2. Student Views Own Complaints
```bash
curl -X GET http://localhost:5000/api/complaints \
  -H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### 3. Admin Views All Complaints
```bash
# Login as admin
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@onedesk.test","password":"admin123"}'

# View all complaints
curl -X GET http://localhost:5000/api/complaints \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN"
```

#### 4. Admin Updates Complaint Status
```bash
curl -X PUT http://localhost:5000/api/complaints/COMPLAINT_ID \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_ADMIN_JWT_TOKEN" \
  -d '{"status": "Resolved"}'
```

## 📧 Email Notifications

The system includes email notifications for:
- Complaint status changes to "Resolved"
- Customizable email templates
- SMTP configuration support
- Console logging fallback

### Email Configuration
Add to `.env`:
```env
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-email@gmail.com
SMTP_SECURE=false
```

## 🗄️ Database Models

### User Model
- name, email, password (hashed), role, department
- Password hashing with bcrypt
- JWT token generation

### Complaint Model
- ticketNumber (auto-generated: CMP2025000001)
- title, description, department, status, priority
- attachments array, user reference
- rating, feedback fields
- Automatic timestamps

### Counter Model
- Atomic sequence generation for ticket numbers
- Thread-safe increment operations

## 🔧 Environment Variables

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/onedesk
JWT_SECRET=your_jwt_secret_here

# Optional SMTP Configuration
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your-email@gmail.com
SMTP_PASS=your-app-password
SMTP_FROM=your-email@gmail.com
SMTP_SECURE=false
```

## 🚀 Running the Server

```bash
cd server
npm install
npm run dev
```

Server will start on `http://localhost:5000`

## 📊 Response Format

All API responses follow this format:

### Success Response
```json
{
  "success": true,
  "data": { ... },
  "pagination": { ... } // for list endpoints
}
```

### Error Response
```json
{
  "success": false,
  "msg": "Error message",
  "errors": ["Detailed error messages"] // optional
}
```

## 🔒 Security Features

- JWT authentication on all protected routes
- Password hashing with bcrypt
- Role-based access control
- Input validation and sanitization
- Error handling middleware
- CORS configuration

## 📝 Ticket Number Format

Complaints are assigned sequential ticket numbers:
- Format: `CMP{YYYY}{6-digit-sequence}`
- Example: `CMP2025000001`, `CMP2025000002`
- Year-based reset (optional)

---

**Ready for Part 4: Frontend Integration & Advanced Features!** 🎉
