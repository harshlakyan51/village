import "./AddHouseholdModal..css";
import { useEffect, useState } from "react";

import { getWards } from "../../../services/ward";
import { createHousehold } from "../../../services/household";
import { getUnassignedMembers } from "../../../services/member";

function AddHouseholdModal({ open, onClose, refreshHouseholds }) {
  const [wards, setWards] = useState([]);
  const [members, setMembers] = useState([]);

  const [formData, setFormData] = useState({
    houseNumber: "",
    address: "",
    ward: "",
    headMemberId: "",
    members: [],
    contactNumber: "",
    status: "ACTIVE",
  });

  // =========================
  // Fetch wards
  // =========================

  useEffect(() => {
    if (open) {
      fetchWards();
    }
  }, [open]);

  const fetchWards = async () => {
    try {
      const response = await getWards();
      setWards(response.data);
    } catch (error) {
      console.error("Error fetching wards:", error);
    }
  };

  // =========================
  // Fetch unassigned members
  // =========================

  const fetchMembers = async (wardId) => {
    try {
      console.log("Fetching unassigned members for ward:", wardId);

      const response = await getUnassignedMembers(wardId);

      console.log("Unassigned members response:", response);

      setMembers(response.data || []);
    } catch (error) {
      console.error("Error fetching unassigned members:", error);
      setMembers([]);
    }
  };

  // =========================
  // Handle input changes
  // =========================

  const handleChange = async (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Ward changed
    if (name === "ward") {
      setFormData((prev) => ({
        ...prev,
        ward: value,
        headMemberId: "",
        members: [],
      }));

      if (value) {
        await fetchMembers(value);
      } else {
        setMembers([]);
      }
    }

    // Head member changed
    if (name === "headMemberId") {
      setFormData((prev) => ({
        ...prev,
        headMemberId: value,
        members: value ? [value] : [],
      }));
    }
  };

  // =========================
  // Submit
  // =========================

  const handleSubmit = async () => {
    console.log("FORM DATA:", formData);

    if (!formData.houseNumber.trim()) {
      alert("House Number is required");
      return;
    }

    if (!formData.address.trim()) {
      alert("Address is required");
      return;
    }

    if (!formData.ward) {
      alert("Please select a Ward");
      return;
    }

    if (!formData.headMemberId) {
      alert("Please select a Head Member");
      return;
    }

    if (!formData.members || formData.members.length === 0) {
      alert("Please select at least one Member");
      return;
    }

    const payload = {
      houseNumber: formData.houseNumber.trim(),
      address: formData.address.trim(),
      ward: formData.ward,
      headMemberId: formData.headMemberId,
      members: formData.members,
      contactNumber: formData.contactNumber.trim(),
    };

    console.log("CREATE HOUSEHOLD PAYLOAD:", payload);

    try {
      const response = await createHousehold(payload);

      console.log("CREATE HOUSEHOLD RESPONSE:", response);

      alert("Household added successfully");

      if (refreshHouseholds) {
        await refreshHouseholds();
      }

      setFormData({
        houseNumber: "",
        address: "",
        ward: "",
        headMemberId: "",
        members: [],
        contactNumber: "",
        status: "ACTIVE",
      });

      setMembers([]);

      onClose();
    } catch (error) {
      console.error("CREATE HOUSEHOLD ERROR:", error.response?.data || error);

      alert(error.response?.data?.message || "Failed to add household");
    }
  };

  // =========================
  // Close modal
  // =========================

  const handleClose = () => {
    setFormData({
      houseNumber: "",
      address: "",
      ward: "",
      headMemberId: "",
      members: [],
      contactNumber: "",
      status: "ACTIVE",
    });

    setMembers([]);

    onClose();
  };

  if (!open) {
    return null;
  }

  return (
    <div className="modal-overlay">
      <div className="modal-container">
        {/* Header */}
        <div className="modal-header">
          <h2>Add Household</h2>

          <button className="close-btn" onClick={handleClose}>
            ×
          </button>
        </div>

        {/* Body */}
        <div className="modal-body">
          {/* House Number */}
          <div className="form-group">
            <label>House Number *</label>

            <input
              type="text"
              name="houseNumber"
              value={formData.houseNumber}
              onChange={handleChange}
              placeholder="Enter House Number"
            />
          </div>

          {/* Address */}
          <div className="form-group">
            <label>Address *</label>

            <textarea
              rows={3}
              name="address"
              value={formData.address}
              onChange={handleChange}
              placeholder="Enter Address"
            />
          </div>

          {/* Ward */}
          <div className="form-group">
            <label>Ward *</label>

            <select name="ward" value={formData.ward} onChange={handleChange}>
              <option value="">Select Ward</option>

              {wards.map((ward) => (
                <option key={ward._id} value={ward._id}>
                  {ward.name}
                </option>
              ))}
            </select>
          </div>

          {/* Head Member */}
          <div className="form-group">
            <label>Head Member *</label>

            <select
              name="headMemberId"
              value={formData.headMemberId}
              onChange={handleChange}
              disabled={!formData.ward}
            >
              <option value="">
                {!formData.ward ? "Select Ward First" : "Select Head Member"}
              </option>

              {members
                .filter(
                  (member) =>
                    member.age >= 18 && !member.isHead && !member.householdId,
                )
                .map((member) => (
                  <option key={member._id} value={member._id}>
                    {member.name} ({member.age})
                  </option>
                ))}
            </select>
          </div>
          <div className="form-group">
            <label>Members *</label>

            {!formData.ward && (
              <div className="member-empty">Select a ward first.</div>
            )}

            {formData.ward && members.length === 0 && (
              <div className="member-empty">
                No unassigned members available in this ward.
              </div>
            )}

            {formData.ward && members.length > 0 && (
              <div className="members-list">
                {members.map((member) => {
                  const isHead = member._id === formData.headMemberId;

                  const isSelected = formData.members.includes(member._id);

                  return (
                    <label key={member._id} className="member-option">
                      <input
                        type="checkbox"
                        checked={isSelected}
                        disabled={isHead}
                        onChange={() => {
                          setFormData((prev) => ({
                            ...prev,
                            members: isSelected
                              ? prev.members.filter((id) => id !== member._id)
                              : [...prev.members, member._id],
                          }));
                        }}
                      />

                      <span>
                        {member.name} ({member.age})
                      </span>

                      {isHead && <small>Head</small>}
                    </label>
                  );
                })}
              </div>
            )}
          </div>
          {/* Status */}
          <div className="form-group">
            <label>Status *</label>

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

        {/* Footer */}
        <div className="modal-footer">
          <button className="cancel-btn" onClick={handleClose}>
            Cancel
          </button>

          <button className="save-btn" onClick={handleSubmit}>
            Add Household
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddHouseholdModal;
