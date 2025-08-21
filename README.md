# Employee Management System

A modern, full-stack web application for managing employee data with advanced filtering, search capabilities, and a beautiful user interface.

## 🚀 Features

- **Employee CRUD Operations**: Create, read, update, and delete employee records
- **Advanced Search**: Search employees by name with real-time filtering
- **Department Filtering**: Filter employees by department using dropdown selection
- **Profile Image Upload**: Upload and manage employee profile pictures via Cloudinary
- **Responsive Design**: Modern UI with Bootstrap 5 and custom styling
- **Pagination**: Efficient data loading with paginated results
- **Real-time Notifications**: Toast notifications for user feedback

## 🛠️ Tech Stack

### Frontend
- **React 18.3.1** - Modern JavaScript library for building user interfaces
- **React Router DOM 6.24.1** - Declarative routing for React
- **Bootstrap 5.3.3** - CSS framework for responsive design
- **Bootstrap Icons 1.11.3** - Icon library
- **React Toastify 10.0.5** - Toast notifications

### Backend
- **Node.js** - JavaScript runtime environment
- **Express 4.19.2** - Web application framework
- **MongoDB** - NoSQL database
- **Mongoose 8.4.5** - MongoDB object modeling
- **Multer 1.4.5** - File upload middleware
- **Cloudinary 1.41.3** - Image upload and management service
- **CORS 2.8.5** - Cross-origin resource sharing

## 📁 Project Structure

```
EmployeeManagementApp/
├── backend/
│   ├── Controllers/
│   │   └── EmployeeController.js    # API route handlers
│   ├── Models/
│   │   ├── EmployeeModel.js         # MongoDB schema
│   │   └── db.js                    # Database connection
│   ├── Routes/
│   │   └── EmployeeRoutes.js        # API routes
│   ├── Middlewares/
│   │   └── FileUploader.js          # File upload configuration
│   ├── index.js                     # Server entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── Components/
│   │   │   ├── EmployeeManagementApp.js  # Main app component
│   │   │   ├── EmployeeTable.js          # Employee list table
│   │   │   ├── AddEmployee.js            # Add/Edit employee form
│   │   │   └── EmployeeDetails.js        # Employee detail view
│   │   ├── api.js                        # API service functions
│   │   ├── utils.js                      # Utility functions
│   │   ├── App.js                        # Root component
│   │   └── index.js                      # React entry point
│   └── package.json
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- Cloudinary account (for image uploads)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd EmployeeManagementApp
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   ```

### Environment Configuration

Create a `.env` file in the backend directory:

```env
MONGODB_URI=mongodb://localhost:27017/employeedb
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/employeedb

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

PORT=5000
```

### Running the Application

1. **Start the Backend Server**
   ```bash
   cd backend
   npm start
   ```
   Server will run on `http://localhost:5000`

2. **Start the Frontend Application**
   ```bash
   cd frontend
   npm start
   ```
   Application will open on `http://localhost:3000`

## 📚 API Endpoints

### Employee Routes

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/employees` | Get all employees with pagination, search, and department filtering |
| GET | `/api/employees/:id` | Get employee by ID |
| POST | `/api/employees` | Create new employee |
| PUT | `/api/employees/:id` | Update employee by ID |
| DELETE | `/api/employees/:id` | Delete employee by ID |

### Query Parameters

- `search` - Search employees by name
- `department` - Filter by department
- `page` - Page number for pagination (default: 1)
- `limit` - Number of records per page (default: 5)

### Example API Calls

```javascript
// Get all employees
GET /api/employees

// Search employees
GET /api/employees?search=john

// Filter by department
GET /api/employees?department=Engineering

// Combined search and filter with pagination
GET /api/employees?search=john&department=HR&page=1&limit=10
```

## 🎨 Features in Detail

### Department Filtering
- Dropdown filter with predefined departments: HR, Engineering, Marketing, Sales, Finance, Operations
- Real-time filtering without page reload
- Combined with search functionality

### Search Functionality
- Real-time search by employee name
- Case-insensitive search
- Works in combination with department filtering

### Image Upload
- Secure image upload via Cloudinary
- Automatic image optimization
- Fallback to initials for employees without photos

### Responsive Design
- Mobile-first design approach
- Bootstrap 5 grid system
- Modern card-based layout
- Intuitive user interface

## 🔧 Development

### Adding New Departments
To add new departments, update the `departments` array in:
- `frontend/src/Components/EmployeeManagementApp.js`

### Customizing Pagination
Modify the `limit` parameter in API calls and component state to change items per page.

### Styling Customization
- Main styles are in Bootstrap classes
- Custom styles can be added to `App.css`
- Component-specific styles are inline or in component files

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 🐛 Troubleshooting

### Common Issues

1. **MongoDB Connection Error**
   - Ensure MongoDB is running
   - Check connection string in `.env` file

2. **Cloudinary Upload Issues**
   - Verify Cloudinary credentials in `.env`
   - Check network connectivity

3. **CORS Errors**
   - Ensure backend server is running on port 5000
   - Check CORS configuration in backend

4. **Frontend Build Issues**
   - Clear node_modules and reinstall dependencies
   - Check Node.js version compatibility

## 📞 Support

For support and questions, please open an issue in the repository.

---

**Built with ❤️ using React, Node.js, and MongoDB**
