import express from 'express'
const app = express()


app.get('/', (req,res) =>{
        res.send('Ok!');
});

app.get('/adicao/:pri/:sec', (req,res) =>{
    let pri = parseInt(req.params.pri);
    let sec = parseInt(req.params.sec);
    if(isNaN(pri,sec)){
      let Soma = pri + sec;

        res.send("resultado: " + Soma)  
    } 
});

app.get('/subtracao/:pri/:sec', (req,res) =>{
    let pri = parseInt(req.params.pri);
    let sec = parseInt(req.params.sec);
    if(isNaN(pri,sec)){
      let subt = pri - sec;

        res.send("resultado: " + subt)  
    } 
});

app.get('/divisao/:pri/:sec', (req,res) =>{
    let pri = parseInt(req.params.pri);
    let sec = parseInt(req.params.sec);
    if(isNaN(pri,sec)){
      let divi = pri / sec;

        res.send("resultado: " + divi)  
    } 
});

app.get('/multiplicacao/:pri/:sec', (req,res) =>{
    let pri = parseInt(req.params.pri);
    let sec = parseInt(req.params.sec);
    if(isNaN(pri,sec)){
      let multi = pri * sec;

        res.send("resultado: " + multi)  
    } 
});

app.listen(3000, () => {
    console.log('Servidor em execução... ');
    console.log('http://localhost:3000');


}); 
