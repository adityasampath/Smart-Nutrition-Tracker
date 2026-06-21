const mongoose = require('mongoose');

const dailyBudgetSchema = new mongoose.Schema({
  date: {
    type: Date,
    required: true,
    unique: true,
  },
  calorieTarget: {
    type: Number,
    default: 2000,
  },
  proteinTarget: {
    type: Number,
    default: 150,
  },
  carbsTarget: {
    type: Number,
    default: 225,
  },
  fatsTarget: {
    type: Number,
    default: 65,
  },
  calorieConsumed: {
    type: Number,
    default: 0,
  },
  proteinConsumed: {
    type: Number,
    default: 0,
  },
  carbsConsumed: {
    type: Number,
    default: 0,
  },
  fatsConsumed: {
    type: Number,
    default: 0,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  updatedAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('DailyBudget', dailyBudgetSchema);
