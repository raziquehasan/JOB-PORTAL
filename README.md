# 🚀 JOB PORTAL - Full Stack Job Application Platform

A modern, full-featured job portal built with **React.js**, **Node.js**, **Express.js**, and **MongoDB**. This platform allows students to find and apply for jobs, while recruiters can post job openings and manage applications.

## ✨ Features

### 🎓 For Students
- **User Authentication** - Secure signup/login system
- **Job Search** - Browse and search job opportunities
- **Job Application** - Apply with detailed forms and resume upload
- **Application Tracking** - View applied jobs and application status
- **Profile Management** - Update personal information and skills

### 🏢 For Recruiters  
- **Company Registration** - Create and manage company profiles
- **Job Posting** - Post detailed job openings
- **Application Management** - View and manage job applications
- **Applicant Screening** - Review resumes and candidate details

### 🔧 Technical Features
- **Responsive Design** - Works on all devices
- **File Upload** - Resume upload with Cloudinary integration
- **Real-time Updates** - Dynamic UI updates
- **Form Validation** - Client and server-side validation
- **Error Handling** - Comprehensive error management

## 🛠️ Tech Stack

### Frontend
- **React.js** - UI Library
- **Redux Toolkit** - State Management
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Axios** - HTTP Client
- **Sonner** - Toast Notifications

### Backend
- **Node.js** - Runtime Environment
- **Express.js** - Web Framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **Multer** - File Upload
- **Cloudinary** - Image/File Storage
- **JWT** - Authentication
- **bcryptjs** - Password Hashing

## 📁 Project Structure

```
JOB-PORTAL/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   ├── admin/
│   │   │   └── ui/
│   │   ├── hooks/
│   │   ├── redux/
│   │   └── utils/
│   └── package.json
├── backend/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── middlewares/
│   └── utils/
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB
- Git

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/raziquehasan/JOB-PORTAL.git
cd JOB-PORTAL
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

4. **Environment Variables**
Create `.env` file in backend directory:
```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

5. **Run the Application**

Backend (Port 8000):
```bash
cd backend
npm run dev
```

Frontend (Port 5173):
```bash
cd frontend
npm run dev
```

## 📱 Screenshots

### Home Page
- Hero section with job search
- Latest job openings
- Featured companies

### Job Application
- Detailed application form
- Resume upload functionality
- Real-time validation

### Admin Dashboard
- Job posting interface
- Application management
- Company profile setup

## 🔑 Key Functionalities

### Authentication System
- Role-based access (Student/Recruiter)
- JWT token authentication
- Secure password hashing

### Job Management
- Create, read, update job postings
- Advanced search and filtering
- Application tracking

### File Upload
- Resume upload with validation
- Cloudinary integration
- File type restrictions

### Application System
- Detailed application forms
- Status tracking
- Email notifications

## 🐛 Known Issues & Solutions

### Fixed Issues
- ✅ Login role mismatch (student/candidate)
- ✅ Job posting validation errors
- ✅ File upload field naming
- ✅ Dummy job application handling
- ✅ Salary formatting display

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👨‍💻 Author

**Razique Hasan**
- GitHub: [@raziquehasan](https://github.com/raziquehasan)

## 🙏 Acknowledgments

- React.js community for excellent documentation
- MongoDB for robust database solutions
- Cloudinary for seamless file management
- Tailwind CSS for beautiful styling

---

⭐ **Star this repository if you found it helpful!**
