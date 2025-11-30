const express = require('express')

const app = express()


/* ------------------------- */
app.use(express.static('public'));

app.get('/',(req,res)=>{

    res.sendFile(__dirname+'/viwe/')
})






app.get('/about',(req,res)=>{
        res.sendFile(__dirname+'/viwe/about.html')

})


app.get('/test',(req,res)=>{

    res.sendFile(__dirname+'/viwe/test.html')
})











app.listen(3000,()=>{
    console.log('server is runing useing port 3000')
})
