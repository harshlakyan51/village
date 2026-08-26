import { useState } from "react";
import { FiX } from "react-icons/fi";
import "./CreateComplaintModal.css";

import { createComplaint } from "../../../services/complaint";

function CreateComplaintModal({
  open,
  onClose,
  householdId,
  wardId,
  refreshComplaints,
}) {
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    category: "Other",
    priority: "Medium",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  if (!open) {
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!formData.title.trim()) {
      setError("Complaint title is required.");
      return;
    }

    if (!formData.description.trim()) {
      setError("Complaint description is required.");
      return;
    }

    try {
      setLoading(true);

      await createComplaint({
        title: formData.title.trim(),
        description: formData.description.trim(),
        category: formData.category,
        priority: formData.priority,
      });

      setFormData({
        title: "",
        description: "",
        category: "Other",
        priority: "Medium",
      });

      await refreshComplaints();

      onClose();
    } catch (error) {
      console.error("Error creating complaint:", error);

      setError(error.response?.data?.message || "Failed to create complaint.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-complaint-overlay">
      <div className="create-complaint-modal">
        {/* HEADER */}

        <div className="create-complaint-header">
          <div>
            <h2>Raise Complaint</h2>

            <p>Submit a complaint to the village administration</p>
          </div>

          <button
            type="button"
            className="create-complaint-close"
            onClick={onClose}
          >
            <FiX />
          </button>
        </div>

        {/* FORM */}

        <form className="create-complaint-form" onSubmit={handleSubmit}>
          {/* TITLE */}

          <div className="complaint-form-group">
            <label>
              Complaint Title
              <span>*</span>
            </label>

            <input
              type="text"
              name="title"
              placeholder="Enter complaint title"
              value={formData.title}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          {/* DESCRIPTION */}

          <div className="complaint-form-group">
            <label>
              Description
              <span>*</span>
            </label>

            <textarea
              name="description"
              placeholder="Describe your complaint..."
              value={formData.description}
              onChange={handleChange}
              disabled={loading}
              rows="5"
            />
          </div>

          {/* CATEGORY + PRIORITY */}

          <div className="complaint-form-row">
            <div className="complaint-form-group">
              <label>
                Category
                <span>*</span>
              </label>

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="Water">Water</option>

                <option value="Electricity">Electricity</option>

                <option value="Roads">Roads</option>

                <option value="Garbage">Garbage</option>

                <option value="Street Lights">Street Lights</option>

                <option value="Drainage">Drainage</option>

                <option value="Other">Other</option>
              </select>
            </div>

            <div className="complaint-form-group">
              <label>
                Priority
                <span>*</span>
              </label>

              <select
                name="priority"
                value={formData.priority}
                onChange={handleChange}
                disabled={loading}
              >
                <option value="Low">Low</option>

                <option value="Medium">Medium</option>

                <option value="High">High</option>
              </select>
            </div>
          </div>

          {/* ERROR */}

          {error && <div className="create-complaint-error">{error}</div>}

          {/* FOOTER */}

          <div className="create-complaint-footer">
            <button
              type="button"
              className="complaint-cancel-btn"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>

            <button
              type="submit"
              className="complaint-submit-btn"
              disabled={loading}
            >
              {loading ? "Submitting..." : "Submit Complaint"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default CreateComplaintModal;
