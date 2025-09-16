const mysql = require('mysql2');
const express = require('express');
const path = require('path');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static("public"));


const cone = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  database: 'teste1',
  password: '',
  port: '3306'
});


cone.connect((err) => {
    if (err) {
      console.error('Erro ao conectar ao MySQL:', err);
      return;
    }
    console.log('Conectado ao MySQL com sucesso!');
  });

  app.get('/', (req, res ) =>{
    res.sendFile(path.join(__dirname, 'cadastro.html'))
  });

  app.post('/api/register', async(req, res)=>{
    try{
      const {nome, senha}= req.body;
      cone.execute('SELECT * FROM login1 Where nome = ?', [nome], (err, results)=>
      {if(err){
        console.error("ERRO ao buscar usuario", err);
        return res.status(500).json({success: false, error:"ERRO no servidor"});

      }if (results.length > 0){
        return res.status(400).json({success: false, error:"Usuario ja existe"});
      }
      });
      
      
      cone.execute('INSERT INTO login1 (nome, senha, email) VALUES (?,?)',
        [nome, senha, email]
      );
    }
  catch(error){
    res.status(500).json({error: "ERRO"})
  }
})

app.listen(port, ()=>{
  console.log('Server rodando')
})
