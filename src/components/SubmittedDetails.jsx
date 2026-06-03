function SubmittedDetails({ data }) {
  return (
    <div className="summary">
      <h2>Submitted Details</h2>

      <p><strong>Name:</strong> {data.fullName}</p>
      <p><strong>Student ID:</strong> {data.studentId}</p>
      <p><strong>Email:</strong> {data.email}</p>
      <p><strong>Academic Year:</strong> {data.academicYear}</p>
      <p><strong>Participation Mode:</strong> {data.participationMode}</p>
      <p><strong>Gender:</strong> {data.gender}</p>
      <p><strong>Comments:</strong> {data.comments}</p>

      {data.studentImage && (
        <>
          <p>
            <strong>Uploaded Image:</strong>{" "}
            {data.studentImage.name}
          </p>

          <img
            src={URL.createObjectURL(data.studentImage)}
            alt="Student ID"
            width="200"
          />
        </>
      )}
    </div>
  );
}

export default SubmittedDetails;