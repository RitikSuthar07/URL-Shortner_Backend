const app = require('./app');
const { connectDB } = require('./config/connection');
require('dotenv').config()
connectDB();

const PORT = process.env.PORT || 4001

app.listen(PORT, () => {
    console.log(`Server started on http://localhost:${PORT}`);
})