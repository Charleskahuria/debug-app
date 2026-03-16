import React from "react";
import StudentCard from "./StudentCard";
import students from "./students";

function StudentsList() {
  return (
    <div style={styles.wrapper}>
      <h1 style={styles.title}>🎓 Student Records</h1>

      <div style={styles.grid}>
        {students.map((student) => (
          <StudentCard key={student.id} {...student} />
        ))}
      </div>
    </div>
  );
}

const styles = {
  wrapper: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #0a0a0a, #1a1a2e)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "50px 20px",
  },
  title: {
    color: "#00d4ff",
    fontSize: "2.5rem",
    fontWeight: "900",
    marginBottom: "40px",
    textShadow: "0 0 20px rgba(0,212,255,0.5)",
  },
  grid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "24px",
    justifyContent: "center",
  },
};

export default StudentsList;
