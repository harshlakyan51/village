import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout/DashboardLayout";

const Households = () => {

    // ---------------- STATES ----------------

    const [households, setHouseholds] = useState([]);

    const [formData, setFormData] = useState({
        houseNumber: "",
        address: "",
        headName: "",
        contactNumber: ""
    });

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    // ---------------- FETCH HOUSEHOLDS ----------------

    const fetchHouseholds = async () => {

        try {

            setLoading(true);
            setError("");

            const res = await api.get("/households");

            // IMPORTANT:
            // Use this if backend returns array directly
            setHouseholds(res.data);

            // If backend returns:
            // { success: true, data: [...] }
            // then use:
            // setHouseholds(res.data.data);

        } catch (err) {

            setError("Failed to fetch households");

        } finally {

            setLoading(false);

        }
    };


    // ---------------- RUN ON PAGE LOAD ----------------

    useEffect(() => {
        fetchHouseholds();
    }, []);


    // ---------------- HANDLE INPUT ----------------

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    // ---------------- CREATE / UPDATE ----------------

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setError("");

            if (editingId) {

                // UPDATE
                await api.put(
                    `/households/${editingId}`,
                    formData
                );

            } else {

                // CREATE
                await api.post(
                    "/households",
                    formData
                );

            }

            // RESET FORM
            setFormData({
                houseNumber: "",
                address: "",
                headName: "",
                contactNumber: ""
            });

            // EXIT EDIT MODE
            setEditingId(null);

            // REFRESH DATA
            fetchHouseholds();

        } catch (err) {

            setError("Operation failed");

        }
    };


    // ---------------- EDIT ----------------

    const handleEdit = (household) => {

        setFormData({
            houseNumber: household.houseNumber,
            address: household.address,
            headName: household.headName,
            contactNumber: household.contactNumber
        });

        setEditingId(household._id);

    };


    // ---------------- UI ----------------

    return (

        <DashboardLayout>

            <div style={styles.content}>

                <h1 style={styles.title}>
                    Households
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
                        name="houseNumber"
                        placeholder="House Number"
                        value={formData.houseNumber}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    <input
                        type="text"
                        name="address"
                        placeholder="Address"
                        value={formData.address}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    <input
                        type="text"
                        name="headName"
                        placeholder="Head Name"
                        value={formData.headName}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    <input
                        type="text"
                        name="contactNumber"
                        placeholder="Contact Number"
                        value={formData.contactNumber}
                        onChange={handleChange}
                        style={styles.input}
                    />

                    <button
                        type="submit"
                        style={styles.button}
                    >
                        {editingId
                            ? "Update Household"
                            : "Add Household"}
                    </button>

                </form>


                {/* HOUSEHOLDS LIST */}
                {households.map((household) => (

                    <div
                        key={household._id}
                        style={styles.card}
                    >

                        <h3 style={styles.cardTitle}>
                            {household.houseNumber}
                        </h3>

                        <p style={styles.info}>
                            <strong>Head:</strong>
                            {" "}
                            {household.headName}
                        </p>

                        <p style={styles.info}>
                            <strong>Address:</strong>
                            {" "}
                            {household.address}
                        </p>

                        <p style={styles.info}>
                            <strong>Contact:</strong>
                            {" "}
                            {household.contactNumber}
                        </p>

                        <div style={styles.actions}>

                            <button
                                onClick={() => handleEdit(household)}
                                style={styles.editButton}
                            >
                                Edit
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
        gap: "10px",
        marginBottom: "30px",
        width: "320px",
        background: "#fff",
        padding: "20px",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
    },

    input: {
        padding: "10px",
        fontSize: "16px",
        borderRadius: "6px",
        border: "1px solid #ccc"
    },

    button: {
        padding: "10px",
        cursor: "pointer",
        border: "none",
        borderRadius: "6px"
    },

    card: {
        border: "1px solid #ccc",
        padding: "20px",
        marginBottom: "20px",
        background: "#fff",
        borderRadius: "10px",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)"
    },

    cardTitle: {
        fontSize: "22px",
        marginBottom: "15px"
    },

    info: {
        marginBottom: "10px",
        color: "#374151",
        lineHeight: "1.5"
    },

    actions: {
        display: "flex",
        gap: "10px",
        marginTop: "20px"
    },

    editButton: {
        padding: "8px 14px",
        cursor: "pointer",
        borderRadius: "6px",
        border: "none"
    },

    error: {
        color: "red",
        marginBottom: "15px"
    }
};

export default Households;