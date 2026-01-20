import { useState, useRef } from "react";
import "./App.css";

const initialForm = {
  name: "",
  email: "",
  age: "",
  gender: "",
  image: null,
  pdf: null,
};

function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

  // refs for file inputs
  const imageRef = useRef(null);
  const pdfRef = useRef(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    const { name } = e.target;
    if (!file) return;

    if (name === "image") {
      if (!file.type.startsWith("image/")) {
        setErrors({ ...errors, image: "Only image files allowed" });
        return;
      }
      if (file.size > 2 * 1024 * 1024) {
        setErrors({ ...errors, image: "Image size must be below 2MB" });
        return;
      }
    }

    if (name === "pdf" && file.type !== "application/pdf") {
      setErrors({ ...errors, pdf: "Only PDF allowed" });
      return;
    }

    setErrors({ ...errors, [name]: "" });
    setForm({ ...form, [name]: file });
  };

  const validate = () => {
    let err = {};
    if (!form.name) err.name = "Name required";
    if (!form.email || !form.email.includes("@"))
      err.email = "Valid email required";
    if (!form.age || form.age < 18) err.age = "Age must be 18+";
    if (!form.gender) err.gender = "Select gender";
    if (!form.image) err.image = "Image required";
    if (!form.pdf) err.pdf = "PDF required";

    setErrors(err);
    return Object.keys(err).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const newUser = {
      id: Date.now(),
      name: form.name,
      email: form.email,
      age: form.age,
      gender: form.gender,
      imageURL: URL.createObjectURL(form.image),
      pdfURL: URL.createObjectURL(form.pdf),
    };

    setUsers([...users, newUser]);

    // auto reset after submit
    handleReset();
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
    if (imageRef.current) imageRef.current.value = "";
    if (pdfRef.current) pdfRef.current.value = "";
  };

  const deleteUser = (id) => {
    setUsers(users.filter((u) => u.id !== id));
  };

  const filteredUsers = users.filter((u) =>
    u.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="page">
      <div className="auth-card">
        <h2 style={{ textAlign: "center" }}>User Registration</h2>

        {/* FORM */}
        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-group">
            <label>
              Full Name <span className="required">*</span>
            </label>
            <input
              name="name"
              value={form.name}
              placeholder="Enter full name"
              onChange={handleChange}
            />
            <span>{errors.name}</span>
          </div>

          <div className="form-group">
            <label>
              Email <span className="required">*</span>
            </label>
            <input
              name="email"
              value={form.email}
              placeholder="Enter email"
              onChange={handleChange}
            />
            <span>{errors.email}</span>
          </div>

          <div className="form-group full">
            <label>
              Age (18+) <span className="required">*</span>
            </label>
            <input
              type="number"
              name="age"
              min="18"
              value={form.age}
              onChange={handleChange}
            />
            <span>{errors.age}</span>
          </div>

          <div className="form-group full">
            <label>
              Gender <span className="required">*</span>
            </label>
            <div className="radio">
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Male"
                  checked={form.gender === "Male"}
                  onChange={handleChange}
                />{" "}
                Male
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Female"
                  checked={form.gender === "Female"}
                  onChange={handleChange}
                />{" "}
                Female
              </label>
              <label>
                <input
                  type="radio"
                  name="gender"
                  value="Other"
                  checked={form.gender === "Other"}
                  onChange={handleChange}
                />{" "}
                Other
              </label>
            </div>
            <span>{errors.gender}</span>
          </div>

          <div className="form-group full">
            <label>
              Profile Image <span className="required">*</span>
            </label>
            <input
              type="file"
              name="image"
              ref={imageRef}
              accept="image/png, image/jpeg"
              onChange={handleFileChange}
            />
            <span>{errors.image}</span>
          </div>

          <div className="form-group full">
            <label>
              Identity Document (PDF) <span className="required">*</span>
            </label>
            <input
              type="file"
              name="pdf"
              ref={pdfRef}
              accept="application/pdf"
              onChange={handleFileChange}
            />
            {form.pdf && <small>Selected: {form.pdf.name}</small>}
            <span>{errors.pdf}</span>
          </div>

          {/* BUTTONS */}
         <div className="form-actions">
  <button
    type="submit"
    className="btn btn-primary"
    disabled={
      !form.name ||
      !form.email ||
      !form.age ||
      !form.gender ||
      !form.image ||
      !form.pdf
    }
  >
    Submit
  </button>

  <button
    type="button"
    className="btn btn-secondary"
    onClick={handleReset}
  >
    Reset
  </button>
</div>


        </form>

        <hr style={{ margin: "30px 0" }} />

        {/* SEARCH */}
        <div className="search-box">
          <input
            placeholder="Search by user name"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* USER LIST */}
        {filteredUsers.length === 0 ? (
          <p style={{ textAlign: "center" }}>No user data available</p>
        ) : (
          <div className="cards">
            {filteredUsers.map((u) => (
              <div className="card" key={u.id}>
                <img src={u.imageURL} alt="profile" />
                <h4>{u.name}</h4>
                <p>{u.email}</p>
                <p>
                  Age: {u.age} | {u.gender}
                </p>
                <a href={u.pdfURL} target="_blank" rel="noreferrer">
                  View PDF
                </a>
                <button onClick={() => deleteUser(u.id)}>Delete</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
