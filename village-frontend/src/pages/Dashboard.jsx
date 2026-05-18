import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout/DashboardLayout";

const Dashboard = () => {

    // ---------------- STATES ----------------

    const [stats, setStats] = useState({
        households: 0,
        members: 0,
        openComplaints: 0,
        resolvedComplaints: 0
    });

    const [recentComplaints, setRecentComplaints] = useState([]);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    // ---------------- FETCH DASHBOARD DATA ----------------

    const fetchDashboardData = async () => {

        try {

            setLoading(true);

            // Parallel API Calls
            const [
                householdsRes,
                membersRes,
                complaintsRes
            ] = await Promise.all([

                api.get("/households"),
                api.get("/members"),
                api.get("/complaints")

            ]);

            // Data
            const households = householdsRes.data;
            const members = membersRes.data.data;
            const complaints = complaintsRes.data;


            // Complaint Stats
            const openComplaints =
                complaints.filter(
                    (c) => c.status === "OPEN"
                ).length;

            const resolvedComplaints =
                complaints.filter(
                    (c) => c.status === "RESOLVED"
                ).length;


            // Set Dashboard Stats
            setStats({
                households: households.length,
                members: members.length,
                openComplaints,
                resolvedComplaints
            });


            // Recent Complaints
            setRecentComplaints(
                complaints.slice(0, 5)
            );

        } catch (err) {

            setError("Failed to load dashboard");

        } finally {

            setLoading(false);

        }
    };


    // ---------------- PAGE LOAD ----------------

    useEffect(() => {

        fetchDashboardData();

    }, []);


    // ---------------- UI ----------------

    return (

        <DashboardLayout>

            <div style={styles.container}>

                {/* HEADER */}
                <div style={styles.header}>

                    <h1 style={styles.title}>
                        Dashboard
                    </h1>

                    <p style={styles.subtitle}>
                        Welcome Admin 👋
                    </p>

                </div>


                {/* ERROR */}
                {error && (
                    <p style={styles.error}>
                        {error}
                    </p>
                )}


                {/* LOADING */}
                {loading && (
                    <p>Loading dashboard...</p>
                )}


                {/* STATS */}
                <div style={styles.statsGrid}>


                    {/* HOUSEHOLDS */}
                    <div style={styles.card}>

                        <h2 style={styles.cardNumber}>
                            {stats.households}
                        </h2>

                        <p style={styles.cardLabel}>
                            Total Households
                        </p>

                    </div>


                    {/* MEMBERS */}
                    <div style={styles.card}>

                        <h2 style={styles.cardNumber}>
                            {stats.members}
                        </h2>

                        <p style={styles.cardLabel}>
                            Total Members
                        </p>

                    </div>


                    {/* OPEN COMPLAINTS */}
                    <div style={styles.card}>

                        <h2 style={styles.cardNumber}>
                            {stats.openComplaints}
                        </h2>

                        <p style={styles.cardLabel}>
                            Open Complaints
                        </p>

                    </div>


                    {/* RESOLVED */}
                    <div style={styles.card}>

                        <h2 style={styles.cardNumber}>
                            {stats.resolvedComplaints}
                        </h2>

                        <p style={styles.cardLabel}>
                            Resolved Complaints
                        </p>

                    </div>

                </div>


                {/* RECENT COMPLAINTS */}
                <div style={styles.section}>

                    <h2 style={styles.sectionTitle}>
                        Recent Complaints
                    </h2>

                    {recentComplaints.length === 0 ? (

                        <p>No complaints found</p>

                    ) : (

                        recentComplaints.map((complaint) => (

                            <div
                                key={complaint._id}
                                style={styles.complaintCard}
                            >

                                <div>

                                    <h3 style={styles.complaintTitle}>
                                        {complaint.title}
                                    </h3>

                                    <p style={styles.complaintDescription}>
                                        {complaint.description}
                                    </p>

                                    <p style={styles.household}>
                                        Household:
                                        {" "}
                                        {complaint.householdId?.houseNumber}
                                    </p>

                                </div>


                                {/* STATUS */}
                                <div>

                                    <span
                                        style={{
                                            ...styles.status,

                                            background:
                                                complaint.status === "RESOLVED"
                                                    ? "#dcfce7"
                                                    : complaint.status === "IN_PROGRESS"
                                                        ? "#fef3c7"
                                                        : "#fee2e2",

                                            color:
                                                complaint.status === "RESOLVED"
                                                    ? "green"
                                                    : complaint.status === "IN_PROGRESS"
                                                        ? "#b45309"
                                                        : "red"
                                        }}
                                    >
                                        {complaint.status}
                                    </span>

                                </div>

                            </div>

                        ))

                    )}

                </div>

            </div>

        </DashboardLayout>
    );
};



// ---------------- STYLES ----------------

const styles = {

    container: {
        padding: "25px",
        background: "#f5f7fb",
        minHeight: "100vh"
    },

    header: {
        marginBottom: "30px"
    },

    title: {
        fontSize: "34px",
        marginBottom: "5px"
    },

    subtitle: {
        color: "#666"
    },

    statsGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
        marginBottom: "40px"
    },

    card: {
        background: "#fff",
        padding: "25px",
        borderRadius: "14px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
    },

    cardNumber: {
        fontSize: "40px",
        marginBottom: "10px"
    },

    cardLabel: {
        color: "#555",
        fontSize: "16px"
    },

    section: {
        background: "#fff",
        padding: "25px",
        borderRadius: "14px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
    },

    sectionTitle: {
        marginBottom: "20px"
    },

    complaintCard: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #eee",
        padding: "15px 0"
    },

    complaintTitle: {
        marginBottom: "5px"
    },

    complaintDescription: {
        color: "#555",
        marginBottom: "6px"
    },

    household: {
        fontSize: "14px",
        color: "#777"
    },

    status: {
        padding: "8px 12px",
        borderRadius: "20px",
        fontSize: "13px",
        fontWeight: "600"
    },

    error: {
        color: "red",
        marginBottom: "20px"
    }
};

export default Dashboard;