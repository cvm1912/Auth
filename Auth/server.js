require('dotenv').config();
const express = require('express');
const authRoutes = require('./Routes/auth.routes.js');
const connectToDB = require('./Database/db.js')
const homeRoutes = require('./Routes/home.routes.js');
const adminRoutes = require('./Routes/admin.routes.js');
const imageRoutes = require('./Routes/image.routes');
const app = express();
app.use(express.json());
connectToDB();

const PORT = process.env.PORT || 3000


app.get('/',(req,res)=>{
    console.log("This is testing routes");
})

app.use('/api/auth', authRoutes )
app.use('/api/home', homeRoutes)
app.use('/api/admin', adminRoutes)
app.use('/api/image', imageRoutes)


app.listen(PORT ,()=>{
    console.log(`server is running on ${PORT}`)
})