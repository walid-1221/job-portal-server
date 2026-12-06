import express from 'express';
import cors from 'cors';
import { MongoClient } from 'mongodb';
import 'dotenv/config';


const app = express();
const port = process.env.PORT || 5000;

//modleware
app.use(express.json());
app.use(cors());

const client = 
new MongoClient("mongodb+srv://realprojectdata:r93o2RC5qIndlalf@cluster0.2hq1sxb.mongodb.net/");

export async function connectToMongoDB() {
  try {
    await client.connect();
    console.log("You successfully connected to MongoDB!");
    return client;
  } catch (err) {
    console.dir(err);
  }
}

const connectedClient = await connectToMongoDB();
const database = connectedClient.db("finalproject");
const users = database.collection("users");

app.get('/', (req, res)=> {
res.send('HIRE LOOP IS LOOPING')
})

app.get('/users', async (req,res) =>{
    const cursor = users.find({});
    const result = await cursor.toArray();
    res.send(result); 
})

app.listen(port, () =>{
    console.log(`HIRE IS LOOPING ON PORT:  ${port}`)
})