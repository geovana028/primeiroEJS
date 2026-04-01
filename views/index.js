import express from "express";
const app = express();
const PORT = 3001;

app.get("/camisas/:prod", (req, res) => {
  let nome, preco, tam
  if(req.params.prod == 'polobranca') {
    nome = 'Polo Branca'
    preco = 100
    tam = 'P, M, G' 
  
  }
  else if(req.params.prod == 'chaves') {
    nome = 'Regata do Chaves'
    preco = 80
    tam = 'P, M, G' 
  }'
  
  
  '
  res.render("camisaesp", {nome, preco, tam})
}); 