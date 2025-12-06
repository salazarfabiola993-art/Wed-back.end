const express = require('express')
const path = require('path')
const app = express()
const port = 3000

// 5 puntos de coordenadas
const puntos = [
  { nombre: "CDMX", lat: 19.4326, long: -99.1332 },
  { nombre: "Nueva York", lat: 40.7128, long: -74.0060 },
  { nombre: "Tokio", lat: 35.6895, long: 139.6917 },
  { nombre: "París", lat: 48.8566, long: 2.3522 },
  { nombre: "Buenos Aires", lat: -34.6037, long: -58.3816 }
]

// Ruta para devolver los puntos
app.get('/coordenadas', (req, res) => {
  res.json({ puntos })
})

// Ruta principal que envía mapa.html desde la misma carpeta
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'mapa.html'))
})

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`)
})
