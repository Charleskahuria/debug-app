import React from "react";
import { Card } from "react-bootstrap";

function StudentCard({ name, age, grade }) {
  return (
    <Card style={styles.card}>
      <Card.Body>
        <Card.Title style={styles.name}>{name}</Card.Title>

        <p style={styles.info}>🎂 Age: {age}</p>
        <p style={styles.info}>📊 Grade: {grade}</p>
      </Card.Body>
    </Card>
  );
}

StudentCard.defaultProps = {
  name: "Unknown Student",
  age: 0,
  grade: "N/A",
};

const styles = {
  card: {
    width: "250px",
    borderRadius: "16px",
    background: "linear-gradient(160deg, #0f2027, #203a43)",
    border: "1px solid rgba(0,212,255,0.2)",
    boxShadow: "0 8px 30px rgba(0,212,255,0.15)",
    color: "#fff",
  },
  name: {
    color: "#00d4ff",
    fontWeight: "800",
  },
  info: {
    color: "#a0b4c0",
    margin: "4px 0",
  },
};

export default StudentCard;
