const express = require("express");

const app = express();
const puerto = 3000;

// Ofertas de empleo de ejemplo.
const ofertas = [
    {
        id: 1,
        puesto: "Higienista dental",
        clinica: "Clínica Sonrisa Norte",
        ciudad: "Valencia",
        distanciaKm: 4.2,
        horario: "15:00 - 20:00",
        urgente: true
    },
    {
        id: 2,
        puesto: "Auxiliar dental",
        clinica: "Clínica Dental Ruzafa",
        ciudad: "Valencia",
        distanciaKm: 8.6,
        horario: "09:00 - 14:00",
        urgente: false
    },
    {
        id: 3,
        puesto: "Odontólogo general",
        clinica: "Clínica Dental Centro",
        ciudad: "Alzira",
        distanciaKm: 12.5,
        horario: "10:00 - 18:00",
        urgente: true
    }
];

// Ruta API que devuelve las ofertas en formato JSON.
app.get("/api/ofertas", (req, res) => {
    res.json(ofertas);
});

// Filtrar las ofertas por urgencia o por ciudad.
app.get("/api/ofertas/urgentes", (req, res) => {
    res.json(ofertas.filter(oferta => oferta.urgente));
});

app.get("/api/ofertas/ciudad/:ciudad", (req, res) => {
    const ciudad = req.params.ciudad.trim().toLowerCase();
    res.json(ofertas.filter(oferta => oferta.ciudad.toLowerCase() === ciudad));
});

// Consultar una oferta concreta.
app.get("/api/ofertas/:id", (req, res) => {
    const oferta = ofertas.find(item => String(item.id) === req.params.id);
    if (!oferta) {
        return res.status(404).json({ error: "Oferta no encontrada" });
    }
    res.json(oferta);
});

// Mostrar las ciudades disponibles sin repetir nombres.
app.get("/api/ciudades", (req, res) => {
    const ciudades = ofertas.map(oferta => oferta.ciudad);
    res.json([...new Set(ciudades)]);
});

// Resumen de las vacantes disponibles.
app.get("/api/resumen", (req, res) => {
    const urgentes = ofertas.filter(oferta => oferta.urgente).length;
    res.json({
        total: ofertas.length,
        urgentes,
        noUrgentes: ofertas.length - urgentes
    });
});

// Cargar los archivos de la carpeta public en el servidor de Express.
app.use(express.static("public"));

// Al importar la app en las pruebas no se ocupa el puerto 3000.
if (require.main === module) {
    app.listen(puerto, () => {
        console.log(`Servidor iniciado en http://localhost:${puerto}`);
    });
}

module.exports = app;
