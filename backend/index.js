
const express = require('express');
const bodyParser = require('body-parser');
const mysql = require("mysql");
const cors = require('cors');
const app = express();

app.use(bodyParser.urlencoded({ extended: false }));
app.use(bodyParser.json());
app.use(cors({origin: '*'}))

const connection = {
    host:"student.veleri.hr",
    database:"zsekulic",
    user:"zsekulic",
    password:"11"
}
conn = mysql.createConnection(connection);

app.get('/getture', (request, response) => {
    conn.query("SELECT * FROM ture", (error, results) => {
    if (error) {
        console.log(error)
    }
    return response.send(results);
    })
});  

app.get('/getnparkovi', (request, response) => {
    conn.query("SELECT * FROM nparkovi", (error, results) => {
    if (error) {
        console.log(error)
    }
    return response.send(results);
    })
});

app.post('/addtura', (request, response) => {
    const data = request.body;
    console.log(data.naziv);
    console.log(data.lokacija);
    console.log(data.datum);
    ture = [data.naziv, data.lokacija, data.datum];
    conn.query("INSERT INTO ture(naziv, lokacija, datum) VALUES(?,?,?)", ture, (error, results) => {
        if (error) {
            console.log(error)
        }
        return response.send(results);
    })
    //return response.send('POST metoda -> Add '+data.autor+" "+data.naslov+" "+data.slika);
});
app.post('/addkorisnik', (request, response) => {
    const data = request.body;
    console.log(data.ime);
    console.log(data.prezime);
    console.log(data.email);
    korisnici = [data.ime, data.prezime, data.email];
    conn.query("INSERT INTO korisnici(ime, prezime, email) VALUES(?,?,?)", korisnici, (error, results) => {
        if (error) {
            console.log(error)
        }
        return response.send(results);
    })
    //return response.send('POST metoda -> Add '+data.autor+" "+data.naslov+" "+data.slika);
});
app.post('/rezervacija/:id_izleta/:id_korisnika', (request, response) => {
    const id_izleta = request.params.id_izleta;
    const id_korisnika = request.params.id_korisnika;
    const datum = request.body.datum;
    conn.query("INSERT INTO `rezervacija`(`datum_rez`,`id_izleta`,`id_korisnika`) VALUES (?,?,?)", [datum, id_izleta, id_korisnika], 
        (error, results) => {
        if (error) {
            console.log(error)
        }
        return response.send(results);
    })
    //return response.send('POST metoda -> Add '+data.autor+" "+data.naslov+" "+data.slika);
});

app.put('/updatetura', (request, response) => {
    const data = request.body;
    console.log(data.lokacija);
    console.log(data.naziv);
    return response.send('PUT metoda -> Change '+data.lokacija+" "+data.naziv);
});
app.delete('/deletetura', (request, response) => {
    const data = request.body;
    console.log('Delete '+data.id);
    return response.send('Delete '+data.id);
});
app.get('/hello', (request, response) => {
    return response.send('Hello world');
});
app.get('/getdatum', (request, response) => {
    let datum ='13.11.2025'
    console.log(datum);
    return response.send('datum '+datum);
});
app.listen(3000, () => {
    console.log("Server running on port 3000");
});