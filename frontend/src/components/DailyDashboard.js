import React, { useMemo } from 'react';
import ProgressBar from './ProgressBar';
import './DailyDashboard.css';

function DailyDashboard({ budget, meals }) {
  const stats = useMemo(() => {
    return {
      caloriePercentage: Math.round((budget.calorieConsumed / budget.calorieTarget) * 100),
      proteinPercentage: Math.round((budget.proteinConsumed / budget.proteinTarget) * 100),
      carbsPercentage: Math.round((budget.carbsConsumed / budget.carbsTarget) * 100),
      fatsPercentage: Math.round((budget.fatsConsumed / budget.fatsTarget) * 100),
    };
  }, [budget]);

  const getColorBasedOnPercentage = (percentage) => {
    if (percentage <= 50) return '#4CAF50'; // Green
    if (percentage <= 80) return '#FFC107'; // Yellow
    if (percentage <= 100) return '#FF9800'; // Orange
    return '#F44336'; // Red
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-content">
        <div className="summary-card">
          <h2>Today's Summary</h2>
          <p className="date">{new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</p>
          <p className="meal-count">Meals logged: {meals.length}</p>
        </div>

        <div className="macros-grid">
          <div className="macro-card">
            <h3>Calories</h3>
            <div className="macro-display">
              <span className="consumed">{budget.calorieConsumed}</span>
              <span className="separator">/</span>
              <span className="target">{budget.calorieTarget}</span>
            </div>
            <ProgressBar
              current={budget.calorieConsumed}
              target={budget.calorieTarget}
              label="kcal"
              color={getColorBasedOnPercentage(stats.caloriePercentage)}
            />
            <div className="percentage-display">
              {stats.caloriePercentage}% of daily goal
              {stats.caloriePercentage > 100 && (
                <span className="excess"> (+{Math.round(budget.calorieConsumed - budget.calorieTarget)})</span>
              )}
            </div>
          </div>

          <div className="macro-card">
            <h3>Protein</h3>
            <div className="macro-display">
              <span className="consumed">{budget.proteinConsumed}</span>
              <span className="separator">/</span>
              <span className="target">{budget.proteinTarget}</span>
            </div>
            <ProgressBar
              current={budget.proteinConsumed}
              target={budget.proteinTarget}
              label="g"
              color={getColorBasedOnPercentage(stats.proteinPercentage)}
            />
            <div className="percentage-display">
              {stats.proteinPercentage}% of daily goal
              {stats.proteinPercentage > 100 && (
                <span className="excess"> (+{Math.round((budget.proteinConsumed - budget.proteinTarget) * 10) / 10}g)</span>
              )}
            </div>
          </div>

          <div className="macro-card">
            <h3>Carbs</h3>
            <div className="macro-display">
              <span className="consumed">{budget.carbsConsumed}</span>
              <span className="separator">/</span>
              <span className="target">{budget.carbsTarget}</span>
            </div>
            <ProgressBar
              current={budget.carbsConsumed}
              target={budget.carbsTarget}
              label="g"
              color={getColorBasedOnPercentage(stats.carbsPercentage)}
            />
            <div className="percentage-display">
              {stats.carbsPercentage}% of daily goal
              {stats.carbsPercentage > 100 && (
                <span className="excess"> (+{Math.round((budget.carbsConsumed - budget.carbsTarget) * 10) / 10}g)</span>
              )}
            </div>
          </div>

          <div className="macro-card">
            <h3>Fats</h3>
            <div className="macro-display">
              <span className="consumed">{budget.fatsConsumed}</span>
              <span className="separator">/</span>
              <span className="target">{budget.fatsTarget}</span>
            </div>
            <ProgressBar
              current={budget.fatsConsumed}
              target={budget.fatsTarget}
              label="g"
              color={getColorBasedOnPercentage(stats.fatsPercentage)}
            />
            <div className="percentage-display">
              {stats.fatsPercentage}% of daily goal
              {stats.fatsPercentage > 100 && (
                <span className="excess"> (+{Math.round((budget.fatsConsumed - budget.fatsTarget) * 10) / 10}g)</span>
              )}
            </div>
          </div>
        </div>

        {budget.calorieConsumed > budget.calorieTarget && (
          <div className="alert-box">
            <h3>⚠️ Budget Alert</h3>
            <p>You have exceeded your daily calorie budget by <strong>{Math.round(budget.calorieConsumed - budget.calorieTarget)} calories</strong>.</p>
            <p>Consider adjusting your remaining meals to stay within budget.</p>
          </div>
        )}

        {meals.length === 0 && (
          <div className="empty-state">
            <p>No meals logged yet. Start by adding a food item!</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default DailyDashboard;
