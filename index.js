const express = require('express');
const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req, res) => {
    console.log('Received GET request at /');
    res.send('Hello, World!');
})

app.listen(PORT, () =>{
    console.log(`Server is running on http://localhost:${PORT}`);
    // const buffer = Buffer.from('Hello');
    // console.log(buffer);
    // console.log(buffer.toString());
})