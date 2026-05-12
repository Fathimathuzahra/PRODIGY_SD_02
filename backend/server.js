const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let randomNumber = Math.floor(Math.random() * 100) + 1;

app.post("/guess", (req, res) => {

    const { guess } = req.body;

    if (guess > randomNumber) {

        res.json({
            message: "Too High!"
        });

    } else if (guess < randomNumber) {

        res.json({
            message: "Too Low!"
        });

    } else {

        randomNumber = Math.floor(Math.random() * 100) + 1;

        res.json({
            message: "Correct! New game started!"
        });
    }
});

app.listen(3000, () => {

    console.log("Server running on port 3000");

});