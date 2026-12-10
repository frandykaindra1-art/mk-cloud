import { useState, useEffect } from "react";
import api from "../services/api";

function ServerForm({ editingTask, onSuccess, onCancel }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");

  // Kalau tombol Edit ditekan, isi form dengan data yang dipilih
  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description || "");
    } else {
      setTitle("");
      setDescription("");
    }
  }, [editingTask]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingTask) {
        await api.put(`/tasks/${editingTask.id}`, { title, description });
      } else {
        await api.post("/tasks", { title, description });
      }
      setTitle("");
      setDescription("");
      onSuccess();
    } catch (error) {
      console.error(error);
      alert("Gagal menyimpan data");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="card card-body mb-4">
      <h5>{editingTask ? "Edit Task" : "Tambah Task"}</h5>
      <div className="mb-3">
        <label className="form-label">Title</label>
        <input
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
        />
      </div>
      <div>
        <button type="submit" className="btn btn-primary me-2">
          {editingTask ? "Update" : "Save"}
        </button>
        {editingTask && (
          <button type="button" className="btn btn-secondary" onClick={onCancel}>
            Batal
          </button>
        )}
      </div>
    </form>
  );
}

export default ServerForm;
