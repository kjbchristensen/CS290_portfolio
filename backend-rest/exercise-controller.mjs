import "dotenv/config";
import express from "express";
import asyncHandler from "express-async-handler";
import * as exercises from "./exercise-model.mjs";

const app = express();
app.use(express.json());

const PORT = process.env.PORT;

app.listen(PORT, async () => {
    await exercises.connect(false)
    console.log(`Server listening on port ${PORT}...`);
});

// Error messages
const NOT_FOUND_MSG = {"Error": "Not found"};
const INVALID_REQ_MSG = {"Error": "Invalid request"};

// Validate request body
function isValidBody(name, reps, weight, unit, date) {
    // Ensure all required fields are present
    if (!name || !reps || !weight || !unit) return false;
    // Ensure name is not empty
    if (typeof name !== "string" || name.length < 1) return false;
    // Ensure reps is greater than 0
    if (typeof reps !== "number" || reps <= 0) return false;
    // Ensure weight is greater than or equal to 0
    if (typeof weight !== "number" || weight < 0) return false;
    // Ensure unit is accepted value
    if (!(unit === "kgs" || unit === "lbs" || unit === "miles")) return false;
    // Validate date, if provided
    if (date && isNaN(Date.parse(date))) return false;

    return true;
}

// Create new exercise using POST /exercises
app.post("/exercises", asyncHandler(async (req, res) => {
    const {name, reps, weight, unit, date} = req.body;
    if (!isValidBody(name, reps, weight, unit, date)) {
        res.status(400).json(INVALID_REQ_MSG);
    } else {
        const newExercise = await exercises.createExercise(name, reps, weight, unit, date);
        const exerciseData = await exercises.getExerciseById(newExercise._id);
        res.status(201).json(exerciseData);
    }
}));


// Retrieve all documents in exercises collection using GET /exercises
app.get("/exercises", asyncHandler(async (req, res) => {
    const exerciseDocuments = await exercises.getExercises();
    res.json(exerciseDocuments);
}));


// Retrieve one document in exercises collection using GET /exercises/:_id
app.get("/exercises/:_id", asyncHandler(async (req, res) => {
    const _id = req.params._id;
    const exerciseDocument = await exercises.getExerciseById(_id);
    if (exerciseDocument) {
        res.json(exerciseDocument);
    } else {
        res.status(404).json(NOT_FOUND_MSG);
    }
}));


// Update one document in exercises collection using PUT /exercises/:_id
app.put("/exercises/:_id", asyncHandler(async (req, res) => {
    const {name, reps, weight, unit, date} = req.body;
    if (!isValidBody(name, reps, weight, unit, date)) {
        res.status(400).json(INVALID_REQ_MSG);
    } else {
        const _id = req.params._id;
        const result = await exercises.updateExercise(_id, name, reps, weight, unit, date);
        if (result) {
            const exerciseDocument = await exercises.getExerciseById(_id);
            res.json(exerciseDocument);
        } else {
            res.status(404).json(NOT_FOUND_MSG);
        }
    }
}));


// Delete one document in exercises collection using DELETE /exercises/:_id
app.delete("/exercises/:_id", asyncHandler(async (req, res) => {
    const _id = req.params._id;
    if (await exercises.getExerciseById(_id)) {
        const result = await exercises.deleteExercise(_id);
        res.status(204).json();
    } else {
        res.status(404).json(NOT_FOUND_MSG);
    }
}));
