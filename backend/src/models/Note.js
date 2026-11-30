import mongoose from 'mongoose';

// create a schema
// based off the schema, create a model

const noteSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true
    },
content: {
    type: String,
    required: true
},
}, {
    timestamp: true
}
);

const Note = mongoose.model("Note", noteSchema);

// creates a model on Atlas and gives an object in return to deal with it in future

export default Note;