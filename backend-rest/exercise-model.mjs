import mongoose from "mongoose";
import "dotenv/config";

let connection = undefined;
let Exercise = undefined;

/**
 * This function connects to the MongoDB server and creates a model class for the exercise schema.
 */
async function connect(){
    try {
        await mongoose.connect(process.env.MONGODB_CONNECT_STRING);
        connection = mongoose.connection;
        console.log("Successfully connected to MongoDB using Mongoose!");
        Exercise = createModel();
    } catch(err) {
        console.log(err);
        throw Error(`Could not connect to MongoDB ${err.message}`);
    }
}

/**
 * This function defines a schema for the exercises collection, compiles a model, and returns the model.
 * @returns a model object for the exercise schema
 */
function createModel() {
    // Create the document schema
    const exerciseSchema = mongoose.Schema({
        name: {type: String, required: true},
        reps: {type: Number, required: true},
        weight: {type: Number, required: true},
        unit: {type: String, required: true},
        date: {type: Date, required: true, default: Date.now}
    });
    // Compile a model class for the exercise schema
    return mongoose.model("Exercise", exerciseSchema);
}

/**
 * This function creates a new document in the exercises collection and saves it to the database
 * @param {string} name
 * @param {number} reps
 * @param {number} weight
 * @param {string} unit
 * @param {date} date
 * @returns a promise that resolves to the saved document
 */
async function createExercise(name, reps, weight, unit, date) {
    // Create instance of model class Exercise
    const exercise = await new Exercise({name: name, reps: reps, weight: weight, unit: unit, date: date});
    // Store document in database
    return exercise.save();
}

/**
 * This function retrieves all documents in exercises collection
 * @returns an array of documents represented as json objects
 */
async function getExercises() {
    const query = Exercise.find({});
    return query.exec();
}

/**
 * This function retrieves a single document in exercises collection matching the provided id
 * @param {ObjectId} _id
 * @returns a single document represented as a json object
 */
async function getExerciseById(_id) {
    const query = Exercise.findById(_id);
    return query.exec();
}

/**
 * This function updates a single document in exercises collection matching the provided id
 * @param {ObjectId} _id
 * @returns an object containing the results of the replace operation
 */
async function updateExercise(_id, name, reps, weight, unit, date) {
    const result = await Exercise.replaceOne({_id: _id}, 
        {name: name, reps: reps, weight: weight, unit: unit, date: date});
    return result;
}

/**
 * This function deletes a single document from exercises collection matching the provided id
 * @param {ObjectId} _id
 * @returns a count of documents deleted
 */
async function deleteExercise(_id) {
    const result = await Exercise.deleteOne({_id: _id});
    return result.deletedCount;
}

export { connect, createExercise, getExercises, getExerciseById, updateExercise, deleteExercise };
