

Start the project with npm run start:dev


create .env file then paste

# Database
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=neondb_owner
DB_PASSWORD=npg_gVZSjEx2cO8y
DB_DATABASE=neondb

DB_SSL === 'true'

# JWT
JWT_SECRET=taskflow-super-secret-jwt-key-change-in-production
JWT_EXPIRATION=1d

# Redis
REDIS_HOST=redis-10964.c16.us-east-1-2.ec2.redns.redis-cloud.com
REDIS_PORT=6379

# App
PORT=3000
NODE_ENV=development 


 �� API Endpoints

Authentication
- `POST /auth/register` - User registration
- `POST /auth/login` - User authentication

Users
- `GET /users` - Get all users (admin only)
- `GET /users/:id` - Get user by ID (admin only)
- `PATCH /users/:id` - Update user (admin only)
- `DELETE /users/:id` - Delete user (admin only)

Tasks
- `GET /tasks` - Get all tasks
- `POST /tasks` - Create new task
- `GET /tasks/:id` - Get task by ID
- `PATCH /tasks/:id` - Update task
- `DELETE /tasks/:id` - Delete task
- `GET /tasks/stats` - Get task statistics








Core Features Implemented By Me

1. Authentication & Authorization System
User Registration: Secure user signup with password hashing
User Login: JWTbased authentication with token generation
RoleBased Access Control: Admin and regular user roles
Protected Routes: Secure endpoints requiring valid JWT tokens

2. Task Management System
CRUD Operations: Full Create, Read, Update, Delete for tasks
Task Status Management: PENDING, IN_PROGRESS, COMPLETED states
Priority Levels: HIGH, MEDIUM, LOW priority system
User Assignment: Tasks linked to specific users
Due Date Handling: Optional due dates with validation

3. User Management
User Profiles: Email, name, role, and password management
Role System: Admin and regular user permissions
Secure Operations: Protected user management endpoints

4. Database & Data Layer
PostgreSQL Integration: Robust database with proper relationships
TypeORM Implementation: Entitybased data modeling
Migration System: Database schema versioning
Data Seeding: Initial data population for testing

5. Background Processing
Redis Integration: Queue management with BullMQ
Scheduled Tasks: Automated overdue task checking
Job Processing: Background task status updates
Queue Management: Reliable job processing system

 API Features
 RESTful Design: Standard HTTP methods and status codes
 Input Validation: Request data validation and sanitization
 Error Handling: Comprehensive error responses
 Rate Limiting: API usage throttling and protection
 Swagger Documentation: Interactive API documentation

