import React, { Component } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import StudentsList from "./StudentsList";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      schoolName: "React Academy",

      totalStudents: 3,
    };
  }

  render() {
    return (
      <div>
        <p
          style={{
            color: "#fff",
            textAlign: "center",
            marginTop: "20px",
            fontSize: "1.2rem",
          }}
        >
          🏫 School: {this.state.schoolName} &nbsp;|&nbsp; 👨‍🎓 Students:{" "}
          {this.state.totalStudents}
        </p>
        <StudentsList />
      </div>
    );
  }
}

export default App;
