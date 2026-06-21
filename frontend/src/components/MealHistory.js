import React from 'react';
import './MealHistory.css';

function MealHistory({ meals, onDeleteMeal }) {
  const getMealIcon = (mealType) => {
    const icons = {
      breakfast: '🌅',
      lunch: '🍽️',
      dinner: '🌙',
      snack: '🥜',
    };
    return icons[mealType] || '🍴';
  };

  const groupMealsByType = () => {
    const grouped = {
      breakfast: [],
      lunch: [],
      dinner: [],
      snack: [],
    };

    meals.forEach((meal) => {
      if (grouped[meal.mealType]) {
        grouped[meal.mealType].push(meal);
      }
    });

    return grouped;
  };

  const groupedMeals = groupMealsByType();

  return (
    <div className="history-container">
      <div className="history-content">
        <h2>Meal History</h2>
        <p className="history-date">
          {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </p>

        {meals.length === 0 ? (
          <div className="empty-history">
            <p>No meals logged yet. Start adding meals to see them here!</p>
          </div>
        ) : (
          <div className="meal-sections">
            {Object.keys(groupedMeals).map((mealType) => (
              groupedMeals[mealType].length > 0 && (
                <div key={mealType} className="meal-section">
                  <h3 className="meal-type-header">
                    {getMealIcon(mealType)} {mealType.charAt(0).toUpperCase() + mealType.slice(1)}
                  </h3>
                  <div className="meals-list">
                    {groupedMeals[mealType].map((meal) => (
                      <div key={meal._id} className="meal-item">
                        <div className="meal-info">
                          <h4 className="meal-food-name">{meal.foodName}</h4>
                          <p className="meal-details">
                            {meal.quantity}g • {meal.calories} kcal
                          </p>
                          <div className="meal-macros">
                            <span className="macro-badge">P: {meal.protein}g</span>
                            <span className="macro-badge">C: {meal.carbs}g</span>
                            <span className="macro-badge">F: {meal.fats}g</span>
                          </div>
                        </div>
                        <button
                          className="delete-btn"
                          onClick={() => onDeleteMeal(meal._id)}
                          title="Delete meal"
                        >
                          🗑️
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default MealHistory;
