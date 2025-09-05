import express from 'express';
import cors from 'cors';
import equipmentRoutes from './routes/equipmentRoutes.js';

const app = express();
const PORT = 8080;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/equipment', equipmentRoutes);

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});