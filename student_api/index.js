const express = require('express');
const connectDB = require("./connection");
var StudentModel = require("./model/student");

// Connect to MongoDB
connectDB();

var app = express();
app.use(express.json());

// API endpoints
app.post('/add', async (req, res) => {
    try {
        await StudentModel(req.body).save();
        res.status(201).send({ message: "Data Added!!" });
    } catch (error) {
        console.log(error);
        res.status(500).send({ error: error.message });
    }
});

app.get('/view', async (req, res) => {
    try {
        const data = await StudentModel.find();
        res.send(data);
    } catch (error) {
        console.log(error);
        res.status(500).send({ error: error.message });
    }
});

app.delete("/del/:id", async (req, res) => {
    try {
        await StudentModel.findByIdAndDelete(req.params.id);
        res.send({ message: "Data deleted" });
    } catch (error) {
        console.log(error);
        res.status(500).send({ error: error.message });
    }
});

app.put('/up/:id', async (req, res) => {
    try {
        await StudentModel.findByIdAndUpdate(req.params.id, req.body);
        res.send({ message: "Data Updated!!" });
    } catch (error) {
        console.log(error);
        res.status(500).send({ error: error.message });
    }
});

const PORT = 5000;
app.listen(PORT, () => {
    console.log(` Server running on port ${PORT}`);
});