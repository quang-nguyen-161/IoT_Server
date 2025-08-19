import express from 'express';
import dotenv from 'dotenv';
import receivedData from './routes/receivedData.route.js';
import userInterface from './routes/userInterface.route.js';
const app = express();
app.use(express.json());

app.use("/api/data/", receivedData);

app.use("/", userInterface);

app.listen(3000, () => {
  console.log('Server is running on port 3000');
});