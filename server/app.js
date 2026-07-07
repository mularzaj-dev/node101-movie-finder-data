const express = require('express');
const axios = require('axios');
const morgan = require('morgan');
const dotenv = require('dotenv'); 
dotenv.config();
const API_KEY = process.env.API_KEY;
const app = express();
const cache={};
app.use(morgan('dev')); 

app.get('/', async (req, res) => {
    const {i,t} = req.query;
    if (!i && !t) {
        return res.status(400).json({ error: 'Please provide either an IMDb ID (i) or a title (t) as a query parameter.' });
    }

if(i && cache[i]) {
    return res.json(cache[i]); // Return cached response for IMDb ID
}
if (i) {
    const response = await axios.get(`http://www.omdbapi.com/?i=${i}&apikey=${API_KEY}`);
    response.data.Title = response.data.Title.replace(':','');
    cache[i] = response.data; // Store the response in the cache
    return res.json(response.data);
}
if(t && cache[t]) {
    return res.json(cache[t]); // Return cached response for title
}
if (t) {
    const response = await axios.get(`http://www.omdbapi.com/?t=${t}&apikey=${API_KEY}`);
    response.data.Title = response.data.Title.replace(':','');
    cache[t] = response.data; // Store the response in the cache
    return res.json(response.data);
}  
});        
// When making calls to the OMDB API make sure to append the '&apikey=8730e0e' parameter

module.exports = app;