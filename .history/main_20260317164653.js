const express = require('express')
const path = require('child_process')
const PORT = 3000
const app = express()


app.use(express.static(path.join(__dirname, '.')));

app.get('/',(req,res)=> {
        res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT,()=>{
    console.log(`Server Running on https://localhost:${PORT}`)
});