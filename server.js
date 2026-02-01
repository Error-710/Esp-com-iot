import express from "express"
const app = express();

app.get("/", (req,res) => {
    res.json({resp: "Conectado"})
})

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("Rodando na porta", PORT));