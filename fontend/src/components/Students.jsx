import { useEffect, useState } from "react";

function Students() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/students")
      .then((res) => res.json())
      .then((data) => {
        console.log("Backend says:", data); // console এ data দেখাবে
        setStudents(data); // state এ রাখবে
      })
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  return (
    <div>
      <h1>Students List</h1>

      {students.length === 0 ? (
        <p>No students found</p>
      ) : (
        <ul>
          {students.map((student) => (
            <li key={student._id || student.name}>
              {student.name}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default Students;
