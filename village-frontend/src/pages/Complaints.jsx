import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout/DashboardLayout";
import { useEffect, useState } from "react";

const Complaints = () => {

    // ---------------- STATES ----------------

    const [complaints, setComplaints] = useState([]);

    const [households, setHouseholds] = useState([]);

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        householdId: ""
    });

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    // ---------------- FETCH COMPLAINTS ----------------

    const fetchComplaints = async () => {

        try {

            setLoading(true);

            const res = await api.get("/complaints");

            // IMPORTANT:
            // Change depending on backend response
console.log(res.data);
            // If backend returns:
            // { success: true, data: [...] }

            setComplaints(res.data);

            // If backend returns array directly:
            // setComplaints(res.data);

        } catch (err) {

            setError("Failed to fetch complaints");

        } finally {

            setLoading(false);

        }
    };


    // ---------------- FETCH HOUSEHOLDS ----------------

    const fetchHouseholds = async () => {

        try {

            const res = await api.get("/households");

            // IMPORTANT:
            // Change depending on backend response
console.log(res.data);
            setHouseholds(res.data);

            // OR:
            // setHouseholds(res.data);

        } catch (err) {

            setError("Failed to fetch households");

        }
    };


    // ---------------- PAGE LOAD ----------------

    useEffect(() => {

        fetchComplaints();
        fetchHouseholds();

    }, []);


    // ---------------- HANDLE INPUT ----------------

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    // ---------------- CREATE COMPLAINT ----------------

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setError("");

            await api.post(
                "/complaints",
                formData
            );

            // RESET FORM
            setFormData({
                title: "",
                description: "",
                householdId: ""
            });

            // REFRESH DATA
            fetchComplaints();

        } catch (err) {

            setError("Failed to create complaint");

        }
    };


    // ---------------- DELETE COMPLAINT ----------------

    const handleDelete = async (id) => {

        try {

            await api.delete(`/complaints/${id}`);
            fetchComplaints();

        } catch (err) {

    console.log(err);
    console.log(err.response);
    console.log(err.response.data);
    setError("Delete failed");
}
    };


    // ---------------- UPDATE STATUS ----------------

    const updateStatus = async (id, status) => {

        try {

            await api.patch(
                `/complaints/${id}/status`,
                { status }
            );

            fetchComplaints();

        } catch (err) {

            setError("Status update failed");

        }
    };


    // ---------------- UI ----------------

    return (

        <DashboardLayout>

            <div style={styles.content}>

                <h1 style={styles.title}>
                    Complaints
                </h1>


                {/* ERROR */}
                {error && (
                    <p style={styles.error}>
                        {error}
                    </p>
                )}


                {/* LOADING */}
                {loading && (
                    <p>Loading...</p>
                )}


                {/* FORM */}
                <form
                    onSubmit={handleSubmit}
                    style={styles.form}
                >

                    <input
                        type="text"
                        name="title"
                        placeholder="Complaint Title"
                        value={formData.title}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    <textarea
                        name="description"
                        placeholder="Complaint Description"
                        value={formData.description}
                        onChange={handleChange}
                        style={styles.textarea}
                    />

                    <select
                        name="householdId"
                        value={formData.householdId}
                        onChange={handleChange}
                        style={styles.input}
                    >

                        <option value="">
                            Select Household
                        </option>

                        {Array.isArray(households) &&
households.map((household) =>  (

                            <option
                                key={household._id}
                                value={household._id}
                            >
                                {household.houseNumber}
                            </option>

                        ))}

                    </select>

                    <button
                        type="submit"
                        style={styles.button}
                    >
                        Add Complaint
                    </button>

                </form>


                {/* COMPLAINT LIST */}
                {Array.isArray(complaints) &&
complaints.map((complaint) => (

                    <div
                        key={complaint._id}
                        style={styles.card}
                    >

                        <h3 style={styles.cardTitle}>
                            {complaint.title}
                        </h3>

                        <p style={styles.description}>
                            {complaint.description}
                        </p>

                        <p>
                            <strong>Household:</strong>
                            {" "}
                            {complaint.householdId?.houseNumber}
                        </p>

                        <p>
                            <strong>Status:</strong>
                            {" "}

                            <span style={{
                                color:
                                    complaint.status === "RESOLVED"
                                        ? "green"
                                        : complaint.status === "IN_PROGRESS"
                                            ? "orange"
                                            : "red"
                            }}>
                                {complaint.status}
                            </span>

                        </p>


                        {/* ACTIONS */}
                        <div style={styles.actions}>

                            <button
                                onClick={() =>
                                    updateStatus(
                                        complaint._id,
                                        "IN_PROGRESS"
                                    )
                                }
                                style={styles.progressButton}
                            >
                                In Progress
                            </button>

                            <button
                                onClick={() =>
                                    updateStatus(
                                        complaint._id,
                                        "RESOLVED"
                                    )
                                }
                                style={styles.resolveButton}
                            >
                                Resolve
                            </button>

                            <button
    type="button"
    onClick={() =>
        handleDelete(complaint._id)
    }
    style={styles.deleteButton}
>
    Delete
</button>

                        </div>

                    </div>

                ))}

            </div>

        </DashboardLayout>
    );
};



// ---------------- STYLES ----------------

const styles = {

    content: {
        padding: "20px",
        width: "100%"
    },

    title: {
        fontSize: "28px",
        marginBottom: "20px"
    },

    form: {
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        width: "400px",
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "30px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    },

    input: {
        padding: "10px",
        fontSize: "15px",
        border: "1px solid #ccc",
        borderRadius: "6px"
    },

    textarea: {
        padding: "10px",
        fontSize: "15px",
        border: "1px solid #ccc",
        borderRadius: "6px",
        minHeight: "100px"
    },

    button: {
        padding: "10px",
        border: "none",
        borderRadius: "6px",
        cursor: "pointer"
    },

    card: {
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        marginBottom: "20px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
    },

    cardTitle: {
        marginBottom: "10px"
    },

    description: {
        marginBottom: "15px",
        color: "#444"
    },

    actions: {
        display: "flex",
        gap: "10px",
        marginTop: "15px"
    },

    progressButton: {
        padding: "8px 12px",
        cursor: "pointer"
    },

    resolveButton: {
        padding: "8px 12px",
        cursor: "pointer"
    },

    deleteButton: {
        padding: "8px 12px",
        cursor: "pointer"
    },

    error: {
        color: "red",
        marginBottom: "15px"
    }
};

export default Complaints;