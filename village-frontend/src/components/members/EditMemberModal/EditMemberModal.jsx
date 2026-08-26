import "./EditMemberModal.css";
import { useEffect, useState } from "react";
import { updateMember } from "../../../services/member";

function EditMemberModal({ open, onClose, member, refreshMembers }) {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    contactNumber: "",
    relation: "",
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (member && open) {
      setFormData({
        name: member.name || "",
        age: member.age || "",
        gender: member.gender || "",
        contactNumber: member.contactNumber || "",
        relation: member.relation || "",
      });
    }
  }, [member, open]);

  if (!open || !member) {
    return null;
  }

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async () => {
    if (!formData.name.trim()) {
      alert("Name is required");
      return;
    }

    if (!formData.age) {
      alert("Age is required");
      return;
    }

    if (!formData.gender) {
      alert("Gender is required");
      return;
    }

    try {
      setSaving(true);

      await updateMember(member._id, {
        name: formData.name.trim(),
        age: Number(formData.age),
        gender: formData.gender,
        contactNumber: formData.contactNumber.trim(),
        relation: formData.relation.trim(),
      });

      alert("Member updated successfully.");

      await refreshMembers();

      onClose();
    } catch (error) {
      console.error("Update member error:", error.response?.data || error);

      alert(error.response?.data?.message || "Failed to update member.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="edit-member-overlay" onClick={onClose}>
      <div className="edit-member-modal" onClick={(e) => e.stopPropagation()}>
        {/* HEADER */}

        <div className="edit-member-header">
          <div>
            <h2>Edit Member</h2>

            <p>Update member information</p>
          </div>

          <button className="edit-member-close" onClick={onClose}>
            ×
          </button>
        </div>

        {/* FORM */}

        <div className="edit-member-body">
          <div className="edit-form-group">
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

          <div className="edit-form-row">
            <div className="edit-form-group">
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

            <div className="edit-form-group">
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

          <div className="edit-form-group">
            <label>Contact Number</label>

            <input
              type="text"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="Enter contact number"
            />
          </div>

          <div className="edit-form-group">
            <label>Relation</label>

            <input
              type="text"
              name="relation"
              value={formData.relation}
              onChange={handleChange}
              placeholder="Enter relation"
            />
          </div>

          {/* READ ONLY INFORMATION */}

          <div className="edit-member-info">
            <div>
              <span>Ward</span>

              <strong>{member.ward?.name || "No Ward"}</strong>
            </div>

            <div>
              <span>Household</span>

              <strong>
                {member.householdId?.houseNumber || "Not Assigned"}
              </strong>
            </div>
          </div>
        </div>

        {/* FOOTER */}

        <div className="edit-member-footer">
          <button
            className="edit-cancel-btn"
            onClick={onClose}
            disabled={saving}
          >
            Cancel
          </button>

          <button
            className="edit-save-btn"
            onClick={handleSubmit}
            disabled={saving}
          >
            {saving ? "Saving..." : "Save Changes"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default EditMemberModal;
