# MemoFlow - Electronic Memo Management System

MemoFlow is a comprehensive web-based platform designed for Ivory Coast universities to manage internal communications, departmental announcements, and administrative workflows efficiently and securely.

## Features

- **Public Portal**: Secure access for students to view published memos, departmental blogs, and contact information.
- **Staff Dashboard**: A robust workspace for lecturers and administrators to create, approve, and manage memos.
- **Real File Management**: Support for multiple attachments (PDF, DOCX, Images) with automated storage cleanup.
- **RBAC (Role-Based Access Control)**: Granular permissions for Staff, Lecturers, and Administrators.
- **Premium Design**: Modern, responsive UI built with Ivory Coast university aesthetics in mind.

## System Architecture

- **Frontend**: React (Vite), TypeScript, Tailwind CSS, shadcn/ui.
- **Backend**: Node.js, Express, MySQL, JWT Authentication.

## Getting Started

### Prerequisites

- Node.js (v18+)
- MySQL Database

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd memoflow-dashboard
   ```

2. **Backend Setup**
   ```bash
   cd backend
   npm install
   # Configure .env with DB credentials
   npm run dev
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   npm install
   npm run dev
   ```

## Folder Structure

- `/frontend`: React application and styles.
- `/backend`: Node.js API and database seeds.
- `/backend/uploads`: Physical storage for memo attachments.

## License

Private and Confidential - (C) 2026 MemoFlow Team
