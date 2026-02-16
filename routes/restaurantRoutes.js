import { Router } from "express";
import { authenticate } from '../middleware/authMiddleware.js';
const router = Router();

import { createRestaurant, getAllRestaurants, findNearbyRestaurants, getRestaurantById, updateRestaurant, deleteRestaurant } from "../controllers/restaurantController.js";
router.use(authenticate);
router.post("/restaurants", createRestaurant);
router.get("/restaurants", getAllRestaurants);
router.get("/restaurants/nearby", findNearbyRestaurants);
router.get("/restaurants/:id", getRestaurantById);
router.put("/restaurants/:id", updateRestaurant);
router.delete("/restaurants/:id", deleteRestaurant);

export default router;