import Product from '../models/Product.js';
import Restaurant from '../models/Restaurant.js';
import { createProductSchema, updateProductSchema } from '../validators/productValidator.js';

export const createProduct = async (req, res, next) => {
  try {
    const restaurantId = req.params.restaurantId;

    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) {
      return res.status(404).json({ success: false, error: 'Restaurant not found' });
    }

    const { error, value } = createProductSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.details.map((d) => d.message)
      });
    }

    const product = await Product.create({ ...value, restaurantId });

    return res.status(201).json({
      success: true,
      message: 'Product created successfully',
      data: product
    });
  } catch (err) {
    next(err);
  }
};

export const getProductsByRestaurant = async (req, res, next) => {
  try {
    const restaurantId = req.params.restaurantId;

    const restaurant = await Restaurant.findByPk(restaurantId);
    if (!restaurant) {
      return res.status(404).json({ success: false, error: 'Restaurant not found' });
    }

    const products = await Product.findAll({
      where: { restaurantId },
      order: [['createdAt', 'DESC']]
    });

    return res.status(200).json({
      success: true,
      count: products.length,
      data: products
    });
  } catch (err) {
    next(err);
  }
};

export const getProductById = async (req, res, next) => {
  try {
    const restaurantId = req.params.restaurantId;
    const productId = req.params.productId;

    const product = await Product.findOne({
      where: { id: productId, restaurantId }
    });

    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    return res.status(200).json({ success: true, data: product });
  } catch (err) {
    next(err);
  }
};

export const updateProduct = async (req, res, next) => {
  try {
    const restaurantId = req.params.restaurantId;
    const productId = req.params.productId;

    const product = await Product.findOne({
      where: { id: productId, restaurantId }
    });

    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    const { error, value } = updateProductSchema.validate(req.body, { abortEarly: false });
    if (error) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.details.map((d) => d.message)
      });
    }

    await product.update(value);

    return res.status(200).json({
      success: true,
      message: 'Product updated successfully',
      data: product
    });
  } catch (err) {
    next(err);
  }
};

export const deleteProduct = async (req, res, next) => {
  try {
    const restaurantId = req.params.restaurantId;
    const productId = req.params.productId;

    const product = await Product.findOne({
      where: { id: productId, restaurantId }
    });

    if (!product) {
      return res.status(404).json({ success: false, error: 'Product not found' });
    }

    await product.destroy();

    return res.status(200).json({
      success: true,
      message: 'Product deleted successfully'
    });
  } catch (err) {
    next(err);
  }
};