import { useEffect, useState } from "react";
import "./Wards.css";

import {
  FiSearch,
  FiMapPin,
  FiHome,
  FiUsers,
  FiMoreVertical,
  FiEye,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";

import Sidebar from "../../components/Common/Sidebar/Sidebar";
import { getWardAnalytics, deleteWard } from "../../services/ward";
import AddWardModal from "../../components/Ward/AddWardModal/AddWardModal";
import EditWardModal from "../../components/Ward/EditWardModal/EditWardModal";
import WardDetailsModal from "../../components/Ward/WardDetailsModal/WardDetailsModal";

function Ward() {
  const [wards, setWards] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [openMenu, setOpenMenu] = useState(null);
  const [openModal, setOpenModal] = useState(false);
  const [editWard, setEditWard] = useState(null);
  const [selectedWard, setSelectedWard] = useState(null);
  const [wardFilter, setWardFilter] = useState("ALL");
  useEffect(() => {
    fetchWards();
  }, []);

  // =========================
  // FETCH WARDS
  // =========================

  const fetchWards = async () => {
    try {
      setError("");

      const response = await getWardAnalytics();

      console.log("WARD ANALYTICS:", response.data);

      setWards(response.data?.wardAnalytics || []);
    } catch (error) {
      console.error("Error fetching wards:", error);

      setError(error.response?.data?.message || "Unable to load wards.");
    } finally {
      setLoading(false);
    }
  };

  // =========================
  // SEARCH
  // =========================

  const filteredWards = wards.filter((ward) => {
    const value = search.toLowerCase().trim();

    return (
      ward.wardName?.toLowerCase().includes(value) ||
      ward.wardCode?.toLowerCase().includes(value)
    );
  });

  // =========================
  // SUMMARY
  // =========================

  const totalWards = wards.length;

  const totalHouseholds = wards.reduce(
    (total, ward) => total + (ward.households || 0),
    0,
  );

  const totalPopulation = wards.reduce(
    (total, ward) => total + (ward.population || 0),
    0,
  );

  // =========================
  // ACTIONS
  // =========================

  const handleView = (ward) => {
    setOpenMenu(null);
    setSelectedWard(ward);
  };

  const handleEdit = (ward) => {
    setOpenMenu(null);
    setEditWard(ward);
  };

  const handleDelete = async (ward) => {
    setOpenMenu(null);

    const confirmed = window.confirm(
      `Are you sure you want to delete ${ward.wardName}?`,
    );

    if (!confirmed) {
      return;
    }

    try {
      await deleteWard(ward._id);

      alert("Ward deleted successfully.");

      await fetchWards();
    } catch (error) {
      console.error("Error deleting ward:", error);

      alert(error.response?.data?.message || "Failed to delete ward.");
    }
  };
  // =========================
  // RENDER
  // =========================

  return (
    <div className="wards-layout">
      {/* SIDEBAR */}

      <aside className="wards-sidebar">
        <Sidebar />
      </aside>

      {/* MAIN CONTENT */}

      <main className="wards-main">
        <div className="wards-page">
          {/* HEADER */}

          <div className="wards-page-header">
            <div>
              <h1>Wards</h1>

              <p>Manage village wards and their information</p>
            </div>

            <button className="add-ward-btn" onClick={() => setOpenModal(true)}>
              + Add Ward
            </button>
          </div>

          {/* KPI CARDS */}

          <div className="ward-summary-grid">
            <div className="ward-summary-card total">
              <div className="ward-summary-icon">
                <FiMapPin />
              </div>

              <div>
                <h2>{totalWards}</h2>
                <p>Total Wards</p>
              </div>
            </div>

            <div className="ward-summary-card households">
              <div className="ward-summary-icon">
                <FiHome />
              </div>

              <div>
                <h2>{totalHouseholds}</h2>
                <p>Total Households</p>
              </div>
            </div>

            <div className="ward-summary-card population">
              <div className="ward-summary-icon">
                <FiUsers />
              </div>

              <div>
                <h2>{totalPopulation}</h2>
                <p>Total Population</p>
              </div>
            </div>
          </div>

          {/* SEARCH */}

          <div className="wards-toolbar">
            <div className="ward-search-box">
              <FiSearch className="ward-search-icon" />

              <input
                type="text"
                placeholder="Search by Ward Name or Code..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {search && (
              <button
                className="clear-ward-search"
                onClick={() => setSearch("")}
              >
                Clear
              </button>
            )}
          </div>

          {/* WARD LIST */}

          <div className="wards-list">
            {/* LOADING */}

            {loading && (
              <div className="wards-empty">
                <div className="wards-empty-icon">
                  <FiMapPin />
                </div>

                <h3>Loading wards...</h3>

                <p>Please wait while ward information is loaded.</p>
              </div>
            )}

            {/* ERROR */}

            {!loading && error && (
              <div className="wards-empty">
                <div className="wards-empty-icon error">
                  <FiMapPin />
                </div>

                <h3>Unable to load wards</h3>

                <p>{error}</p>

                <button
                  className="retry-ward-btn"
                  onClick={() => {
                    setLoading(true);
                    fetchWards();
                  }}
                >
                  Try Again
                </button>
              </div>
            )}

            {/* EMPTY */}

            {!loading && !error && filteredWards.length === 0 && (
              <div className="wards-empty">
                <div className="wards-empty-icon">
                  <FiMapPin />
                </div>

                <h3>{search ? "No wards found" : "No wards available"}</h3>

                <p>
                  {search
                    ? "Try changing your search."
                    : "Add a ward to get started."}
                </p>
              </div>
            )}

            {/* WARDS */}

            {!loading &&
              !error &&
              filteredWards.map((ward) => (
                <div className="ward-card" key={ward._id}>
                  {/* ICON */}

                  <div className="ward-card-icon">
                    <FiMapPin />
                  </div>

                  {/* INFORMATION */}

                  <div className="ward-main-info">
                    <h3>{ward.wardName}</h3>

                    <div className="ward-code">
                      Code: {ward.wardCode || "—"}
                    </div>

                    <p>{ward.description || "No description provided"}</p>
                  </div>

                  {/* HOUSEHOLDS */}

                  <div className="ward-stat">
                    <FiHome />

                    <div>
                      <strong>{ward.households || 0}</strong>

                      <span>Households</span>
                    </div>
                  </div>

                  {/* POPULATION */}

                  <div className="ward-stat">
                    <FiUsers />

                    <div>
                      <strong>{ward.population || 0}</strong>

                      <span>Members</span>
                    </div>
                  </div>

                  {/* ACTION */}

                  <div className="ward-action-container">
                    <button
                      className="ward-action-btn"
                      onClick={(e) => {
                        e.stopPropagation();

                        setOpenMenu(openMenu === ward._id ? null : ward._id);
                      }}
                    >
                      <FiMoreVertical />
                    </button>

                    {openMenu === ward._id && (
                      <div className="ward-action-menu">
                        <button onClick={() => handleView(ward)}>
                          <FiEye />
                          View
                        </button>

                        <button onClick={() => handleEdit(ward)}>
                          <FiEdit2 />
                          Edit
                        </button>

                        <button
                          className="delete-ward-action"
                          onClick={() => handleDelete(ward)}
                        >
                          <FiTrash2 />
                          Delete
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
          </div>

          {/* FOOTER */}

          {!loading && !error && (
            <div className="wards-pagination">
              <span>
                Showing {filteredWards.length} of {wards.length} Wards
              </span>

              {search && (
                <span className="ward-filter-text">Search applied</span>
              )}
            </div>
          )}
        </div>
        <AddWardModal
          open={openModal}
          onClose={() => setOpenModal(false)}
          refreshWards={fetchWards}
        />
        <EditWardModal
          open={!!editWard}
          ward={editWard}
          onClose={() => setEditWard(null)}
          refreshWards={fetchWards}
        />
        <WardDetailsModal
          open={!!selectedWard}
          ward={selectedWard}
          onClose={() => setSelectedWard(null)}
        />
      </main>
    </div>
  );
}

export default Ward;
