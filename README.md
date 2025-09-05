# LeetCode UI

A modern React-based frontend application for LeetCode-style coding platform, built with Vite and integrated with a REST API backend.

## 🚀 Features

- **Problem Browsing**: Browse and search coding problems with categories and tags
- **Code Editor**: Integrated code editor with syntax highlighting
- **Code Execution**: Run and test code against problem test cases
- **Real-time Results**: Get instant feedback on code submissions
- **Responsive Design**: Mobile-first responsive UI with modern design
- **Theme Support**: Light/dark theme switching
- **API Integration**: Seamless integration with LeetCode API backend

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **React Router** - Client-side routing
- **Axios** - HTTP client for API communication
- **SCSS** - CSS preprocessing with modules
- **FontAwesome** - Icon library
- **ESLint** - Code linting and formatting

## 📋 Prerequisites

- Node.js (>=16.0.0)
- npm or yarn
- LeetCode API backend running on port 3001

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd leetcode-ui
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment Configuration**
   ```bash
   cp env.example .env
   ```
   
   Edit `.env` file:
   ```env
   VITE_API_BASE_URL=http://localhost:3001/api
   ```

4. **Start development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🏗️ Project Structure

```
leetcode-ui/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button/         # Button component with variants
│   │   ├── Header/         # Main navigation header
│   │   ├── Sidebar/        # Left sidebar navigation
│   │   ├── MainContent/    # Main content area
│   │   ├── ProblemList/    # Problem listing component
│   │   ├── ProblemItem/    # Individual problem item
│   │   ├── CategoryTabs/   # Problem category tabs
│   │   ├── TopicTags/      # Problem topic tags
│   │   └── SearchBar/      # Search functionality
│   ├── pages/              # Page components
│   │   ├── Home/           # Home page with problem list
│   │   └── ProblemDetail/  # Problem detail and editor page
│   ├── configs/            # Configuration files
│   │   ├── api.js          # API configuration and constants
│   │   └── routes.js       # Route definitions
│   ├── utils/              # Utility functions
│   │   ├── httpRequest.js  # HTTP client with interceptors
│   │   ├── theme.js        # Theme management
│   │   └── fontAwesome.js  # Icon configuration
│   ├── hooks/              # Custom React hooks
│   │   └── useTheme.js     # Theme switching hook
│   ├── styles/             # Global styles
│   │   ├── globals.css     # Global CSS styles
│   │   └── design-system.css # Design system variables
│   ├── assets/             # Static assets
│   └── App.jsx             # Main App component
├── public/                 # Public static files
├── dist/                   # Production build output
├── package.json            # Dependencies and scripts
└── vite.config.js         # Vite configuration
```

## 🎯 Key Components

### Home Page
- **Header**: Navigation with user dropdown and search
- **Sidebar**: Category navigation and filters
- **MainContent**: Problem list with pagination
- **RightSidebar**: Additional information and ads

### Problem Detail Page
- **Problem Description**: Problem statement, examples, and constraints
- **Code Editor**: Syntax-highlighted code editor
- **Test Cases**: Run code against test cases
- **Hints & Solutions**: Problem hints and solution explanations
- **Language Selection**: Switch between programming languages

## 🔌 API Integration

The frontend integrates with the LeetCode API backend through:

- **HTTP Client**: Axios-based client with interceptors
- **Error Handling**: Centralized error handling and user feedback
- **Token Management**: Automatic token handling for authentication
- **Request/Response Logging**: Debug-friendly request logging

### API Endpoints Used
- `GET /api/problems` - Fetch problem list
- `GET /api/problems/:id` - Get problem details
- `GET /api/problems/slug/:slug` - Get problem by slug
- `POST /api/problems/:id/run` - Execute code
- `GET /api/categories` - Get problem categories
- `GET /api/tags` - Get problem tags

## 🎨 Styling & Design

- **SCSS Modules**: Component-scoped styling
- **Design System**: Consistent color palette and typography
- **Responsive Design**: Mobile-first approach
- **Theme Support**: Light and dark theme variants
- **Modern UI**: Clean, LeetCode-inspired interface

## 🚀 Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linting
npm run lint
```

## 🌐 Environment Variables

- `VITE_API_BASE_URL` - Backend API base URL (default: http://localhost:3001/api)

## 📱 Features Overview

### Problem Management
- Browse problems by category and difficulty
- Search and filter problems
- View problem details with examples and constraints
- Access hints and solutions

### Code Execution
- Multi-language code editor
- Syntax highlighting
- Run code against test cases
- Real-time execution results
- Error handling and debugging

### User Experience
- Responsive design for all devices
- Fast navigation with React Router
- Loading states and error handling
- Modern, intuitive interface

## 🔧 Configuration

### Vite Configuration
- React with SWC for fast compilation
- Hot module replacement for development
- Optimized production builds

### API Configuration
- Configurable base URL
- Request timeout settings
- Language ID mappings for Judge0
- Polling configuration for async operations

## 📦 Build & Deployment

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service

3. **Configure environment variables** for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Run linting and tests
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.