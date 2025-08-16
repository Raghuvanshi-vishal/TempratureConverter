const express = require('express');
const app = express();
const path = require('path');
const tempRouter = express.Router();

// Serve all files from tempratureCalc folder
app.use(express.static('tempratureCalc'));

app.use('/tempConvert',tempRouter);
tempRouter.route('/')
.get(getPage)
app.listen(3000);

function getPage(req, res) {
    res.status(200).sendFile('C:/Users/HP/projects/tempratureCalc/index.html');

}