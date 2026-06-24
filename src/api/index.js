import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import {searchController}  from './controller.js';

const app = express();
app.use(express.json()); 


app.get('/api/search', async (req, res) => {
    try {
        const data  = searchController() 
        return res.json(data); 
    }
    catch (err) {
        return res.status(500).json(`❌ Search API failed: ${err.message}`);
     }
});


const PORT=parseInt(process.env.API_PORT) || 3000;

app.listen(PORT, () => {
  console.log('Server is running on port '+ PORT);
});
