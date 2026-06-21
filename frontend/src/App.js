import React, { useState, useEffect } from 'react';
import axios from 'axios';
import FoodLogger from './components/FoodLogger';
import DailyDashboard from './components/DailyDashboard';
import MealHistory from './components/MealHistory';
import './App.css';

function App() {
  const [dailyBudget, setDailyBudget] = useState(null);
  const [meals, setMeals] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [showWarning, setShowWarning] = useState(false);
  const [warningMessage, setWarningMessage] = useState('');
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    fetchDailyBudget();
    fetchMeals();
  }, []);

  const fetchDailyBudget = async () => {
    try {
      const response = await axios.get('/api/daily-summary/today');
      setDailyBudget(response.data);
    } catch (error) {
      console.error('Error fetching daily budget:', error);
    }
  };

  const fetchMeals = async () => {
    try {
      const today = new Date().toISOString().split('T')[0];
      const response = await axios.get(`/api/meals/date/${today}`);
      setMeals(response.data);
    } catch (error) {
      console.error('Error fetching meals:', error);
    }
  };

  const handleAddMeal = async (mealData) => {
    try {
      await axios.post('/api/meals', mealData);
      
      // Check if calorie budget exceeded
      fetchDailyBudget();
      fetchMeals();
      
      // Show warning if exceeded
      const updatedBudget = await axios.get('/api/daily-summary/today');
      if (updatedBudget.data.calorieConsumed > updatedBudget.data.calorieTarget) {
        setWarningMessage(`⚠️ You have exceeded your daily calorie budget by ${Math.round(updatedBudget.data.calorieConsumed - updatedBudget.data.calorieTarget)} calories!`);
        setShowWarning(true);
        setTimeout(() => setShowWarning(false), 4000);
      }
      
      setShowModal(false);
    } catch (error) {
      console.error('Error adding meal:', error);
      alert('Failed to add meal');
    }
  };

  const handleDeleteMeal = async (mealId) => {
    if (window.confirm('Are you sure you want to delete this meal?')) {
      try {
        await axios.delete(`/api/meals/${mealId}`);
        fetchDailyBudget();
        fetchMeals();
      } catch (error) {
        console.error('Error deleting meal:', error);
        alert('Failed to delete meal');
      }
    }
  };

  return (
    <div className="app-container">
      <div className="app-wrapper">
        <header className="app-header">
          <h1>🥗 Smart Nutrition Tracker</h1>
          <p>Track your daily nutrition intake with precision</p>
        </header>

        {showWarning && (
          <div className="warning-alert">
            {warningMessage}
          </div>
        )}

        <nav className="tab-navigation">
          <button 
            className={`tab-button ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            Dashboard
          </button>
          <button 
            className={`tab-button ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            Meal History
          </button>
          <button 
            className="tab-button add-meal-btn"
            onClick={() => setShowModal(true)}
          >
            + Add Food
          </button>
        </nav>

        {activeTab === 'dashboard' && dailyBudget && (
          <DailyDashboard budget={dailyBudget} meals={meals} />
        )}

        {activeTab === 'history' && (
          <MealHistory meals={meals} onDeleteMeal={handleDeleteMeal} />
        )}

        {showModal && (
          <FoodLogger 
            onAddMeal={handleAddMeal} 
            onClose={() => setShowModal(false)}
          />
        )}
      </div>
    </div>
  );
}

export default App;
