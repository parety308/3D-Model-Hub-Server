const express = require('express');
const cors = require('cors')
const { MongoClient, ServerApiVersion, ObjectId } = require('mongodb');
const app = express();
const port = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

const uri = "mongodb+srv://3DModelHubServerUser:rm4vMtlLWSBmqSoJ@cluster0.hvbrfkh.mongodb.net/?appName=Cluster0";
const client = new MongoClient(uri, {
    serverApi: {
        version: ServerApiVersion.v1,
        strict: true,
        deprecationErrors: true,
    }
});

// const db = client.db("3DModelHub");

async function run() {
    try {
        await client.connect();
        const db = client.db("3DModelHub");
        const modelsCollection = db.collection("models");

        //get all models
        app.get('/models', async (req, res) => {
            const models = req.body;
            const results = await modelsCollection.find().toArray();
            res.send(results);
        });


        app.get('/models/:id', async (req, res)=>{
            const id = req.params.id;
            const query = { _id: ObjectId(id) };
            const model = await modelsCollection.findOne(query);
            res.send(model);
        });


        await client.db("admin").command({ ping: 1 });
        console.log("Pinged your deployment. You successfully connected to MongoDB!");
    }
    finally {
        // await client.close();
    }
}
app.get('/', (req, res) => {
    res.send('React App Backend is running');
});
//rm4vMtlLWSBmqSoJ
//3DModelHubServerUser

run().catch(console.dir);
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
})