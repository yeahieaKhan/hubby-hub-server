const express = require("express");
const app = express();
const cors = require("cors");
require("dotenv").config();
const port = 3000;

// middleware
app.use(express.json());
app.use(cors());

// dbname = hubbHub_db
// dbpassword = lXZumHlN4daOtBrr

const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const uri = `mongodb+srv://${process.env.DB_NAME}:${process.env.DB_PASSWORD}@cluster0.3b745ya.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0`;

// Create a MongoClient with a MongoClientOptions object to set the Stable API version
const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

async function run() {
  try {
    await client.connect();

    const database = client.db("hubbHub_db");
    const hubbyGroup = database.collection("hubbyGroup");

    app.get("/", async (req, res) => {
      const result = await hubbyGroup.find().toArray();
      res.send(result);
    });

    app.get("/createGroup/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await hubbyGroup.findOne(query);
      res.send(result);
    });

    app.get("/mygroup", async (req, res) => {
      const userEmail = req.query.email; //
      const query = { userEmail: userEmail };
      const result = await hubbyGroup.find(query).toArray();
      res.send(result);
    });

    // post group data
    app.post("/createGroup", async (req, res) => {
      const newGroup = req.body;
      const result = await hubbyGroup.insertOne(newGroup);
      res.send(result);
    });

    // update
    app.put("/createGroup/:id", async (req, res) => {
      const id = req.params.id;
      const filter = { _id: new ObjectId(id) };
      const options = { upsert: true };
      const updatedGroup = req.body;
      const updatedDoc = {
        $set: updatedGroup,
      };
      const result = await hubbyGroup.updateOne(filter, updatedDoc, options);
      res.send(result);
    });

    // detete;

    app.delete("/createGroup/:id", async (req, res) => {
      const id = req.params.id;
      const query = { _id: new ObjectId(id) };
      const result = await hubbyGroup.deleteOne(query);
      res.send(result);
    });

    await client.db("admin").command({ ping: 1 });
    console.log(
      "Pinged your deployment. You successfully connected to MongoDB!"
    );
  } finally {
  }
}
run().catch(console.dir);

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});
