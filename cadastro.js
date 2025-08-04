const express == require ('express')
import mysql from 'mysql2/promise';

const app = express();
app.use(express.json());

const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'escola',
    database: 'trabalho'
})

app.get('/users', async (req, res) => {
    try {
        const [rows] = await pool.query(
        'SELECT * FROM Cliente'
        );
        res.json(rows);
    } catch (erro) {
        res.status(500).json({
            error: 'Database error'
        })
    }
})

app.listen(3000, () =>{
    console.log('API running on PORT 3000')
})

