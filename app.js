const express = require('express');
const app = express();
const port =3000;

app.get('/', (req, res) => {
    res.send('this is adevops-project page!! for CI/CD Pipeline');

});

app.listen(port, () => {
    console.log('Server is running on http://localhost:${port}');

});