const connectDB = require('./database/connectDB');
const express = require('express');
const cors = require('cors');

//Iniciamos la app
console.log('Starting application...');

//Conectamos a la base de datos
connectDB();

//Crear servidor de express

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());


//Rutas
app.get('/hello', (req, res) => {
    res
    .status(200)
    .send('<h1>Hello World!</h1>');
});

app.get('/persons', (req, res) => {
    res
    .status(200)
    .json([
        {
            id: 1,
            name: 'Dikas',
            age: 37,
            email: 'castaneda.diego@live.com'
        },
        {
            id: 2,
            name: 'Ana',
            age: 25,
            email: 'ana.lignan@inteligogroup.com'
        }
    ]);
});

app.get('/person/1', (req, res) => {
    res
    .status(200)
    .json(
        {
            id: 1,
            name: 'Dikas',
            age: 37,
            email: 'castaneda.diego@live.com'
        }
    );
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});