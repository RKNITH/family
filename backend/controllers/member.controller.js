import Person from "../models/member.model.js";

// Add a person
export const addPerson = async (req, res) => {
    try {
        const newPerson = new Person(req.body);
        await newPerson.save();
        res.json({ message: "Person added", person: newPerson });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

// Get info about a person
export const aboutPerson = async (req, res) => {
    try {
        // Case-insensitive search using regex
        const person = await Person.findOne({ name: new RegExp(`^${req.params.name}$`, 'i') });

        if (!person) {
            return res.json({ reply: `${req.params.name} database me nahi hai.` });
        }

        let reply = `${person.name} ke father ${person.father || "nahi malum"} hai, `;
        reply += `${person.name} ke mother ${person.mother || "nahi malum"} hai, `;
        reply += `${person.name} ke wife ${person.spouse || "nahi "} hai. `;

        if (person.brothers?.length > 0) {
            reply += `${person.name} ke ${person.brothers.length} brother hai: ${person.brothers.join(", ")}. `;
        }
        if (person.sisters?.length > 0) {
            reply += `${person.name} ke ${person.sisters.length} sister hai: ${person.sisters.join(", ")}. `;
        }
        if (person.children?.length > 0) {
            reply += `${person.name} ke ${person.children.length} child hai: ${person.children.join(", ")}. `;
        }

        res.json({ reply });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};

