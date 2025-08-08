//Initialization

import app from './app.js';
import mongoose from 'mongoose';

const port = 3000;

app.get('/', (_req, res) => {
     res.send("This is the Homepage.");
});

app.listen(port, () => {
    console.log(`Server Started at PORT: ${port}`);
});


const uri = "mongodb+srv://admin:test123@professionals.6uvb6le.mongodb.net/?retryWrites=true&w=majority&appName=Professionals";

const clientOptions = { serverApi: { version: '1', strict: true, deprecationErrors: true } };

async function run() {
  try {
    await mongoose.connect(process.env.MONGO_URL, clientOptions);
    await mongoose.connection.db.admin().command({ ping: 1 });
    
  } finally {

    console.log("Pinged your deployment. You successfully connected to MongoDB!");
  }
}
run().catch(console.dir);