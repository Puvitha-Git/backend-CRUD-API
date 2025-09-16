import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import postRoutes from './routes/postRoutes.js';

const app = express();
app.use(cors());
app.use(express.json());

// Mongo connection
mongoose.connect('mongodb://127.0.0.1:27017/placeholderDB')
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error(err));

// Routes
app.use('/api/posts', postRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));


// import mongoose from 'mongoose'
// import express from 'express'
// import cors from 'cors'
// import postRoutes from './routes/postRoutes'

// const app = express()
// app.use(cors())
// app.use(express.json())

// mongoose.connect('mongodb://127.0.0.1:27017/placeholderDB')
// .then(() => console.log("db connected"))
// .catch((err) => console.log(err))

// app.use('/api/post', postRoutes);

// const PORT = 5000
// app.listen(PORT, () => console.log(`server is running on the port ${PORT}`))