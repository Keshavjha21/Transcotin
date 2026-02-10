const express = require('express');
const bodyParser = require('body-parser');
const mysql = require('mysql2');

const app = express();

app.use(bodyParser.urlencoded({ extended: true }))
app.use(express.static('public'))

const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: 'Keshav@21',
    database: 'company_db'
});

db.connect(err => {
    if (err) {
        console.error('Database connection failed:', err.stack)
        return
    } else {
        console.log('Database connected!');
    }
});


app.post('/submit', (req, res) => {
    const { name, phone, email, message, date } = req.body

    const formattedDate = date.replace('T', ' ')

    const query = 'INSERT INTO customer_requests (name, phone, email, message, date) VALUES (?, ?, ?, ?, ?)';
    db.query(query, [name, phone, email, message, formattedDate], (err, results) => {
        if (err) {
            console.error(err);
            res.status(500).send({ error: 'Failed to fetch data' });
        } else {
            res.send(results);
        }
    });
});

app.get('/admin', (req, res) => {
    res.sendFile(__dirname + '/public/admin.html');
});

app.get('/admin/data', (req, res) => {
    const query = 'SELECT * FROM customer_requests';
    db.query(query, (err, results) => {
        if (err) {
            console.error('Error fetching data:', err);
            res.status(500).send('Error fetching data');
        } else {
            res.json(results);
        }
    });
});

const port = 3001
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
