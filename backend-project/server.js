const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/suppliers', require('./routes/suppliers'));
app.use('/api/shipments', require('./routes/shipments'));
app.use('/api/deliveries', require('./routes/deliveries'));
app.use('/api/auth', require('./routes/auth'));
app.use('/api/reports', require('./routes/reports'));

const PORT = 5000;
app.listen(PORT, () => console.log('Server running on http://localhost:'+PORT));
