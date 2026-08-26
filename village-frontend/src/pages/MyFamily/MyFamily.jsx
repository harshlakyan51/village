import { useEffect, useState } from "react";
import { FiUsers, FiUser, FiHome, FiRefreshCw } from "react-icons/fi";

import Sidebar from "../../components/Common/Sidebar/Sidebar";
import { getMyFamily } from "../../services/member";

import "./MyFamily.css";

function MyFamily() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchFamily();
  }, []);

  const fetchFamily = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await getMyFamily();

      setMembers(response.data || []);
    } catch (error) {
      console.error("Error fetching family:", error);

      setError(
        error.response?.data?.message || "Unable to load family members.",
      );
    } finally {
      setLoading(false);
    }
  };

  const totalMembers = members.length;

  const maleMembers = members.filter(
    (member) => member.gender === "Male",
  ).length;

  const femaleMembers = members.filter(
    (member) => member.gender === "Female",
  ).length;

  const householdHead = members.find((member) => member.isHead);

  if (loading) {
    return (
      <div className="my-family-layout">
        <aside className="my-family-sidebar">
          <Sidebar />
        </aside>

        <main className="my-family-main">
          <div className="my-family-loading">Loading family members...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="my-family-layout">
      {/* SIDEBAR */}

      <aside className="my-family-sidebar">
        <Sidebar />
      </aside>

      {/* MAIN */}

      <main className="my-family-main">
        <div className="my-family-page">
          {/* HEADER */}

          <div className="my-family-page-header">
            <div>
              <h1>My Family</h1>

              <p>View the members of your household.</p>
            </div>
          </div>

          {/* ERROR */}

          {error && (
            <div className="my-family-error">
              <h3>Unable to load family</h3>

              <p>{error}</p>

              <button onClick={fetchFamily}>
                <FiRefreshCw />
                Try Again
              </button>
            </div>
          )}

          {!error && (
            <>
              {/* SUMMARY */}

              <div className="my-family-summary-grid">
                <div className="my-family-summary-card total">
                  <div className="my-family-summary-icon">
                    <FiUsers />
                  </div>

                  <div>
                    <h2>{totalMembers}</h2>
                    <p>Total Members</p>
                  </div>
                </div>

                <div className="my-family-summary-card male">
                  <div className="my-family-summary-icon">
                    <FiUser />
                  </div>

                  <div>
                    <h2>{maleMembers}</h2>
                    <p>Male Members</p>
                  </div>
                </div>

                <div className="my-family-summary-card female">
                  <div className="my-family-summary-icon">
                    <FiUser />
                  </div>

                  <div>
                    <h2>{femaleMembers}</h2>
                    <p>Female Members</p>
                  </div>
                </div>

                <div className="my-family-summary-card head">
                  <div className="my-family-summary-icon">
                    <FiHome />
                  </div>

                  <div>
                    <h2>{householdHead?.name || "—"}</h2>

                    <p>Household Head</p>
                  </div>
                </div>
              </div>

              {/* FAMILY TABLE */}

              <div className="my-family-table-container">
                <table className="my-family-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Age</th>
                      <th>Gender</th>
                      <th>Contact Number</th>
                      <th>Relation</th>
                      <th>Ward</th>
                      <th>Head</th>
                    </tr>
                  </thead>

                  <tbody>
                    {members.map((member) => {
                      const initials = member.name
                        ?.split(" ")
                        .map((word) => word[0])
                        .join("")
                        .substring(0, 2)
                        .toUpperCase();

                      return (
                        <tr key={member._id}>
                          {/* NAME */}

                          <td>
                            <div className="my-family-name-cell">
                              <div className="my-family-avatar">{initials}</div>

                              <span>{member.name}</span>
                            </div>
                          </td>

                          {/* AGE */}

                          <td>{member.age || "—"}</td>

                          {/* GENDER */}

                          <td>
                            <span
                              className={`my-family-gender-badge ${member.gender?.toLowerCase()}`}
                            >
                              {member.gender || "—"}
                            </span>
                          </td>

                          {/* CONTACT */}

                          <td>{member.contactNumber || "Not Provided"}</td>

                          {/* RELATION */}

                          <td>{member.relation || "Not Provided"}</td>

                          {/* WARD */}

                          <td>{member.ward?.name || "No Ward"}</td>

                          {/* HEAD */}

                          <td>
                            <span
                              className={
                                member.isHead
                                  ? "my-family-head-badge yes"
                                  : "my-family-head-badge no"
                              }
                            >
                              {member.isHead ? "Yes" : "No"}
                            </span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {members.length === 0 && (
                  <div className="my-family-empty">
                    <FiUsers />

                    <h3>No family members found</h3>

                    <p>
                      No active members are currently assigned to your
                      household.
                    </p>
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </main>
    </div>
  );
}

export default MyFamily;
