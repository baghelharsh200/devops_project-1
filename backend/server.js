const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');

const app = express();

app.use(cors());

function connectDatabase() {

  const db = mysql.createConnection({
    host: 'mysql-db',
    user: 'root',
    password: 'root123',
    database: 'devopsdb'
  });

  db.connect((err) => {

    if(err){
      console.log('Waiting for MySQL...');
      setTimeout(connectDatabase, 5000);
    } else {

      console.log('✅ MySQL Connected');

      app.get('/', (req,res) => {
        res.send('✅ Backend Connected Successfully');
      });

      app.get('/users', (req,res) => {

        db.query('SELECT * FROM users', (err,result) => {

          if(err){
            res.send(err);
          } else {
            res.json(result);
          }

        });

      });

    }

  });

}

connectDatabase();

app.listen(5000, () => {
  console.log('🚀 Server running on port 5000');
});
