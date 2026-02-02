require('dotenv').config();
const express = require('express');
const session = require('express-session');

const app = express();

/* view engine */
app.set('view engine', 'ejs');

/* middleware */
app.use(express.urlencoded({ extended: true }));
app.use(session({
  secret: process.env.SESSION_SECRET || 'secret123',
  resave: false,
  saveUninitialized: false
}));

/* routes */
app.use('/', require('./routes/user'));
app.use('/admin', require('./routes/admin'));
app.use('/', require('./routes/auth'));

/* server */
const PORT = process.env.PORT || 3000;
const HOST = process.env.HOST || '127.0.0.1';

app.listen(PORT, HOST, () => {
  console.log(`🚀 Server running at http://${HOST}:${PORT}`);
});
