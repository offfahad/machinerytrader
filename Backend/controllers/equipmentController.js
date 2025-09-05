import {
  findAllCategories,
  findManufacturersByCategory,
  findModelsByFilters,
  findEquipmentByFilters,
  findEquipmentById
} from '../models/equipmentModel.js';

export const getCategories = async (req, res) => {
  try {
    const categories = await findAllCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getManufacturers = async (req, res) => {
  try {
    const { category } = req.query;
    const manufacturers = await findManufacturersByCategory(category);
    res.json(manufacturers);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getModels = async (req, res) => {
  try {
    const { category, manufacturers } = req.query;
    const models = await findModelsByFilters(category, manufacturers);
    res.json(models);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEquipment = async (req, res) => {
  try {
    const filters = req.query;
    const equipment = await findEquipmentByFilters(filters);
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getEquipmentById = async (req, res) => {
  try {
    const { id } = req.params;
    const equipment = await findEquipmentById(id);
    if (!equipment) {
      return res.status(404).json({ message: 'Equipment not found' });
    }
    res.json(equipment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};