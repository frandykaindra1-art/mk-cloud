
import { useState } from "react";
import api from "../services/api";

function ServerForm() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/tasks", {
        title,
        description,
      });

      alert("Data berhasil ditambahkan!");
      setTitle("");
      setDescription("");
      window.location.reload();
    } catch (error) {
      console.error(error);
      alert("Gagal menambahkan data!");
    }
  };

  return (
    <div className="card p-3 mb-4">
      <h5>Tambah Data Server</h5>

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label">Title</label>
          <input
            type="text"
            className="form-control"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Description</label>
          <textarea
            className="form-control"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn btn-primary">
          Save
        </button>
      </form>
    </div>
  );
}

export default ServerForm;

