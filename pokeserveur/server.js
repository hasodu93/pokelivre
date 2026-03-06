const express = require('express');
var cors = require('cors');
const app = express();
app.use(cors());
const port = 3636;

app.get('/', (req, res) => {
    res.send('Hello tctctc World!')
})

app.get('/data', (req, res) => {
    const data = {
        "a":1,"b":2,"c":3, "d":4,"e":5,"f":6,"g":7,"h":8,"i":9,"j":10,
    };
    res.json(data);
});

app.get('/pokemon', (req, res) => {
    fetch('https://pokebuildapi.fr/api/v1/pokemon')
        .then(response => response.json())
        .then(data => res.json(data))
        .catch(error => res.status(500).json({ error: 'Failed to fetch Pokémon data' }));
});

app.get('/pokemon-new', (req, res) => {
    fetch('https://tyradex.app/api/v1/pokemon')
        .then(response => response.json())
        .then(data => res.json(data))
        .catch(error => res.status(500).json({ error: 'Failed to fetch Pokémon data' }));
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})