const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 5000;

const { MongoClient, ServerApiVersion, ObjectId } = require("mongodb");
const uri =
  "mongodb+srv://newCrudServer:07hHNhlKzIvYKUtf@cluster0.izgbug5.mongodb.net/?appName=Cluster0";

app.use(cors());
app.use(express.json());

// Create a MongoClient with a MongoClientOptions object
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
    console.log("MongoDB Connected Successfully!");

    app.get("/users", async (req, res) => {
      const cursor = usersCollection.find();
      const result = await cursor.toArray();
      res.send(result);
    });

    const userDB = client.db("usersDB");
    const usersCollection = userDB.collection("users");

    //Add User
    app.post("/users", async (req, res) => {
      const newUser = req.body;
      const result = await usersCollection.insertOne(newUser);
      console.log("New User Added:", newUser);
      res.send(result);
    });

    app.delete("/users/:id", async (req, res) => {
      const id = req.params.id;
      console.log(id);
      const quary = { _id: new ObjectId(id) };
      const result = await usersCollection.deleteOne(quary);
      res.send(result);
    });

    //update single user info
    app.patch('/users/:id', async(req, res) => {
      const id = req.params.id;
      const UpdatedUser = req.body;
      const quary = {_id: new ObjectId(id)}
      const update = {
        $set: {
          name: UpdatedUser.name,
          email: UpdatedUser.email,
        }
      }
      const options = {}
      const result = await usersCollection.updateOne(quary, update, options);
      res.send(result)
    })


    //Get single User
    app.get('/users/:id', async (req, res) => {
      const id = req.params.id;
      // console.log(id);
      const quary = { _id: new ObjectId(id) };
      const result = await usersCollection.findOne(quary);
      res.send(result);
    })

    //Get All Users
    app.get("/users", async (req, res) => {
      const users = await usersCollection.find().toArray();
      res.send(users);
    });
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
}

run();

app.get("/", (req, res) => {
  res.send("🚀 Server is running and connected to MongoDB!");
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
