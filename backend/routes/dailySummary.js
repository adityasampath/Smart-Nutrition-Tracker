const express = require('express');
const router = express.Router();
const DailyBudget = require('../models/DailyBudget');

// Get daily summary for today
router.get('/today', async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let dailyBudget = await DailyBudget.findOne({ date: today });
    
    if (!dailyBudget) {
      dailyBudget = new DailyBudget({
        date: today,
        calorieTarget: 2000,
        proteinTarget: 150,
        carbsTarget: 225,
        fatsTarget: 65,
      });
      await dailyBudget.save();
    }

    res.json(dailyBudget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get daily summary for a specific date
router.get('/:date', async (req, res) => {
  try {
    const targetDate = new Date(req.params.date);
    targetDate.setHours(0, 0, 0, 0);

    let dailyBudget = await DailyBudget.findOne({ date: targetDate });
    
    if (!dailyBudget) {
      dailyBudget = new DailyBudget({
        date: targetDate,
        calorieTarget: 2000,
        proteinTarget: 150,
        carbsTarget: 225,
        fatsTarget: 65,
      });
      await dailyBudget.save();
    }

    res.json(dailyBudget);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update targets for a specific date
router.put('/:date', async (req, res) => {
  try {
    const targetDate = new Date(req.params.date);
    targetDate.setHours(0, 0, 0, 0);

    let dailyBudget = await DailyBudget.findOne({ date: targetDate });
    
    if (!dailyBudget) {
      dailyBudget = new DailyBudget({ date: targetDate });
    }

    if (req.body.calorieTarget) dailyBudget.calorieTarget = req.body.calorieTarget;
    if (req.body.proteinTarget) dailyBudget.proteinTarget = req.body.proteinTarget;
    if (req.body.carbsTarget) dailyBudget.carbsTarget = req.body.carbsTarget;
    if (req.body.fatsTarget) dailyBudget.fatsTarget = req.body.fatsTarget;

    dailyBudget.updatedAt = new Date();
    await dailyBudget.save();

    res.json(dailyBudget);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
