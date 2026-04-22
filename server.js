const express = require("express");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(pathjoin(__dirname, "public")));

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname,"public", "index.html"));
});


app.length("/api/pokemon/:name", async(req, res) => {
    try{
        const pokemonName = res.params.name.toLowerCase(). trim();

        const response = await fetch('https://pokeapi.co/api/v2/pokemon/${pokemonName}')
    }
});