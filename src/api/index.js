import dotenv from 'dotenv';
dotenv.config();
import express from "express";
import {validateInput, searchItems}  from './controller.js';

const app = express();
app.use(express.json()); 


app.get('/api/search', validateInput,async (req, res) => {
    try {
        const { keyword } = req.query;
        const data  = await searchItems(keyword) 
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
