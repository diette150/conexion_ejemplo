const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// Conexión a MongoDB Atlas

mongoose.connect('mongodb+srv://primer_us:uNB1odm424MD3ssR@cluster0.xfycros.mongodb.net/hielo?retryWrites=true&w=majority&appName=Cluster0')
  .then(() => console.log('✅ Conectado a MongoDB'))
  .catch(err => console.error('❌ Error al conectar:', err));



// Esquema y modelo
const datoSchema = new mongoose.Schema({
  nombre: String,
  valor: Number,
  fecha: { type: Date, default: Date.now }
});

const Dato = mongoose.model('Dato', datoSchema);

// Ruta para guardar datos
app.post('/api/datos', async (req, res) => {
  try {
    const nuevo = new Dato(req.body);
    await nuevo.save();
    res.json({ mensaje: 'Dato guardado correctamente' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Ruta para obtener datos
app.get('/api/datos', async (req, res) => {
  const datos = await Dato.find();
  res.json(datos);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor en puerto ${PORT}`));