import { useEffect, useState } from "react";
import "./AddMemberModal.css";

import { getWards } from "../../../services/ward";
import { createMember } from "../../../services/member";

function AddMemberModal({ open, onClose, refreshMembers }) {
  const [wards, setWards] = useState([]);
  const [saving, setSaving] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    contactNumber: "",
    relation: "",
    ward: "",
  });

  useEffect(() => {
    if (open) {
      fetchWards();
    }
  }, [open]);

  const fetchWards = async () => {
    try {
      const response = await getWards();

      setWards(response.data.data || response.data || []);
    } catch (error) {
      console.error("Error fetching wards:", error);
      setWards([]);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData({
      name: "",
      age: "",
      gender: "",
      contactNumber: "",
      relation: "",
      ward: "",
    });
  };

  const handleClose = () => {
    if (saving) return;

    resetForm();
    onClose();
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !formData.name.trim() ||
      !formData.age ||
      !formData.gender ||
      !formData.ward
    ) {
      alert("Please fill all required fields.");
      return;
    }

    try {
      setSaving(true);

      const payload = {
        name: formData.name.trim(),
        age: Number(formData.age),
        gender: formData.gender,
        contactNumber: formData.contactNumber.trim(),
        relation: formData.relation.trim(),
        ward: formData.ward,
      };

      console.log("CREATE MEMBER PAYLOAD:", payload);

      await createMember(payload);

      alert("Member added successfully.");

      resetForm();

      if (refreshMembers) {
        await refreshMembers();
      }

      onClose();
    } catch (error) {
      console.error("Create member error:", error);

      alert(error.response?.data?.message || "Failed to add member.");
    } finally {
      setSaving(false);
    }
  };

  if (!open) return null;

  return (
    <div className="member-modal-overlay">
      <div className="member-modal">
        <div className="member-modal-header">
          <div>
            <h2>Add Member</h2>
            <p>Add a new member to the village.</p>
          </div>

          <button
            type="button"
            className="member-close-btn"
            onClick={handleClose}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="member-modal-body">
            {/* Name */}

            <div className="member-form-group">
              <label>
                Name <span>*</span>
              </label>

              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter member name"
              />
            </div>

            {/* Age + Gender */}

            <div className="member-form-row">
              <div className="member-form-group">
                <label>
                  Age <span>*</span>
                </label>

                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  onChange={handleChange}
                  placeholder="Enter age"
                  min="1"
                />
              </div>

              <div className="member-form-group">
                <label>
                  Gender <span>*</span>
                </label>

                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleChange}
                >
                  <option value="">Select Gender</option>

                  <option value="Male">Male</option>

                  <option value="Female">Female</option>

                  <option value="Other">Other</option>
                </select>
              </div>
            </div>

            {/* Contact */}

            <div className="member-form-group">
              <label>Contact Number</label>

              <input
                type="text"
                name="contactNumber"
                value={formData.contactNumber}
                onChange={handleChange}
                placeholder="Enter contact number"
              />
            </div>

            {/* Relation */}

            <div className="member-form-group">
              <label>Relation</label>

              <input
                type="text"
                name="relation"
                value={formData.relation}
                onChange={handleChange}
                placeholder="e.g. Son, Daughter, Spouse"
              />
            </div>

            {/* Ward */}

            <div className="member-form-group">
              <label>
                Ward <span>*</span>
              </label>

              <select name="ward" value={formData.ward} onChange={handleChange}>
                <option value="">Select Ward</option>

                {wards.map((ward) => (
                  <option key={ward._id} value={ward._id}>
                    {ward.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="member-modal-footer">
            <button
              type="button"
              className="member-cancel-btn"
              onClick={handleClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button type="submit" className="member-save-btn" disabled={saving}>
              {saving ? "Adding..." : "Add Member"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddMemberModal;
