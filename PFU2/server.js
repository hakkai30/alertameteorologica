require('dotenv').config();
const express = require('express');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();
app.use(express.json());
app.use(express.static('public'));

const client = new MongoClient(process.env.MONGO_URI);

async function connectarDB() {
    try {
        await client.connect();
        const db = client.db('meteoDB');
        const alertesCol = db.collection('alertes');
        console.log("✅ Connectat a MongoDB Atlas");

        // 1. LLISTAR (GET)
        app.get('/api/alertes', async (req, res) => {
            const resultat = await alertesCol.find().toArray();
            res.json(resultat);
        });

        // 2. CREAR (POST)
        app.post('/api/alertes', async (req, res) => {
            const resultat = await alertesCol.insertOne(req.body);
            res.status(201).json(resultat);
        });

        // 3. EDITAR (PUT)
        app.put('/api/alertes/:id', async (req, res) => {
            const id = req.params.id;
            // Eliminem l'_id del body per evitar errors al fer l'update
            const { _id, ...dadesActualitzades } = req.body;
            await alertesCol.updateOne(
                { _id: new ObjectId(id) },
                { $set: dadesActualitzades }
            );
            res.json({ missatge: "Actualitzat correctament" });
        });

        // 4. ELIMINAR (DELETE)
        app.delete('/api/alertes/:id', async (req, res) => {
            const id = req.params.id;
            await alertesCol.deleteOne({ _id: new ObjectId(id) });
            res.json({ missatge: "Eliminat" });
        });

    } catch (err) {
        console.error("❌ Error connectant a Mongo:", err);
    }
}

connectarDB();

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor a http://localhost:${PORT}`));