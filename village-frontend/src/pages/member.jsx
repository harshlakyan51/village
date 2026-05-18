import { useEffect, useState } from "react";
import api from "../services/api";
import DashboardLayout from "../components/DashboardLayout/DashboardLayout";

const Members = () => {

    // ---------------- STATES ----------------

    const [members, setMembers] = useState([]);

    const [households, setHouseholds] = useState([]);

    const [formData, setFormData] = useState({
        name: "",
        age: "",
        gender: "",
        householdId: ""
    });

    const [editingId, setEditingId] = useState(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");


    // ---------------- FETCH MEMBERS ----------------

    const fetchMembers = async () => {

        try {

            setLoading(true);

            const res = await api.get("/members");
            setMembers(res.data.data);

        } catch (err) {

            setError("Failed to fetch members");

        } finally {

            setLoading(false);

        }
    };


    // ---------------- FETCH HOUSEHOLDS ----------------

    const fetchHouseholds = async () => {

        try {

            const res = await api.get("/households");
            setHouseholds(res.data);

        } catch (err) {

            setError("Failed to fetch households");

        }
    };


    // ---------------- RUN ON PAGE LOAD ----------------

    useEffect(() => {

        fetchMembers();
        fetchHouseholds();

    }, []);


    // ---------------- HANDLE INPUT CHANGE ----------------

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };


    // ---------------- CREATE / UPDATE MEMBER ----------------

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            setError("");

            if (editingId) {

                // UPDATE
                await api.put(
                    `/members/${editingId}`,
                    formData
                );

            } else {

                // CREATE
                await api.post(
                    "/members",
                    formData
                );

            }

            // RESET FORM
            setFormData({
                name: "",
                age: "",
                gender: "",
                householdId: ""
            });

            // REMOVE EDIT MODE
            setEditingId(null);

            // REFRESH MEMBERS
            fetchMembers();

        } catch (err) {

            setError("Operation failed");

        }
    };


    // ---------------- DELETE MEMBER ----------------

    const handleDelete = async (id) => {

        try {

            await api.delete(`/members/${id}`);

            fetchMembers();

        } catch (err) {

            setError("Delete failed");

        }
    };


    // ---------------- EDIT MEMBER ----------------

    const handleEdit = (member) => {

        setFormData({
            name: member.name,
            age: member.age,
            gender: member.gender,
            householdId: member.householdId?._id || ""
        });

        setEditingId(member._id);
    };


    // ---------------- UI ----------------

    return (

        <DashboardLayout>

            <div>

                <h1>Members</h1>

                {/* ERROR */}
                {error && (
                    <p style={{ color: "red" }}>
                        {error}
                    </p>
                )}

                {/* LOADING */}
                {loading && (
                    <p>Loading...</p>
                )}

                {/* FORM */}
                <form onSubmit={handleSubmit}>

                    <input
                        type="text"
                        name="name"
                        placeholder="Name"
                        value={formData.name}
                        onChange={handleChange}
                    />

                    <input
                        type="number"
                        name="age"
                        placeholder="Age"
                        value={formData.age}
                        onChange={handleChange}
                    />

                    <select
                        name="gender"
                        value={formData.gender}
                        onChange={handleChange}
                    >
                        <option value="">
                            Select Gender
                        </option>

                        <option value="Male">
                            Male
                        </option>

                        <option value="Female">
                            Female
                        </option>
                    </select>


                    {/* HOUSEHOLD SELECT */}
                    <select
                        name="householdId"
                        value={formData.householdId}
                        onChange={handleChange}
                    >

                        <option value="">
                            Select Household
                        </option>

                        {households.map((household) => (

                            <option
                                key={household._id}
                                value={household._id}
                            >
                                {household.houseNumber}
                            </option>

                        ))}

                    </select>


                    <button type="submit">

                        {editingId
                            ? "Update Member"
                            : "Add Member"}

                    </button>
                </form>


                {/* MEMBERS LIST */}
                {members.map((member) => (

                    <div
                        key={member._id}
                        style={{
                            border: "1px solid #ccc",
                            padding: "15px",
                            marginTop: "15px"
                        }}
                    >

                        <h3>{member.name}</h3>

                        <p>Age: {member.age}</p>

                        <p>Gender: {member.gender}</p>

                        <p>
                            Household:
                            {" "}
                            {member.householdId?.houseNumber}
                        </p>

                        <button
                            onClick={() => handleEdit(member)}
                        >
                            Edit
                        </button>

                        <button
                            onClick={() => handleDelete(member._id)}
                        >
                            Delete
                        </button>

                    </div>

                ))}

            </div>

        </DashboardLayout>
    );
};

export default Members;