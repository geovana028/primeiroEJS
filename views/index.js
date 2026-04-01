import express from "express";
const app = express();
const PORT = 3000;
// Configura o EJS como motor de views
app.set("view engine", "ejs");
// pasta onde ficam os arquivos .ejs
app.set("views", "./views"); 

app.get("/", (req, res) => {

  res.render("index");
});

app.get("/camisa", (req, res) => {

  res.render("camisa");
});

app.get("/bermuda", (req, res) => {

  res.render("bermuda");
});

app.get("/bermuda/:prod", (req, res) => {
  let nome,preco,tamanhos;
  const prod = req.params.prod;
  if (prod==="puma") {
    nome = "Puma"
    preco = "R$ 60,00"
    tamanhos = "P M G"
  } else if(prod==="lacoste"){
    nome = "Lacoste"
    preco = "R$ 189,00"
    tamanhos = "P M G"
  }
  res.render("bermudaesp", {nome,preco,tamanhos});
});


app.get("/meia/:prod", (req, res) => {
  let nome,preco,tamanhos;
  const prod = req.params.prod;
  if (prod==="puma") {
    nome = "Puma"
    preco = "R$ 60,00"
    tamanhos = "P M G"
  } else if(prod==="lacoste"){
    nome = "Lacoste"
    preco = "R$ 70,00"
    tamanhos = "P M G"
  }
  res.render("meiaesp", {nome,preco,tamanhos});
});

app.get("/camisa/:prod", (req, res) => {
  let nome,preco,tamanhos;
  const prod = req.params.prod;
  if (prod==="puma") {
    nome = "Puma"
    preco = "R$ 199,00"
    tamanhos = "P M G"
  } else if(prod==="lacoste"){
    nome = "Lacoste"
    preco = "R$ 499,99"
    tamanhos = "P M G"
  }
  res.render("camisaesp", {nome,preco,tamanhos});
});



















app.get("/outro/:texto", (req, res) => {
  const texto = req.params.texto
  res.render("outro", {"texto":texto});
  
  //quando é variáveil pode passar sem a chave
  //res.render("outro", {texto});
});

app.listen(PORT, ()=>{
 console.log(
    `Servidor rodando em http://localhost:${PORT}`)
});