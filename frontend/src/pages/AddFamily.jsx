import React, { useState } from "react";
import axios from "axios";

function FamilyForm() {
    const [form, setForm] = useState({
        name: "",
        father: "",
        mother: "",
        spouse: "",
        brothers: "",
        sisters: "",
        children: ""
    });

    const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();

        const payload = {
            ...form,
            brothers: form.brothers ? form.brothers.split(",").map(b => b.trim()) : [],
            sisters: form.sisters ? form.sisters.split(",").map(s => s.trim()) : [],
            children: form.children ? form.children.split(",").map(c => c.trim()) : []
        };

        try {
            await axios.post("https://family-five-kohl.vercel.app/api/person/addPerson", payload);
            alert(`${form.name} added successfully!`);
            setForm({ name: "", father: "", mother: "", spouse: "", brothers: "", sisters: "", children: "" });
        } catch (err) {
            console.error(err);
            alert("Error adding person");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md">
            {["name", "father", "mother", "spouse", "brothers", "sisters", "children"].map((f) => (
                <div key={f} className="mb-3">
                    <label className="block mb-1 capitalize">{f}</label>
                    <input
                        type="text"
                        name={f}
                        value={form[f]}
                        onChange={handleChange}
                        placeholder={f}
                        className="w-full p-2 border rounded-md"
                    />
                </div>
            ))}
            <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md">
                Add Member
            </button>
        </form>
    );
}

export default FamilyForm;
