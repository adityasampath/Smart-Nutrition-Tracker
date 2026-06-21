import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './FoodLogger.css';

const SAMPLE_FOODS = [
  { id: 1, name: 'Apple', calories: 52, protein: 0.3, carbs: 14, fats: 0.2, servingSize: '100g' },
  { id: 2, name: 'Banana', calories: 89, protein: 1.1, carbs: 23, fats: 0.3, servingSize: '100g' },
  { id: 3, name: 'Chicken Breast', calories: 165, protein: 31, carbs: 0, fats: 3.6, servingSize: '100g' },
  { id: 4, name: 'Brown Rice', calories: 112, protein: 2.6, carbs: 24, fats: 0.9, servingSize: '100g' },
  { id: 5, name: 'Broccoli', calories: 34, protein: 2.8, carbs: 7, fats: 0.4, servingSize: '100g' },
  { id: 6, name: 'Salmon', calories: 208, protein: 22, carbs: 0, fats: 13, servingSize: '100g' },
  { id: 7, name: 'Sweet Potato', calories: 86, protein: 1.6, carbs: 20, fats: 0.1, servingSize: '100g' },
  { id: 8, name: 'Egg', calories: 155, protein: 13, carbs: 1.1, fats: 11, servingSize: '100g' },
  { id: 9, name: 'Almonds', calories: 579, protein: 21, carbs: 22, fats: 50, servingSize: '100g' },
  { id: 10, name: 'Greek Yogurt', calories: 59, protein: 10, carbs: 3.3, fats: 0.4, servingSize: '100g' },
];

function FoodLogger({ onAddMeal, onClose }) {
  const [selectedFood, setSelectedFood] = useState(null);
  const [quantity, setQuantity] = useState('100');
  const [mealType, setMealType] = useState('lunch');
  const [searchTerm, setSearchTerm] = useState('');
  const [filteredFoods, setFilteredFoods] = useState(SAMPLE_FOODS);
  const [scaledNutrients, setScaledNutrients] = useState(null);

  useEffect(() => {
    const filtered = SAMPLE_FOODS.filter(food =>
      food.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredFoods(filtered);
  }, [searchTerm]);

  useEffect(() => {
    if (selectedFood && quantity) {
      const factor = parseFloat(quantity) / 100;
      setScaledNutrients({
        calories: Math.round(selectedFood.calories * factor),
        protein: Math.round(selectedFood.protein * factor * 10) / 10,
        carbs: Math.round(selectedFood.carbs * factor * 10) / 10,
        fats: Math.round(selectedFood.fats * factor * 10) / 10,
      });
    }
  }, [selectedFood, quantity]);

  const handleAddMeal = () => {
    if (!selectedFood || !quantity) {
      alert('Please select a food and enter quantity');
      return;
    }

    onAddMeal({
      foodName: selectedFood.name,
      quantity: parseFloat(quantity),
      unit: 'g',
      mealType,
      baseNutrients: {
        calories: selectedFood.calories,
        protein: selectedFood.protein,
        carbs: selectedFood.carbs,
        fats: selectedFood.fats,
      },
      date: new Date(),
    });
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Add Food to Your Meal</h2>
          <button className="close-btn" onClick={onClose}>✕</button>
        </div>

        <div className="modal-body">
          <div className="form-group">
            <label>Search or Select Food:</label>
            <input
              type="text"
              placeholder="Search foods..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="form-group">
            <label>Food List:</label>
            <div className="food-list">
              {filteredFoods.map((food) => (
                <div
                  key={food.id}
                  className={`food-item ${selectedFood?.id === food.id ? 'selected' : ''}`}
                  onClick={() => setSelectedFood(food)}
                >
                  <div className="food-name">{food.name}</div>
                  <div className="food-stats">
                    {food.calories} cal | {food.protein}g protein | {food.carbs}g carbs | {food.fats}g fat
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="form-row">
            <div className="form-group">
              <label>Quantity (grams):</label>
              <input
                type="number"
                value={quantity}
                onChange={(e) => setQuantity(e.target.value)}
                className="form-input"
                min="1"
                max="1000"
              />
            </div>

            <div className="form-group">
              <label>Meal Type:</label>
              <select
                value={mealType}
                onChange={(e) => setMealType(e.target.value)}
                className="form-select"
              >
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snack">Snack</option>
              </select>
            </div>
          </div>

          {selectedFood && scaledNutrients && (
            <div className="nutrition-preview">
              <h3>Nutrition Preview (for {quantity}g):</h3>
              <div className="nutrition-grid">
                <div className="nutrition-item">
                  <span className="nutrition-label">Calories</span>
                  <span className="nutrition-value">{scaledNutrients.calories}</span>
                </div>
                <div className="nutrition-item">
                  <span className="nutrition-label">Protein</span>
                  <span className="nutrition-value">{scaledNutrients.protein}g</span>
                </div>
                <div className="nutrition-item">
                  <span className="nutrition-label">Carbs</span>
                  <span className="nutrition-value">{scaledNutrients.carbs}g</span>
                </div>
                <div className="nutrition-item">
                  <span className="nutrition-label">Fats</span>
                  <span className="nutrition-value">{scaledNutrients.fats}g</span>
                </div>
              </div>
            </div>
          )}

          <div className="image-upload-section">
            <label>📸 Upload Food Image (Optional):</label>
            <input type="file" accept="image/*" className="file-input" />
            <p className="image-info">Simulated image upload - images are not stored in this version</p>
          </div>
        </div>

        <div className="modal-footer">
          <button className="btn-cancel" onClick={onClose}>Cancel</button>
          <button className="btn-add" onClick={handleAddMeal}>Add to Meal</button>
        </div>
      </div>
    </div>
  );
}

export default FoodLogger;
