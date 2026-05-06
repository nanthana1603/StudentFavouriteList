import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard";

const students = [
  { id: 1, name: "Arun", roll: "101" },
  { id: 2, name: "Priya", roll: "102" },
  { id: 3, name: "Kavin", roll: "103" },
  { id: 4, name: "Meena", roll: "104" },
];

const StudentList = () => {
  const { addFavourite } = useContext(StudentContext);

  return (
    <div className="container">
      <h1>Student List</h1>

      <div className="grid">
        {students.map((student) => (
          <StudentCard
            key={student.id}
            student={student}
            onAdd={addFavourite}
            isFavourite={false}
          />
        ))}
      </div>
    </div>
  );
};

export default StudentList;