import express from "express"
const app = express();
const port = 3000

app.get("/", (req,res) => {
    res.json({resp: "Conectado"})
})

app.listen(port, ()=>{
    console.log("servidor rodando chefe!");
})