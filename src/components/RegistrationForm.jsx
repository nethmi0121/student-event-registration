import { useState } from "react";
import SubmittedDetails from "./SubmittedDetails";

function RegistrationForm() {
  const initialState = {
  fullName: "",
  studentId: "",
  email: "",
  contactNumber: "",
  dob: "",
  gender: "",
  password: "",
  confirmPassword: "",
  academicYear: "",
  participationMode: "",
  comments: "",
  studentImage: null,
  agreement: false,
};

  const [formData, setFormData] = useState(initialState);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
  const { name, value, checked, type } = e.target;

  if (type === "file") {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = [
      "image/jpeg",
      "image/jpg",
      "image/png",
    ];

    if (!allowedTypes.includes(file.type)) {
      setErrors({
        ...errors,
        studentImage:
          "Only JPG, JPEG and PNG files are allowed",
      });
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setErrors({
        ...errors,
        studentImage: "Maximum file size is 2MB",
      });
      return;
    }

    setErrors({
      ...errors,
      studentImage: "",
    });

    setFormData({
      ...formData,
      studentImage: file,
    });

    return;
  }

  const updatedFormData = {
    ...formData,
    [name]: type === "checkbox" ? checked : value,
  };

  setFormData(updatedFormData);

  let newErrors = { ...errors };

  switch (name) {
    case "fullName":
      if (/^[A-Za-z ]{3,}$/.test(value))
        delete newErrors.fullName;
      break;

    case "studentId":
      if (/^IT\d{8}$/.test(value))
        delete newErrors.studentId;
      break;

    case "email":
      if (/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(value))
        delete newErrors.email;
      break;

    case "contactNumber":
      if (/^\d{10}$/.test(value))
        delete newErrors.contactNumber;
      break;

    case "password":
      if (
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/.test(
          value
        )
      )
        delete newErrors.password;
      break;

    case "confirmPassword":
      if (value === updatedFormData.password)
        delete newErrors.confirmPassword;
      break;

    default:
      break;
  }

  setErrors(newErrors);
};

  const getPasswordStrength = () => {
    let score = 0;

    if (formData.password.length >= 8) score++;
    if (/[A-Z]/.test(formData.password)) score++;
    if (/[a-z]/.test(formData.password)) score++;
    if (/\d/.test(formData.password)) score++;
    if (/[^A-Za-z0-9]/.test(formData.password)) score++;

    if (score <= 2) return "Weak";
    if (score <= 4) return "Medium";
    return "Strong";
  };

  const validate = () => {
    let newErrors = {};

    if (!/^[A-Za-z ]{3,}$/.test(formData.fullName))
      newErrors.fullName = "Enter valid name";

    if (!/^IT\d{8}$/.test(formData.studentId))
      newErrors.studentId = "Invalid Student ID";

    if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(formData.email))
      newErrors.email = "Only Gmail addresses are allowed";

    if (!/^\d{10}$/.test(formData.contactNumber))
      newErrors.contactNumber = "Must be 10 digits";

    const passwordRegex =
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z\d]).{8,}$/;

    if (!passwordRegex.test(formData.password))
      newErrors.password = "Weak password";

    if (formData.password !== formData.confirmPassword)
      newErrors.confirmPassword = "Passwords do not match";

    const birthDate = new Date(formData.dob);
    const age = new Date().getFullYear() - birthDate.getFullYear();

    if (age < 16)
      newErrors.dob = "Age must be above 16";

    if (!formData.gender)
      newErrors.gender = "Select gender";

    if (!formData.academicYear)
      newErrors.academicYear = "Select year";

    if (!formData.participationMode)
      newErrors.participationMode = "Select mode";

    if (formData.comments.length > 200)
      newErrors.comments = "Maximum 200 characters";

    if (!formData.agreement)
      newErrors.agreement = "Accept agreement";

    return newErrors;
  };

  const handleSubmit = (e) => {
  e.preventDefault();

  const validationErrors = validate();

  console.log(validationErrors); 

  if (Object.keys(validationErrors).length > 0) {
    setErrors(validationErrors);
    return;
  }

  setErrors({});
  setSubmittedData(formData);
  setSuccess("Student event registration submitted successfully!");
};

  const handleReset = () => {
    setFormData(initialState);
    setErrors({});
    setSubmittedData(null);
    setSuccess("");
  };

  return (
    <>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="fullName"
          placeholder="Full Name"
          value={formData.fullName}
          onChange={handleChange}
        />
        <p>{errors.fullName}</p>

        <input
          type="text"
          name="studentId"
          placeholder="Student ID"
          value={formData.studentId}
          onChange={handleChange}
        />
        <p>{errors.studentId}</p>

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <p>{errors.email}</p>

        <input
          type="text"
          name="contactNumber"
          placeholder="Contact Number"
          value={formData.contactNumber}
          onChange={handleChange}
        />

        <small>
          {formData.contactNumber.length}/10 digits
        </small>

        <p>{errors.contactNumber}</p>

        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
        />

        <p>{errors.dob}</p>

        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
        >
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
        </select>

        <p>{errors.gender}</p>

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <small>
          Strength: {getPasswordStrength()}
        </small>

        <p>{errors.password}</p>

        <input
          type="password"
          name="confirmPassword"
          placeholder="Confirm Password"
          value={formData.confirmPassword}
          onChange={handleChange}
        />

        <p>{errors.confirmPassword}</p>

        <select
          name="academicYear"
          value={formData.academicYear}
          onChange={handleChange}
        >
          <option value="">Academic Year</option>
          <option>Year 1</option>
          <option>Year 2</option>
          <option>Year 3</option>
          <option>Year 4</option>
        </select>

        <p>{errors.academicYear}</p>

        <div>
          <label>
            <input
              type="radio"
              name="participationMode"
              value="Online"
              onChange={handleChange}
            />
            Online
          </label>

          <label>
            <input
              type="radio"
              name="participationMode"
              value="Physical"
              onChange={handleChange}
            />
            Physical
          </label>
        </div>

        <p>{errors.participationMode}</p>

        <h3>Student ID Image</h3>

            <input
                type="file"
                name="studentImage"
                accept=".jpg,.jpeg,.png"
                onChange={handleChange}
            />

        <p>{errors.studentImage}</p>

        {formData.studentImage && (
        <>
        <small>
             Selected File: {formData.studentImage.name}
        </small>

        <br />

        <img
      src={URL.createObjectURL(formData.studentImage)}
      alt="Student ID Preview"
      style={{
        width: "200px",
        marginTop: "10px",
        borderRadius: "10px",
      }}
    />
  </>
)}

        <textarea
          name="comments"
          placeholder="Comments"
          value={formData.comments}
          onChange={handleChange}
        />

        <small>
          {formData.comments.length}/200
        </small>

        <br /><br />

        <label>
          <input
            type="checkbox"
            name="agreement"
            checked={formData.agreement}
            onChange={handleChange}
          />
            I confirm that the information provided is accurate and I agree to abide by the rules and regulations of the event.
        </label>

        <p>{errors.agreement}</p>

        <button type="submit">
          Submit
        </button>

        <button
          type="button"
          onClick={handleReset}
        >
          Reset
        </button>
      </form>

      {success && <h3>{success}</h3>}

      {submittedData && (
        <SubmittedDetails data={submittedData} />
      )}
    </>
  );
}

export default RegistrationForm;