require('dotenv').config();
const express = require('express');
const app = express();
const connectDB = require('./config/db');
app.use(express.json());
const path = require('path')

connectDB();

app.use(express.static(path.join(__dirname, "images")))

app.set('view engine', 'ejs');

app.use('/api/books', require('./routes/books.routes'));
app.use('/api/authors', require('./routes/authors.routes'));
app.use('/api/users', require('./routes/users.routes'));
app.use('/password', require('./routes/password.routes'));
app.use('/upload', require('./routes/upload.routes'));


const { notFound, errorHandler } = require('./middlewares/errors');
app.use(notFound);
app.use(errorHandler);


const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`🌐 Server is listening on http://localhost:${PORT}`);
});
