import { useEffect, useState } from "react";
import {
  FiUser,
  FiMail,
  FiPhone,
  FiShield,
  FiEdit2,
  FiSave,
  FiX,
} from "react-icons/fi";

import Sidebar from "../../components/Common/Sidebar/Sidebar";
import { getUser, getRole, saveUser } from "../../utilis/storage";
import { updateMember } from "../../services/member";

import "./Profile.css";

function Profile() {
  const [user, setUser] = useState(null);
  const [role, setRole] = useState("");

  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    contactNumber: "",
    age: "",
    gender: "",
    relation: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const loggedInUser = getUser();
    const loggedInRole = getRole();

    setUser(loggedInUser);
    setRole(loggedInRole);

    if (loggedInUser && loggedInRole === "MEMBER") {
      setFormData({
        name: loggedInUser.name || "",
        contactNumber: loggedInUser.contactNumber || "",
        age: loggedInUser.age || "",
        gender: loggedInUser.gender || "",
        relation: loggedInUser.relation || "",
      });
    }
  }, []);

  const isAdmin = role === "ADMIN";

  const getInitials = () => {
    const name = user?.name || user?.email || "User";

    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .substring(0, 2)
      .toUpperCase();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleEdit = () => {
    setSuccess("");
    setError("");
    setEditing(true);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || "",
      contactNumber: user?.contactNumber || "",
      age: user?.age || "",
      gender: user?.gender || "",
      relation: user?.relation || "",
    });

    setError("");
    setSuccess("");
    setEditing(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!user?.id) {
      setError("Unable to identify logged-in member.");
      return;
    }

    if (!formData.name.trim()) {
      setError("Name is required.");
      return;
    }

    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const response = await updateMember(user.id, {
        name: formData.name.trim(),
        contactNumber: formData.contactNumber.trim(),
        age: formData.age,
        gender: formData.gender,
        relation: formData.relation,
      });

      const updatedMember = response.data;

      const updatedUser = {
        ...user,
        ...updatedMember,
        id: updatedMember._id || user.id,
      };

      saveUser(updatedUser);

      setUser(updatedUser);

      setFormData({
        name: updatedUser.name || "",
        contactNumber: updatedUser.contactNumber || "",
        age: updatedUser.age || "",
        gender: updatedUser.gender || "",
        relation: updatedUser.relation || "",
      });

      setSuccess("Profile updated successfully.");
      setEditing(false);
    } catch (error) {
      console.error("Error updating profile:", error);

      setError(error.response?.data?.message || "Unable to update profile.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="profile-layout">
      <aside className="profile-sidebar">
        <Sidebar />
      </aside>

      <main className="profile-main">
        <div className="profile-page">
          {/* HEADER */}

          <div className="profile-page-header">
            <div>
              <h1>Profile</h1>

              <p>View and manage your account information</p>
            </div>
          </div>

          {/* PROFILE CARD */}

          <div className="profile-card">
            {/* PROFILE HEADER */}

            <div className="profile-card-header">
              <div className="profile-avatar">{getInitials()}</div>

              <div className="profile-header-info">
                <h2>
                  {isAdmin
                    ? user?.email || "Administrator"
                    : user?.name || "Member"}
                </h2>

                <span className="profile-role">
                  <FiShield />

                  {isAdmin ? "Administrator" : "Village Member"}
                </span>
              </div>

              {!isAdmin && !editing && (
                <button className="profile-edit-btn" onClick={handleEdit}>
                  <FiEdit2 />
                  Edit Profile
                </button>
              )}
            </div>

            {/* MESSAGES */}

            {error && <div className="profile-message error">{error}</div>}

            {success && (
              <div className="profile-message success">{success}</div>
            )}

            {/* INFORMATION */}

            {!editing ? (
              <div className="profile-information">
                <div className="profile-information-item">
                  <div className="profile-information-icon">
                    <FiUser />
                  </div>

                  <div>
                    <span>Name</span>

                    <strong>
                      {isAdmin ? "Administrator" : user?.name || "—"}
                    </strong>
                  </div>
                </div>

                {isAdmin ? (
                  <div className="profile-information-item">
                    <div className="profile-information-icon">
                      <FiMail />
                    </div>

                    <div>
                      <span>Email</span>

                      <strong>{user?.email || "—"}</strong>
                    </div>
                  </div>
                ) : (
                  <div className="profile-information-item">
                    <div className="profile-information-icon">
                      <FiPhone />
                    </div>

                    <div>
                      <span>Contact Number</span>

                      <strong>{user?.contactNumber || "—"}</strong>
                    </div>
                  </div>
                )}

                {!isAdmin && (
                  <>
                    <div className="profile-information-item">
                      <div className="profile-information-icon">
                        <FiUser />
                      </div>

                      <div>
                        <span>Age</span>

                        <strong>{user?.age || "—"}</strong>
                      </div>
                    </div>

                    <div className="profile-information-item">
                      <div className="profile-information-icon">
                        <FiUser />
                      </div>

                      <div>
                        <span>Gender</span>

                        <strong>{user?.gender || "—"}</strong>
                      </div>
                    </div>

                    <div className="profile-information-item">
                      <div className="profile-information-icon">
                        <FiUser />
                      </div>

                      <div>
                        <span>Relation</span>

                        <strong>{user?.relation || "—"}</strong>
                      </div>
                    </div>
                  </>
                )}

                <div className="profile-information-item">
                  <div className="profile-information-icon">
                    <FiShield />
                  </div>

                  <div>
                    <span>Account Type</span>

                    <strong>{isAdmin ? "Administrator" : "Member"}</strong>
                  </div>
                </div>
              </div>
            ) : (
              /* EDIT FORM */

              <form className="profile-edit-form" onSubmit={handleSubmit}>
                <div className="profile-form-grid">
                  <div className="profile-form-group">
                    <label>Name</label>

                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Contact Number</label>

                    <input
                      type="text"
                      name="contactNumber"
                      value={formData.contactNumber}
                      onChange={handleChange}
                      placeholder="Enter contact number"
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Age</label>

                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleChange}
                      placeholder="Enter age"
                    />
                  </div>

                  <div className="profile-form-group">
                    <label>Gender</label>

                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >
                      <option value="">Select gender</option>

                      <option value="Male">Male</option>

                      <option value="Female">Female</option>

                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div className="profile-form-group">
                    <label>Relation</label>

                    <input
                      type="text"
                      name="relation"
                      value={formData.relation}
                      onChange={handleChange}
                      placeholder="Enter relation"
                    />
                  </div>
                </div>

                <div className="profile-form-actions">
                  <button
                    type="button"
                    className="profile-cancel-btn"
                    onClick={handleCancel}
                    disabled={loading}
                  >
                    <FiX />
                    Cancel
                  </button>

                  <button
                    type="submit"
                    className="profile-save-btn"
                    disabled={loading}
                  >
                    <FiSave />

                    {loading ? "Saving..." : "Save Changes"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default Profile;
