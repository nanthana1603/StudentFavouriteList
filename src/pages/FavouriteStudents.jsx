import { useContext } from "react";
import { StudentContext } from "../context/StudentContext";
import StudentCard from "../components/StudentCard";

const FavouriteStudents = () => {
  const { favourites, removeFavourite } = useContext(StudentContext);

  return (
    <div className="container">
      <h1>Favourite Students</h1>

      {favourites.length === 0 ? (
        <p>No favourite students added yet</p>
      ) : (
        <div className="grid">
          {favourites.map((student) => (
            <StudentCard
              key={student.id}
              student={student}
              onRemove={removeFavourite}
              isFavourite={true}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default FavouriteStudents;