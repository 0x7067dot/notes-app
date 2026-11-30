import Note from '../models/Note.js'

export async function getNotes(_, res) {
    try {
        const notes = await Note.find().sort({ createdAt: -1 });
        res.status(200).json(notes);
    }
    catch (error) {
        console.log(`Error: ${error}`)
        res.status(500).json({message: "Internal server error."});
    }
};
export async function postNotes(req, res) {
    try {
        const {title, content} = req.body;
        const newNote = new Note({title, content});
        await newNote.save();
        res.status(201).json({message: "Note created successfully!"})
        console.log("Message received!")
    }
    catch (error) {
        console.log(`Error: ${error}`)
        res.status(500).json({message: "Internal server error."});
    }
};
export async function updateNotes(req, res) {
    try {
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndUpdate(req.params.id, {title, content}, {new:true});
        if(!updatedNote) return res.status(404).json({message: "Note not found!"})
        res.status(201).json({message: "Note created successfully!"})
        console.log("Message received!")
    }
    catch (error) {
        console.log(`Error: ${error}`)
        res.status(500).json({message: "Internal server error."});
    }
};
export async function deleteNotes(req, res) {
    try {
        const {title, content} = req.body;
        const updatedNote = await Note.findByIdAndDelete(req.params.id);
        if(!updatedNote) return res.status(404).json({message: "Note not found!"})
        res.status(201).json({message: "Note created successfully!"})
        console.log("Message received!")
    }
    catch (error) {
        console.log(`Error: ${error}`)
        res.status(500).json({message: "Internal server error."});
    }
};