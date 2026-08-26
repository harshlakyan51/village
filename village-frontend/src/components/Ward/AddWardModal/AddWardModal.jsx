import { useState } from "react";
import { FiX } from "react-icons/fi";
import "./AddWardModal.css";
import { createWard } from "../../../services/ward";

function AddWardModal({ open, onClose, refreshWards }) {
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) {
    return null;
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.name.trim() || !formData.code.trim()) {
      setError("Ward name and code are required.");
      return;
    }

    try {
      setLoading(true);

      await createWard({
        name: formData.name.trim(),
        code: formData.code.trim(),
        description: formData.description.trim(),
      });

      setFormData({
        name: "",
        code: "",
        description: "",
      });

      onClose();

      await refreshWards();
    } catch (error) {
      console.error("Error creating ward:", error);

      setError(error.response?.data?.message || "Failed to create ward.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="ward-modal-overlay">
      <div className="add-ward-modal">
        {/* HEADER */}

        <div className="ward-modal-header">
          <div>
            <h2>Add Ward</h2>
            <p>Add a new ward to the village.</p>
          </div>

          <button className="ward-modal-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {/* FORM */}

        <form onSubmit={handleSubmit}>
          {error && <div className="ward-form-error">{error}</div>}

          {/* NAME */}

          <div className="ward-form-group">
            <label>
              Ward Name <span>*</span>
            </label>

            <input
              type="text"
              name="name"
              placeholder="Enter ward name"
              value={formData.name}
              onChange={handleChange}
            />
          </div>

          {/* CODE */}

          <div className="ward-form-group">
            <label>
              Ward Code <span>*</span>
            </label>

            <input
              type="text"
              name="code"
              placeholder="e.g. W01"
              value={formData.code}
              onChange={handleChange}
            />
          </div>

          {/* DESCRIPTION */}

          <div className="ward-form-group">
            <label>Description</label>

            <textarea
              name="description"
              placeholder="Enter ward description"
              value={formData.description}
              onChange={handleChange}
              rows="4"
            />
          </div>

          {/* FOOTER */}

          <div className="ward-modal-footer">
            <button type="button" className="ward-cancel-btn" onClick={onClose}>
              Cancel
            </button>

            <button type="submit" className="ward-save-btn" disabled={loading}>
              {loading ? "Creating..." : "Create Ward"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddWardModal;
