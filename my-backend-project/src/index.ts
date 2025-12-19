import express from 'express';
import mongoose from 'mongoose';
import { setRoutes } from './routes/index';
import { errorHandler } from './middlewares/errorHandler';
import config from './config';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
setRoutes(app);
app.use(errorHandler);

mongoose.connect(config.databaseUrl, { useNewUrlParser: true, useUnifiedTopology: true })
    .then(() => {
        app.listen(PORT, () => {
            console.log(`Server is running on http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('Database connection error:', err);
    });