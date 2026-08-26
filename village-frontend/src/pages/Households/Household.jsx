import { useEffect, useState } from "react";
import "./Households.css";

import {
  FiSearch,
  FiHome,
  FiCheckCircle,
  FiUsers,
  FiAlertCircle,
} from "react-icons/fi";
import HouseholdCard from "../../components/Households/HouseholdCard/HouseholdCard";
import AddHouseholdModal from "../../components/Households/AddHouseholdModal/AddHouseholdModal";
import Sidebar from "../../components/Common/Sidebar/Sidebar";
import HouseholdDetailsModal from "../../components/Households/HouseholdDetailsModal/HouseholdDetailsModal";
import EditHouseholdModal from "../../components/Households/EditHouseholdModal/EditHouseholdModal";
import { getHouseholds, deleteHousehold } from "../../services/household";
import { getWards } from "../../services/ward";
function Households() {
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [wardFilter, setWardFilter] = useState("ALL");

  const [households, setHouseholds] = useState([]);

  const [loading, setLoading] = useState(true);

  const [search, setSearch] = useState("");

  const [openModal, setOpenModal] = useState(false);
  const [openMenu, setOpenMenu] = useState(null);
  const [selectedHousehold, setSelectedHousehold] = useState(null);
  const [editHousehold, setEditHousehold] = useState(null);
  const [wards, setWards] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const householdsPerPage = 5;

  const handleView = (household) => {
    setSelectedHousehold(household);
    setOpenMenu(null);
  };
  useEffect(() => {
    fetchHouseholds();
    fetchWards();
  }, []);
  useEffect(() => {
    setCurrentPage(1);
  }, [search, wardFilter, statusFilter]);

  const fetchHouseholds = async () => {
    try {
      const response = await getHouseholds();

      console.log("HOUSEHOLDS:", response.data);

      setHouseholds(response.data);
    } catch (error) {
      console.error("Error fetching households:", error);
    } finally {
      setLoading(false);
    }
  };

  const fetchWards = async () => {
    try {
      const response = await getWards();
      setWards(response.data);
    } catch (error) {
      console.error("Error fetching wards:", error);
    }
  };

  const filteredHouseholds = households.filter((household) => {
    const searchText = search.toLowerCase().trim();

    const matchesSearch =
      household.houseNumber?.toLowerCase().includes(searchText) ||
      household.address?.toLowerCase().includes(searchText) ||
      household.headMemberId?.name?.toLowerCase().includes(searchText) ||
      household.ward?.name?.toLowerCase().includes(searchText);

    const matchesStatus =
      statusFilter === "ALL" || household.status === statusFilter;

    const matchesWard =
      wardFilter === "ALL" || household.ward?._id === wardFilter;

    return matchesSearch && matchesStatus && matchesWard;
  });

  const totalPages = Math.ceil(filteredHouseholds.length / householdsPerPage);

  const startIndex = (currentPage - 1) * householdsPerPage;

  const paginatedHouseholds = filteredHouseholds.slice(
    startIndex,
    startIndex + householdsPerPage,
  );
  const totalHouseholds = households.length;

  const activeHouseholds = households.filter(
    (household) => household.status === "ACTIVE",
  ).length;

  const occupiedHouseholds = households.filter(
    (household) => household.members?.length > 0,
  ).length;
  const handleEdit = (household) => {
    setEditHousehold(household);
    setOpenMenu(null);
  };
  const handleDelete = async (household) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete household ${household.houseNumber}?`,
    );

    if (!confirmed) return;

    try {
      await deleteHousehold(household._id);

      alert("Household deleted successfully.");

      setOpenMenu(null);

      await fetchHouseholds();
    } catch (error) {
      console.error(error);

      alert(error.response?.data?.message || "Failed to delete household.");
    }
  };
  const unassignedHouseholds = households.filter(
    (household) => !household.members || household.members.length === 0,
  ).length;
  if (loading) {
    return <h2>Loading...</h2>;
  }

  return (
    <div className="households-layout">
      {/* ================= SIDEBAR ================= */}

      <aside className="households-sidebar">
        <Sidebar />
      </aside>

      {/* ================= MAIN CONTENT ================= */}

      <main className="households-main">
        <div className="households-page-header">
          <div>
            <h1>Households</h1>

            <p>Manage village households and family information</p>
          </div>

          <button
            className="add-household-btn"
            onClick={() => setOpenModal(true)}
          >
            + Add Household
          </button>
        </div>

        <div className="household-summary-grid">
          {/* TOTAL */}

          <div className="household-summary-card total">
            <div className="household-summary-icon">
              <FiHome />
            </div>

            <div>
              <h2>{totalHouseholds}</h2>
              <p>Total Households</p>
            </div>
          </div>

          {/* ACTIVE */}

          <div className="household-summary-card active">
            <div className="household-summary-icon">
              <FiCheckCircle />
            </div>

            <div>
              <h2>{activeHouseholds}</h2>
              <p>Active Households</p>
            </div>
          </div>

          {/* OCCUPIED */}

          <div className="household-summary-card occupied">
            <div className="household-summary-icon">
              <FiUsers />
            </div>

            <div>
              <h2>{occupiedHouseholds}</h2>
              <p>Occupied Households</p>
            </div>
          </div>

          {/* UNASSIGNED */}

          <div className="household-summary-card unassigned">
            <div className="household-summary-icon">
              <FiAlertCircle />
            </div>

            <div>
              <h2>{unassignedHouseholds}</h2>
              <p>Unassigned Households</p>
            </div>
          </div>
        </div>
        <div className="households-page">
          {/* ================= TOOLBAR ================= */}

          <div className="households-toolbar">
            {/* SEARCH */}

            <div className="search-box">
              <FiSearch className="search-icon" />

              <input
                type="text"
                placeholder="Search by House Number, Address or Head..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              value={wardFilter}
              onChange={(e) => setWardFilter(e.target.value)}
              className="filter-select"
            >
              <option value="ALL">All Wards</option>

              {wards.map((ward) => (
                <option key={ward._id} value={ward._id}>
                  {ward.name}
                </option>
              ))}
            </select>
            {/* STATUS */}

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="filter-select"
            >
              <option value="ALL">All Status</option>

              <option value="ACTIVE">Active</option>

              <option value="INACTIVE">Inactive</option>

              <option value="MIGRATED">Migrated</option>
            </select>
            <button
              className="clear-filters-btn"
              onClick={() => {
                setSearch("");
                setWardFilter("ALL");
                setStatusFilter("ALL");
              }}
            >
              Clear Filters
            </button>
          </div>

          {/* ================= HOUSEHOLDS ================= */}

          <div className="households-list">
            {filteredHouseholds.length > 0 ? (
              paginatedHouseholds.map((household) => (
                <HouseholdCard
                  key={household._id}
                  household={{
                    _id: household._id,
                    houseNumber: household.houseNumber,
                    address: household.address,
                    ward: household.ward?.name || "No Ward",
                    head: household.headMemberId?.name || "Not Assigned",
                    members: household.members?.length || 0,
                    status: household.status,
                  }}
                  onView={handleView}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                  openMenu={openMenu}
                  setOpenMenu={setOpenMenu}
                />
              ))
            ) : (
              <div className="households-empty">
                <h3>No households found</h3>

                <p>Try changing your search or filter.</p>
              </div>
            )}
          </div>

          {/* ================= PAGINATION ================= */}

          <div className="pagination">
            <span>
              Showing {filteredHouseholds.length === 0 ? 0 : startIndex + 1}-
              {Math.min(
                startIndex + householdsPerPage,
                filteredHouseholds.length,
              )}{" "}
              of {filteredHouseholds.length} Households
            </span>

            {totalPages > 1 && (
              <div className="pagination-controls">
                <button
                  disabled={currentPage === 1}
                  onClick={() => setCurrentPage((page) => page - 1)}
                >
                  Previous
                </button>

                <span>
                  Page {currentPage} of {totalPages}
                </span>

                <button
                  disabled={currentPage === totalPages}
                  onClick={() => setCurrentPage((page) => page + 1)}
                >
                  Next
                </button>
              </div>
            )}
          </div>

          {/* ================= ADD MODAL ================= */}

          <AddHouseholdModal
            open={openModal}
            onClose={() => setOpenModal(false)}
            refreshHouseholds={fetchHouseholds}
          />
          <HouseholdDetailsModal
            open={!!selectedHousehold}
            household={selectedHousehold}
            onClose={() => setSelectedHousehold(null)}
          />
          <EditHouseholdModal
            open={!!editHousehold}
            household={editHousehold}
            onClose={() => setEditHousehold(null)}
            refreshHouseholds={fetchHouseholds}
          />
        </div>
      </main>
    </div>
  );
}

export default Households;
