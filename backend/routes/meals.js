const express = require('express');
const router = express.Router();
const Meal = require('../models/Meal');
const DailyBudget = require('../models/DailyBudget');

// Scale nutrients based on quantity (nutrient scaling algorithm)
const scaleNutrients = (baseNutrients, quantity, servingSize = 100) => {
  const factor = quantity / servingSize;
  return {
    calories: Math.round(baseNutrients.calories * factor),
    protein: Math.round(baseNutrients.protein * factor * 10) / 10,
    carbs: Math.round(baseNutrients.carbs * factor * 10) / 10,
    fats: Math.round(baseNutrients.fats * factor * 10) / 10,
  };
};

// Add a meal
router.post('/', async (req, res) => {
  try {
    const { foodName, quantity, unit, mealType, baseNutrients } = req.body;

    const scaledNutrients = scaleNutrients(baseNutrients, quantity, 100);

    const meal = new Meal({
      foodName,
      quantity,
      unit: unit || 'g',
      calories: scaledNutrients.calories,
      protein: scaledNutrients.protein,
      carbs: scaledNutrients.carbs,
      fats: scaledNutrients.fats,
      mealType,
      date: new Date(req.body.date || new Date()),
    });

    const savedMeal = await meal.save();

    // Update daily budget
    const dateKey = new Date(savedMeal.date);
    dateKey.setHours(0, 0, 0, 0);

    let dailyBudget = await DailyBudget.findOne({ date: dateKey });
    if (!dailyBudget) {
      dailyBudget = new DailyBudget({
        date: dateKey,
        calorieTarget: 2000,
        proteinTarget: 150,
        carbsTarget: 225,
        fatsTarget: 65,
      });
    }

    dailyBudget.calorieConsumed += scaledNutrients.calories;
    dailyBudget.proteinConsumed += scaledNutrients.protein;
    dailyBudget.carbsConsumed += scaledNutrients.carbs;
    dailyBudget.fatsConsumed += scaledNutrients.fats;
    dailyBudget.updatedAt = new Date();

    await dailyBudget.save();

    res.status(201).json(savedMeal);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

// Get meals for a specific date
router.get('/date/:date', async (req, res) => {
  try {
    const targetDate = new Date(req.params.date);
    targetDate.setHours(0, 0, 0, 0);
    const nextDate = new Date(targetDate);
    nextDate.setDate(nextDate.getDate() + 1);

    const meals = await Meal.find({
      date: { $gte: targetDate, $lt: nextDate }
    }).sort({ createdAt: -1 });

    res.json(meals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Delete a meal
router.delete('/:id', async (req, res) => {
  try {
    const meal = await Meal.findByIdAndDelete(req.params.id);
    if (!meal) return res.status(404).json({ message: 'Meal not found' });

    // Update daily budget
    const dateKey = new Date(meal.date);
    dateKey.setHours(0, 0, 0, 0);

    let dailyBudget = await DailyBudget.findOne({ date: dateKey });
    if (dailyBudget) {
      dailyBudget.calorieConsumed -= meal.calories;
      dailyBudget.proteinConsumed -= meal.protein;
      dailyBudget.carbsConsumed -= meal.carbs;
      dailyBudget.fatsConsumed -= meal.fats;
      dailyBudget.updatedAt = new Date();
      await dailyBudget.save();
    }

    res.json({ message: 'Meal deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all meals
router.get('/', async (req, res) => {
  try {
    const meals = await Meal.find().sort({ date: -1 });
    res.json(meals);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
