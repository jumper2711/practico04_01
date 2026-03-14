import express from 'express';
import { obtenerSuperheroePoridController, buscarSuperheroesPorAtributoController, obtenerSuperheroesMayoresDe30Controller } from './controllers/superheroesController.mjs';

const app = express();
const PORT = 3005;

app.use(express.json());

// Rutas
app.get('/superheroes/id/:id', obtenerSuperheroePoridController);
app.get('/superheroes/atributo/:atributo/:valor', buscarSuperheroesPorAtributoController);
app.get('/superheroes/edad/mayorA30', obtenerSuperheroesMayoresDe30Controller);

// Levantar el servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

//http://localhost:3005/superheroes/id/1
//http://localhost:3005/superheroes/atributo/nombreSuperHeroe/Ironman
//http://localhost:3005/superheroes/edad/mayorA30