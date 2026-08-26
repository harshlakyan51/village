import { useEffect, useState } from "react";
import { FiX } from "react-icons/fi";
import { updateHousehold } from "../../../services/household";
import "./EditHouseholdModal.css";

function EditHouseholdModal({ open, household, onClose, refreshHouseholds }) {
  const [formData, setFormData] = useState({
    houseNumber: "",
    address: "",
    contactNumber: "",
    status: "ACTIVE",
  });

  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (household) {
      setFormData({
        houseNumber: household.houseNumber || "",
        address: household.address || "",
        contactNumber: household.contactNumber || "",
        status: household.status || "ACTIVE",
      });
    }
  }, [household]);

  if (!open || !household) {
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
    if (!formData.houseNumber.trim()) {
      alert("House Number is required");
      return;
    }

    if (!formData.address.trim()) {
      alert("Address is required");
      return;
    }

    try {
      setSaving(true);

      await updateHousehold(household._id, formData);

      alert("Household updated successfully");

      await refreshHouseholds();

      onClose();
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Failed to update household");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="edit-household-overlay">
      <div className="edit-household-modal">
        {/* HEADER */}

        <div className="edit-household-header">
          <div>
            <h2>Edit Household</h2>

            <p>Update household information</p>
          </div>

          <button className="edit-household-close" onClick={onClose}>
            <FiX />
          </button>
        </div>

        {/* BODY */}

        <div className="edit-household-body">
          <div className="edit-form-group">
            <label>House Number *</label>

            <input
              type="text"
              name="houseNumber"
              value={formData.houseNumber}
              onChange={handleChange}
              placeholder="Enter House Number"
            />
          </div>

          <div className="edit-form-group">
            <label>Address *</label>

            <textarea
              name="address"
              rows="3"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter Address"
            />
          </div>

          <div className="edit-form-group">
            <label>Contact Number</label>

            <input
              type="text"
              name="contactNumber"
              value={formData.contactNumber}
              onChange={handleChange}
              placeholder="Enter Contact Number"
            />
          </div>

          <div className="edit-form-group">
            <label>Status</label>

            <select
              name="status"
              value={formData.status}
              onChange={handleChange}
            >
              <option value="ACTIVE">ACTIVE</option>

              <option value="INACTIVE">INACTIVE</option>

              <option value="MIGRATED">MIGRATED</option>
            </select>
          </div>
        </div>

        {/* FOOTER */}

        <div className="edit-household-footer">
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

export default EditHouseholdModal;
