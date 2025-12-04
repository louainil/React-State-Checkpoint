// Importing React and Component class from react library
import React, { Component } from 'react';
import './App.css';

/**
 * App Component - A class-based component demonstrating state management
 * This component displays a person's profile with a toggle button
 * and tracks the time since the component was mounted
 */
class App extends Component {
  // Constructor method to initialize the component's state
  constructor(props) {
    super(props);
    
    // Initialize the state with Person object and show boolean
    this.state = {
      // Person object containing all profile information
      Person: {
        fullName: "John Doe",
        bio: "Full-stack developer passionate about creating elegant solutions to complex problems. Love working with React and Node.js.",
        imgSrc: "https://i.pravatar.cc/200",
        profession: "Software Engineer"
      },
      // Boolean to control the visibility of the person's profile
      shows: false,
      // Track the time interval since component mounted (in seconds)
      mountedTime: 0
    };
  }

  /**
   * Lifecycle Method: componentDidMount
   * Called immediately after the component is mounted to the DOM
   * Used here to start the interval timer
   */
  componentDidMount() {
    // Set up an interval that increments mountedTime every second
    // Store the interval ID so we can clear it later
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        mountedTime: prevState.mountedTime + 1
      }));
    }, 1000); // Execute every 1000ms (1 second)
  }

  /**
   * Lifecycle Method: componentWillUnmount
   * Called immediately before the component is unmounted and destroyed
   * Used here to clean up the interval timer
   */
  componentWillUnmount() {
    // Clear the interval to prevent memory leaks
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  /**
   * Method to toggle the shows state
   * This controls whether the person's profile is visible or hidden
   */
  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows
    }));
  }

  /**
   * Helper method to format time in a readable format
   * Converts seconds to minutes and seconds
   */
  formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}m ${secs}s`;
  }

  /**
   * Render method - Returns the JSX to be displayed
   */
  render() {
    // Destructuring state for easier access
    const { Person, shows, mountedTime } = this.state;

    return (
      <div className="App">
        <header className="App-header">
          <h1>React State Checkpoint</h1>
          <p className="subtitle">Class-Based Component with State Management</p>
          
          {/* Display the time since component was mounted */}
          <div className="timer">
            <p>Component mounted for: <strong>{this.formatTime(mountedTime)}</strong></p>
          </div>

          {/* Button to toggle the profile visibility */}
          <button className="toggle-button" onClick={this.toggleShow}>
            {shows ? "Hide Profile" : "Show Profile"}
          </button>

          {/* Conditionally render the Person's profile based on shows state */}
          {shows && (
            <div className="profile-card">
              {/* Profile image */}
              <img 
                src={Person.imgSrc} 
                alt={Person.fullName} 
                className="profile-image"
              />
              
              {/* Full name */}
              <h2>{Person.fullName}</h2>
              
              {/* Profession */}
              <h3 className="profession">{Person.profession}</h3>
              
              {/* Biography */}
              <p className="bio">{Person.bio}</p>
            </div>
          )}

          {/* Display a message when profile is hidden */}
          {!shows && (
            <div className="hidden-message">
              <p>Click the button above to view the profile</p>
            </div>
          )}
        </header>
      </div>
    );
  }
}

// Export the App component as default
export default App;
