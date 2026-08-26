import { useEffect, useState } from "react";
import {
  FiHome,
  FiMapPin,
  FiUsers,
  FiUser,
  FiPhone,
  FiRefreshCw,
} from "react-icons/fi";

import Sidebar from "../../components/Common/Sidebar/Sidebar";
import { getMyHousehold } from "../../services/household";

import "./MyHousehold.css";

function MyHousehold() {
  const [household, setHousehold] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchHousehold();
  }, []);

  const fetchHousehold = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyHousehold();

      setHousehold(response.data);
    } catch (error) {
      console.error("Error fetching household:", error);

      setError(
        error.response?.data?.message ||
          "Unable to load household information.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="my-household-layout">
      {/* SIDEBAR */}

      <aside className="my-household-sidebar">
        <Sidebar />
      </aside>

      {/* MAIN */}

      <main className="my-household-main">
        <div className="my-household-page">
          {/* HEADER */}

          <div className="my-household-page-header">
            <div>
              <h1>My Household</h1>

              <p>View your household information and members.</p>
            </div>
          </div>

          {/* LOADING */}

          {loading && (
            <div className="my-household-state">
              <FiHome />

              <h3>Loading household...</h3>

              <p>Please wait while household information is loaded.</p>
            </div>
          )}

          {/* ERROR */}

          {!loading && error && (
            <div className="my-household-state error">
              <FiHome />

              <h3>Unable to load household</h3>

              <p>{error}</p>

              <button onClick={fetchHousehold}>
                <FiRefreshCw />
                Try Again
              </button>
            </div>
          )}

          {/* CONTENT */}

          {!loading && !error && household && (
            <>
              {/* SUMMARY */}

              <div className="my-household-summary-grid">
                <div className="my-household-summary-card">
                  <div className="my-household-summary-icon home">
                    <FiHome />
                  </div>

                  <div>
                    <h2>{household.houseNumber || "—"}</h2>

                    <p>House Number</p>
                  </div>
                </div>

                <div className="my-household-summary-card">
                  <div className="my-household-summary-icon ward">
                    <FiMapPin />
                  </div>

                  <div>
                    <h2>{household.ward?.name || "—"}</h2>

                    <p>Ward</p>
                  </div>
                </div>

                <div className="my-household-summary-card">
                  <div className="my-household-summary-icon members">
                    <FiUsers />
                  </div>

                  <div>
                    <h2>{household.members?.length || 0}</h2>

                    <p>Family Members</p>
                  </div>
                </div>

                <div className="my-household-summary-card">
                  <div className="my-household-summary-icon head">
                    <FiUser />
                  </div>

                  <div>
                    <h2>{household.headMemberId?.name || "—"}</h2>

                    <p>Household Head</p>
                  </div>
                </div>
              </div>

              {/* HOUSEHOLD INFORMATION */}

              <div className="my-household-content-grid">
                <div className="my-household-info-card">
                  <div className="my-household-card-header">
                    <div className="my-household-card-icon">
                      <FiHome />
                    </div>

                    <div>
                      <h2>Household Information</h2>

                      <p>Basic information about your household</p>
                    </div>
                  </div>

                  <div className="my-household-info-list">
                    <div className="my-household-info-item">
                      <span>House Number</span>

                      <strong>{household.houseNumber || "—"}</strong>
                    </div>

                    <div className="my-household-info-item">
                      <span>Address</span>

                      <strong>{household.address || "—"}</strong>
                    </div>

                    <div className="my-household-info-item">
                      <span>Ward</span>

                      <strong>{household.ward?.name || "—"}</strong>
                    </div>

                    <div className="my-household-info-item">
                      <span>Ward Code</span>

                      <strong>{household.ward?.code || "—"}</strong>
                    </div>

                    <div className="my-household-info-item">
                      <span>Contact Number</span>

                      <strong>{household.contactNumber || "—"}</strong>
                    </div>

                    <div className="my-household-info-item">
                      <span>Status</span>

                      <strong>{household.status || "—"}</strong>
                    </div>
                  </div>
                </div>

                {/* HOUSEHOLD HEAD */}

                <div className="my-household-head-card">
                  <div className="my-household-card-header">
                    <div className="my-household-card-icon">
                      <FiUser />
                    </div>

                    <div>
                      <h2>Household Head</h2>

                      <p>Primary member of the household</p>
                    </div>
                  </div>

                  {household.headMemberId ? (
                    <div className="my-household-head-info">
                      <div className="my-household-head-avatar">
                        {household.headMemberId.name
                          ?.split(" ")
                          .map((word) => word[0])
                          .join("")
                          .substring(0, 2)
                          .toUpperCase()}
                      </div>

                      <div>
                        <h3>{household.headMemberId.name}</h3>

                        <p>
                          {household.headMemberId.relation || "Household Head"}
                        </p>

                        <span>
                          <FiPhone />

                          {household.headMemberId.contactNumber ||
                            "Not provided"}
                        </span>
                      </div>
                    </div>
                  ) : (
                    <p className="my-household-no-data">
                      Household head information is not available.
                    </p>
                  )}
                </div>
              </div>

              {/* MEMBERS PREVIEW */}

              <div className="my-household-members-card">
                <div className="my-household-card-header">
                  <div className="my-household-card-icon">
                    <FiUsers />
                  </div>

                  <div>
                    <h2>Family Members</h2>

                    <p>Members currently assigned to your household</p>
                  </div>
                </div>

                <div className="my-household-members-list">
                  {household.members?.length > 0 ? (
                    household.members.map((member) => (
                      <div className="my-household-member-row" key={member._id}>
                        <div className="my-household-member-avatar">
                          {member.name
                            ?.split(" ")
                            .map((word) => word[0])
                            .join("")
                            .substring(0, 2)
                            .toUpperCase()}
                        </div>

                        <div className="my-household-member-info">
                          <h3>{member.name}</h3>

                          <p>{member.relation || "Family Member"}</p>
                        </div>

                        <div className="my-household-member-age">
                          {member.age ? `${member.age} years` : "—"}
                        </div>

                        {member.isHead && (
                          <span className="my-household-head-badge">
                            Household Head
                          </span>
                        )}
                      </div>
                    ))
                  ) : (
                    <div className="my-household-no-members">
                      <FiUsers />

                      <p>No family members found.</p>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default MyHousehold;
