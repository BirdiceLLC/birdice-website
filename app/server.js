'use strict';
const express = require('express');
const path = require('path');
const app = express();
const port = Number(process.env.PORT) || 3000;
app.use(express.static(path.join(__dirname, 'public')));
app.get('*', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.listen(port, () => console.log(`Birdice Properties site running at http://127.0.0.1:${port}`));
