import mongoose from "mongoose";

const personSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true },
    father: String,
    mother: String,
    spouse: String,
    brothers: [String],
    sisters: [String],
    children: [String]
});

const Person = mongoose.model("Person", personSchema);


export default Person;
