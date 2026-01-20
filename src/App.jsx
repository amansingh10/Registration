import { useState } from "react";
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
  const [activeTab, setActiveTab] = useState("register");
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");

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
    if (!form.email || !form.email.includes("@")) err.email = "Valid email required";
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
      ...form,
      id: Date.now(),
      imageURL: URL.createObjectURL(form.image),
      pdfURL: URL.createObjectURL(form.pdf),
    };

    setUsers([...users, newUser]);
    setForm(initialForm);
    setActiveTab("view");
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

    
       
        

       
        <div className="tabs">
          <button
            className={activeTab === "register" ? "active" : ""}
            onClick={() => setActiveTab("register")}
          >
            Registration
          </button>
          <button
            className={activeTab === "view" ? "active" : ""}
            onClick={() => setActiveTab("view")}
          >
            View Users
          </button>
        </div>

        
        {activeTab === "register" && (
          <form onSubmit={handleSubmit} className="form-grid">

            <div className="form-group">
              <label>
  Full Name <span className="required">*</span>
</label>

              <input
                name="name"
                placeholder="Enter full name"
                value={form.name}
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
                placeholder="Enter email"
                value={form.email}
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
                placeholder="Enter age"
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
                  <input type="radio" name="gender" value="Male" onChange={handleChange} /> Male
                </label>
                <label>
                  <input type="radio" name="gender" value="Female" onChange={handleChange} /> Female
                </label>
                <label>
                  <input type="radio" name="gender" value="Other" onChange={handleChange} /> Other
                </label>
              </div>
              <span>{errors.gender}</span>
            </div>

            <div className="form-group full">
              <label>
  Profile Image (JPG / PNG, max 2MB) <span className="required">*</span>
</label>

              <input
                type="file"
                name="image"
                accept="image/png, image/jpeg"
                onChange={handleFileChange}
              />
              <span>{errors.image}</span>
            </div>

            <div className="form-group full">
              <label>
  Identity Document (PDF only) <span className="required">*</span>
</label>

              <input
                type="file"
                name="pdf"
                accept="application/pdf"
                onChange={handleFileChange}
              />
              {form.pdf && <small>Selected: {form.pdf.name}</small>}
              <span>{errors.pdf}</span>
            </div>

            <button
              className="submit-btn"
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
          </form>
        )}

        {activeTab === "view" && (
          <>
            <div className="search-box">
              <input
                placeholder="Search by username"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {filteredUsers.length === 0 ? (
              <p style={{ textAlign: "center" }}>No user data available</p>
            ) : (
              <div className="cards">
                {filteredUsers.map((u) => (
                  <div className="card" key={u.id}>
                    <img src={u.imageURL} alt="profile" />
                    <h4>{u.name}</h4>
                    <p>{u.email}</p>
                    <p>Age: {u.age} | {u.gender}</p>
                    <a href={u.pdfURL} target="_blank" rel="noreferrer">
                      View Identity PDF
                    </a>
                    <button onClick={() => deleteUser(u.id)}>Delete</button>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

      </div>
    </div>
  );
}

export default App;
