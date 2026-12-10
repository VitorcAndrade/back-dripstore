const express = require('express');
const { testConnection } = require("./sequelize");
const { router } = require('./routes/routes');

require("./models/relations");

const app = express()
const port = 3000


testConnection();


app.use(router);

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})