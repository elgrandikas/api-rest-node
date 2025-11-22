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
app.use(express.urlencoded({ extended: true })); //formulario x-www-form-urlencoded

//Rutas
const articleRoutes = require('./routes/Article');
app.use('/api/articles', articleRoutes);


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});