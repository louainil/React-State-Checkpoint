# React State Checkpoint

A React application demonstrating class-based components with state management and lifecycle methods.

## 📋 Project Overview

This project fulfills the React State Checkpoint requirements by:
- ✅ Creating a class-based component (App.js)
- ✅ Implementing state with a Person object and boolean
- ✅ Adding a toggle button to show/hide the profile
- ✅ Using lifecycle methods with setInterval to track component mount time
- ✅ Comprehensive code comments throughout

## 🎯 Features

### 1. Class-Based Component
The `App.js` component is transformed into a class component with:
- Constructor for state initialization
- Lifecycle methods (componentDidMount, componentWillUnmount)
- Custom methods for handling events

### 2. State Management
The component state includes:
```javascript
{
  Person: {
    fullName: "John Doe",
    bio: "Full-stack developer...",
    imgSrc: "https://via.placeholder.com/200",
    profession: "Software Engineer"
  },
  shows: false,
  mountedTime: 0
}
```

### 3. Toggle Functionality
- Button to toggle the visibility of the person's profile
- Conditional rendering based on `shows` state
- Smooth animations when profile appears/disappears

### 4. Time Tracking
- Uses `setInterval` in `componentDidMount` to track elapsed time
- Cleans up interval in `componentWillUnmount` to prevent memory leaks
- Displays time in minutes and seconds format

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Navigate to the project directory:
```bash
cd "c:\Users\ordinateur\Desktop\React State Checkpoint"
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open your browser and navigate to:
```
http://localhost:3000
```

## 📁 Project Structure

```
React State Checkpoint/
├── public/
│   ├── index.html
│   ├── manifest.json
│   └── robots.txt
├── src/
│   ├── App.js           # Main class-based component
│   ├── App.css          # Styling for the component
│   ├── App.test.js      # Test file
│   ├── index.js         # Entry point
│   ├── index.css        # Global styles
│   ├── reportWebVitals.js
│   └── setupTests.js
├── .gitignore
├── package.json
└── README.md
```

## 🎨 Component Details

### App Component (Class-Based)

#### State Properties:
- **Person**: Object containing fullName, bio, imgSrc, and profession
- **shows**: Boolean to control profile visibility
- **mountedTime**: Number tracking seconds since component mounted

#### Lifecycle Methods:
- **componentDidMount()**: Starts the interval timer
- **componentWillUnmount()**: Cleans up the interval

#### Custom Methods:
- **toggleShow()**: Toggles the shows state
- **formatTime()**: Formats seconds to readable time format

## 📝 Code Comments

The code includes extensive comments explaining:
- Component structure and purpose
- State initialization
- Lifecycle method usage
- Event handler functions
- Conditional rendering logic

## 🎓 Learning Objectives Met

✅ **Class Component Transformation**: Successfully converted to class-based component  
✅ **State Management**: Implemented Person object and shows boolean  
✅ **Event Handling**: Toggle button functionality  
✅ **Lifecycle Methods**: componentDidMount and componentWillUnmount  
✅ **setInterval Usage**: Time tracking since component mount  
✅ **Code Quality**: Comprehensive comments throughout  

## 🛠️ Available Scripts

- `npm start` - Runs the app in development mode
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production
- `npm run eject` - Ejects from Create React App

## 📚 Key Concepts Demonstrated

1. **Class Components**: Using ES6 class syntax for React components
2. **State Management**: Using this.state and this.setState()
3. **Lifecycle Methods**: Understanding component lifecycle
4. **Event Handling**: Creating and binding event handlers
5. **Conditional Rendering**: Showing/hiding content based on state
6. **setInterval**: Managing intervals in React components
7. **Cleanup**: Properly cleaning up side effects

## 🎨 Styling

The application features:
- Modern gradient background
- Responsive design
- Smooth animations
- Card-based profile layout
- Professional color scheme

## 📄 License

This project is created for educational purposes as part of a React checkpoint assessment.

## 👨‍💻 Author

Created as a demonstration of React class-based components and state management.

---

**Note**: Remember to customize the Person object in `App.js` with your own information!
