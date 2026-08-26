import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import "./EditWardModal.css";
import { updateWard } from "../../../services/ward";

function EditWardModal({ open, ward, onClose, refreshWards }) {
  const [formData, setFormData] = useState({
    name: "",
    code: "",
    description: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (ward) {
      setFormData({
        name: ward.wardName || ward.name || "",
        code: ward.wardCode || ward.code || "",
        description: ward.description || "",
      });
    }
  }, [ward]);

  if (!open || !ward) {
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

      await updateWard(ward._id, {
        name: formData.name.trim(),
        code: formData.code.trim(),
        description: formData.description.trim(),
      });

      onClose();

      await refreshWards();
    } catch (error) {
      console.error("Error updating ward:", error);

      setError(error.response?.data?.message || "Failed to update ward.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="edit-ward-overlay">
      <div className="edit-ward-modal">
        {/* HEADER */}

        <div className="edit-ward-header">
          <div>
            <h2>Edit Ward</h2>
            <p>Update ward information.</p>
          </div>

          <button className="edit-ward-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {/* FORM */}

        <form onSubmit={handleSubmit}>
          {error && <div className="edit-ward-error">{error}</div>}

          {/* NAME */}

          <div className="edit-ward-group">
            <label>
              Ward Name <span>*</span>
            </label>

            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="Enter ward name"
            />
          </div>

          {/* CODE */}

          <div className="edit-ward-group">
            <label>
              Ward Code <span>*</span>
            </label>

            <input
              type="text"
              name="code"
              value={formData.code}
              onChange={handleChange}
              placeholder="e.g. W01"
            />
          </div>

          {/* DESCRIPTION */}

          <div className="edit-ward-group">
            <label>Description</label>

            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              placeholder="Enter ward description"
              rows="4"
            />
          </div>

          {/* FOOTER */}

          <div className="edit-ward-footer">
            <button
              type="button"
              className="edit-ward-cancel"
              onClick={onClose}
            >
              Cancel
            </button>

            <button type="submit" className="edit-ward-save" disabled={loading}>
              {loading ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EditWardModal;
