import { useEffect, useMemo, useState } from "react";
import "./Members.css";
import ViewMemberModal from "../../components/members/ViewMemberModal/ViewMemberModal";
import {
  FiUsers,
  FiUser,
  FiHome,
  FiSearch,
  FiRefreshCw,
  FiMoreVertical,
} from "react-icons/fi";
import Sidebar from "../../components/Common/Sidebar/Sidebar";
import { getMembers, deleteMember } from "../../services/member";
import AddMemberModal from "../../components/members/AddMemberModal/AddMemberModal";
import EditMemberModal from "../../components/members/EditMemberModal/EditMemberModal";

function Members() {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openModal, setOpenModal] = useState(false);
  const [search, setSearch] = useState("");
  const [wardFilter, setWardFilter] = useState("ALL");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [householdFilter, setHouseholdFilter] = useState("ALL");
  const [openMenu, setOpenMenu] = useState(null);
  const [selectedMember, setSelectedMember] = useState(null);
  const [viewModal, setViewModal] = useState(false);
  const [editModal, setEditModal] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const membersPerPage = 8;

  useEffect(() => {
    setCurrentPage(1);
  }, [search, statusFilter, householdFilter]);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const response = await getMembers();
      setMembers(response.data.data || []);
    } catch (error) {
      console.error("Error fetching members:", error);
      setMembers([]);
    } finally {
      setLoading(false);
    }
  };

  // FILTER MEMBERS

  const filteredMembers = useMemo(() => {
    return members.filter((member) => {
      const searchText = search.toLowerCase().trim();

      const matchesSearch =
        !searchText ||
        member.name?.toLowerCase().includes(searchText) ||
        member.contactNumber?.toString().toLowerCase().includes(searchText) ||
        member.relation?.toLowerCase().includes(searchText);

      const matchesWard =
        wardFilter === "ALL" || member.ward?._id === wardFilter;

      const matchesStatus =
        statusFilter === "ALL" ||
        (statusFilter === "ACTIVE"
          ? member.isActive === true
          : member.isActive === false);

      const matchesHousehold =
        householdFilter === "ALL" ||
        (householdFilter === "ASSIGNED"
          ? !!member.householdId
          : !member.householdId);

      return matchesSearch && matchesWard && matchesStatus && matchesHousehold;
    });
  }, [members, search, wardFilter, statusFilter, householdFilter]);

  const totalPages = Math.ceil(filteredMembers.length / membersPerPage);

  const startIndex = (currentPage - 1) * membersPerPage;

  const paginatedMembers = filteredMembers.slice(
    startIndex,
    startIndex + membersPerPage,
  );

  // SUMMARY

  const totalMembers = members.length;

  const maleMembers = members.filter(
    (member) => member.gender === "Male",
  ).length;

  const femaleMembers = members.filter(
    (member) => member.gender === "Female",
  ).length;

  const unassignedMembers = members.filter(
    (member) => !member.householdId,
  ).length;

  // CLEAR FILTERS

  const clearFilters = () => {
    setSearch("");
    setWardFilter("ALL");
    setStatusFilter("ALL");
    setHouseholdFilter("ALL");
  };
  const handleDeactivate = async (member) => {
    const confirmed = window.confirm(
      `Are you sure you want to deactivate ${member.name}?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteMember(member._id);

      alert("Member deactivated successfully.");

      setOpenMenu(null);

      await fetchMembers();
    } catch (error) {
      console.error("Deactivate member error:", error.response?.data || error);

      alert(error.response?.data?.message || "Failed to deactivate member.");
    }
  };
  // LOADING

  if (loading) {
    return <div className="members-loading">Loading members...</div>;
  }

  return (
    <div className="members-layout">
      {/* Sidebar */}
      <aside className="members-sidebar">
        <Sidebar />
      </aside>
      <div className="members-page">
        {/* PAGE HEADER */}

        <div className="members-page-header">
          <div>
            <h1>Members</h1>

            <p>Manage all members in the village.</p>
          </div>

          <button className="add-member-btn" onClick={() => setOpenModal(true)}>
            + Add Member
          </button>
        </div>

        {/* SUMMARY CARDS */}

        <div className="member-summary-grid">
          <div className="member-summary-card total">
            <div className="summary-icon">
              <FiUsers />
            </div>

            <div>
              <h2>{totalMembers}</h2>
              <p>Total Members</p>
            </div>
          </div>

          <div className="member-summary-card male">
            <div className="summary-icon">
              <FiUser />
            </div>

            <div>
              <h2>{maleMembers}</h2>
              <p>Male Members</p>
            </div>
          </div>

          <div className="member-summary-card female">
            <div className="summary-icon">
              <FiUser />
            </div>

            <div>
              <h2>{femaleMembers}</h2>
              <p>Female Members</p>
            </div>
          </div>

          <div className="member-summary-card unassigned">
            <div className="summary-icon">
              <FiHome />
            </div>

            <div>
              <h2>{unassignedMembers}</h2>
              <p>Unassigned Members</p>
            </div>
          </div>
        </div>

        {/* TOOLBAR */}

        <div className="members-toolbar">
          <div className="member-search-box">
            <FiSearch className="member-search-icon" />

            <input
              type="text"
              placeholder="Search by name, contact or relation..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <select
            value={wardFilter}
            onChange={(e) => setWardFilter(e.target.value)}
            className="member-filter-select"
          >
            <option value="ALL">All Wards</option>

            {[
              ...new Map(
                members
                  .filter((member) => member.ward)
                  .map((member) => [member.ward._id, member.ward]),
              ).values(),
            ].map((ward) => (
              <option key={ward._id} value={ward._id}>
                {ward.name}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="member-filter-select"
          >
            <option value="ALL">All Status</option>

            <option value="ACTIVE">Active</option>

            <option value="INACTIVE">Inactive</option>
          </select>

          <select
            value={householdFilter}
            onChange={(e) => setHouseholdFilter(e.target.value)}
            className="member-filter-select"
          >
            <option value="ALL">All Household</option>

            <option value="ASSIGNED">Assigned</option>

            <option value="UNASSIGNED">Not Assigned</option>
          </select>

          <button className="clear-filters-btn" onClick={clearFilters}>
            <FiRefreshCw />
            Clear Filters
          </button>
        </div>

        {/* MEMBERS TABLE */}

        <div className="members-table-container">
          <table className="members-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Age</th>
                <th>Gender</th>
                <th>Contact Number</th>
                <th>Relation</th>
                <th>Ward</th>
                <th>Household</th>
                <th>Head</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {paginatedMembers.map((member, memberIndex) => {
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
                      <div className="member-name-cell">
                        <div className="member-avatar">{initials}</div>

                        <span>{member.name}</span>
                      </div>
                    </td>

                    {/* AGE */}

                    <td>{member.age}</td>

                    {/* GENDER */}

                    <td>
                      <span
                        className={`gender-badge ${member.gender?.toLowerCase()}`}
                      >
                        {member.gender}
                      </span>
                    </td>

                    {/* CONTACT */}

                    <td>{member.contactNumber || "Not Provided"}</td>

                    {/* RELATION */}

                    <td>{member.relation || "Not Provided"}</td>

                    {/* WARD */}

                    <td>{member.ward?.name || "No Ward"}</td>

                    {/* HOUSEHOLD */}

                    <td>
                      {member.householdId ? (
                        <span className="household-link">
                          {member.householdId.houseNumber || "Assigned"}
                        </span>
                      ) : (
                        <span className="not-assigned">Not Assigned</span>
                      )}
                    </td>

                    {/* HEAD */}

                    <td>
                      <span
                        className={
                          member.isHead ? "head-badge yes" : "head-badge no"
                        }
                      >
                        {member.isHead ? "Yes" : "No"}
                      </span>
                    </td>

                    {/* STATUS */}

                    <td>
                      <span
                        className={
                          member.isActive
                            ? "member-status active"
                            : "member-status inactive"
                        }
                      >
                        {member.isActive ? "ACTIVE" : "INACTIVE"}
                      </span>
                    </td>

                    {/* ACTIONS */}

                    <td>
                      <div className="member-action-container">
                        <button
                          className="member-action-btn"
                          onClick={() =>
                            setOpenMenu(
                              openMenu === member._id ? null : member._id,
                            )
                          }
                        >
                          ⋮
                        </button>

                        {openMenu === member._id && (
                          <div
                            className={`member-action-menu ${
                              memberIndex >= filteredMembers.length - 2
                                ? "action-menu-up"
                                : ""
                            }`}
                          >
                            <button
                              onClick={() => {
                                setSelectedMember(member);
                                setViewModal(true);
                                setOpenMenu(null);
                              }}
                            >
                              View
                            </button>

                            <button
                              onClick={() => {
                                setSelectedMember(member);
                                setEditModal(true);
                                setOpenMenu(null);
                              }}
                            >
                              Edit
                            </button>

                            <button
                              className="delete-member-action"
                              onClick={() => handleDeactivate(member)}
                            >
                              Deactivate
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>

          {filteredMembers.length === 0 && (
            <div className="members-empty">
              <FiUsers />

              <h3>No members found</h3>

              <p>Try changing your search or filters.</p>
            </div>
          )}
        </div>

        {/* PAGINATION */}

        <div className="members-pagination">
          <div className="pagination-info">
            Showing {filteredMembers.length === 0 ? 0 : startIndex + 1}-
            {Math.min(startIndex + membersPerPage, filteredMembers.length)} of{" "}
            {filteredMembers.length} Members
          </div>

          <div className="pagination-controls">
            <button
              disabled={currentPage === 1}
              onClick={() => setCurrentPage((prev) => prev - 1)}
            >
              Previous
            </button>

            {Array.from({ length: totalPages }, (_, index) => index + 1).map(
              (page) => (
                <button
                  key={page}
                  className={currentPage === page ? "active" : ""}
                  onClick={() => setCurrentPage(page)}
                >
                  {page}
                </button>
              ),
            )}

            <button
              disabled={currentPage === totalPages || totalPages === 0}
              onClick={() => setCurrentPage((prev) => prev + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </div>
      <AddMemberModal
        open={openModal}
        onClose={() => setOpenModal(false)}
        refreshMembers={fetchMembers}
      />
      <EditMemberModal
        open={editModal}
        onClose={() => {
          setEditModal(false);
          setSelectedMember(null);
        }}
        member={selectedMember}
        refreshMembers={fetchMembers}
      />
      <ViewMemberModal
        open={viewModal}
        onClose={() => {
          setViewModal(false);
          setSelectedMember(null);
        }}
        member={selectedMember}
      />
    </div>
  );
}

export default Members;
