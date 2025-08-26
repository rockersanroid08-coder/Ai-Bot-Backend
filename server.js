import express from 'express';
import cors from 'cors';
import axios from 'axios';
import dotenv from 'dotenv';
dotenv.config();
const app=express(); app.use(cors()); app.use(express.json());
const PORT=process.env.PORT||5000;
app.post('/api/chat',async(req,res)=>{const {message}=req.body;if(!message)return res.status(400).json({error:'Message required'});try{const response=await axios.post('https://generativeai.googleapis.com/v1beta2/models/gemini-1.5-flash:generateText',{prompt:message},{headers:{'Authorization':`Bearer ${process.env.API_KEY}`,'Content-Type':'application/json'}});res.json({text:response.data.candidates[0].output});}catch(err){console.error(err.response?.data||err.message);res.status(500).json({text:'தயவுசெய்து பிறகு முயற்சிக்கவும்.'});}});
app.listen(PORT,()=>console.log(`Server running on http://localhost:${PORT}`));
