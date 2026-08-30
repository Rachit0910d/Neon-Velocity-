import express from "express";
import "dotenv/config.js";
import app from "./app.js";




app.listen(process.env.PORT, () =>{
    console.log(`Server is connected. http://localhost:${process.env.PORT}`);
})