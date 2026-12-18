require("dotenv").config();
const express=require("express");
const cors=require("cors");
const app=express();
const authRouter=require("./routes/auth-router");
const contactRouter=require("./routes/contact-router");
const serviceRouter=require("./routes/service-router");
const connectDb=require("./utils/db");
const errormiddleware = require("./middlewares/error_middlewares");
 const corsoptions={
    origin:"http://localhost:5173",
    methods:"GET, POST, PUT, DELETE, PATCH, HEAD",
    credentials:true,
 };
 app.use(cors(corsoptions));
 app.use(express.json());
app.use("/api/auth", authRouter);
app.use("/api/form", contactRouter);
app.use("/api/data", serviceRouter);
app.use(errormiddleware);

const PORT=5000;
app.get("/", (req, res)=>{
    res.status(200).send("welcome to the server");
});
connectDb().then( ()=>{
app.listen(PORT, ()=>{
    console.log(`This server run on port ${PORT}`);
});
});