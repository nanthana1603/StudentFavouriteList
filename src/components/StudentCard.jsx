const StudentCard = ({ student, onAdd, onRemove, isFavourite }) => {
  return (
    <div className="card">
      <h3>{student.name}</h3>
      <p>Roll No: {student.roll}</p>

      {isFavourite ? (
        <button className="remove-btn" onClick={() => onRemove(student.id)}>
          Remove
        </button>
      ) : (
        <button className="add-btn" onClick={() => onAdd(student)}>
          Add to Favourite
        </button>
      )}
    </div>
  );
};

export default StudentCard;