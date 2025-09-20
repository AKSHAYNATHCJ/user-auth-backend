require('dotenv').config(); 
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const userRoutes = require('./routes/users');
const productRoutes = require('./routes/products');
const taskRoutes = require('./routes/tasks');

const app = express();


app.use(helmet());
app.use(express.json());
app.use(cors());


connectDB(process.env.MONGO_URI); 


app.use('/api/auth', authRoutes);
app.use('/api/users', userRoutes);
app.use('/api/products', productRoutes);
app.use('/api/tasks', taskRoutes);


app.get('/', (req, res) => res.send('NACTET MERN Backend running'));


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
