import { Request, Response } from 'express';
import Category from '../../../models/category';
// Create a new category
export const createCategory = async (request: Request, response: Response) => {
  try {
    const { name } = request.body;

    // Check if the category already exists
    const existingCategory = await Category.findOne({ where: { name } });
    if (existingCategory) {
      return response.status(400).json({ message: 'Category already exists' });
    }

    const category = await Category.create({ name });

    return response.status(201).json({ message: 'Category created successfully', category });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

// Get all categories
export const getAllCategories = async (request: Request, response: Response) => {
  try {
    const categories = await Category.findAll();
    return response.status(200).json(categories);
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

// Get a single category by ID
export const getCategoryById = async (request: Request, response: Response) => {
  try {
    const { id } = request.params;
    const category = await Category.findByPk(id);

    if (!category) {
      return response.status(404).json({ message: 'Category not found' });
    }

    return response.status(200).json(category);
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

// Update a category
export const updateCategory = async (request: Request, response: Response) => {
  try {
    const { id } = request.params;
    const { name } = request.body;

    const category = await Category.findByPk(id);

    if (!category) {
      return response.status(404).json({ message: 'Category not found' });
    }

    category.name = name;
    await category.save();

    return response.status(200).json({ message: 'Category updated successfully', category });
  }catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};

// Delete a category
export const deleteCategory = async (request: Request, response: Response) => {
  try {
    const { id } = request.params;
    const category = await Category.findByPk(id);

    if (!category) {
      return response.status(404).json({ message: 'Category not found' });
    }

    await category.destroy();
    return response.status(200).json({ message: 'Category deleted successfully' });
  } catch (e) {
    console.log(e);
    return response.status(500).json({ success: false, error: e.message });
  }
};
