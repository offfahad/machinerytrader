import express from 'express';
import {
  getCategories,
  getManufacturers,
  getModels,
  getEquipment,
  getEquipmentById
} from '../controllers/equipmentController.js';

const router = express.Router();

router.get('/categories', getCategories);
router.get('/manufacturers', getManufacturers);
router.get('/models', getModels);
router.get('/', getEquipment);
router.get('/:id', getEquipmentById);

export default router;