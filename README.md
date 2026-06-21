# Smart Nutrition Tracker - MERN Stack Application

A full-stack web application for tracking daily nutrition intake with macronutrient monitoring, calorie budgeting, and meal history management.

## 🎯 Features

- **Food Logging**: Log food items with quantity tracking
- **Nutrient Scaling Algorithm**: Automatically scales nutrients based on portion size
- **Daily Calorie Budget Tracking**: Monitor daily calorie consumption vs target
- **Macronutrient Tracking**: Track Protein, Carbs, and Fats intake
- **Progress Bars**: Visual representation of nutrition progress
- **Dynamic Color Changes**: Progress bars change color from green → yellow → orange → red based on consumption levels
- **Warning Modal**: Alerts when calorie budget is exceeded
- **Meal History**: View and manage logged meals with delete functionality
- **Simulated Image Upload**: Food image upload interface (ready for integration)
- **Responsive Design**: Mobile-friendly interface

## 🏗️ Tech Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM

### Frontend
- **React** - UI library
- **Axios** - HTTP client
- **CSS3** - Styling with animations

## 📁 Project Structure

```
Quantiphi/
├── backend/
│   ├── models/
│   │   ├── Food.js
│   │   ├── Meal.js
│   │   └── DailyBudget.js
│   ├── routes/
│   │   ├── foods.js
│   │   ├── meals.js
│   │   └── dailySummary.js
│   ├── server.js
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── FoodLogger.js
    │   │   ├── DailyDashboard.js
    │   │   ├── MealHistory.js
    │   │   ├── ProgressBar.js
    │   │   ├── FoodLogger.css
    │   │   ├── DailyDashboard.css
    │   │   ├── MealHistory.css
    │   │   └── ProgressBar.css
    │   ├── App.js
    │   ├── App.css
    │   ├── index.js
    │   ├── index.css
    │   └── setupTests.js
    └── package.json
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Installation

#### 1. Clone and Navigate
```bash
cd Quantiphi
```

#### 2. Backend Setup
```bash
cd backend

# Install dependencies
npm install

# Create .env file with MongoDB URI
# Edit .env and set your MongoDB connection string
# MONGODB_URI=mongodb://localhost:27017/smart_nutrition_tracker
# PORT=5000

# Start backend server
npm run dev
# Server will run on http://localhost:5000
```

#### 3. Frontend Setup
```bash
# In a new terminal, from the root directory
cd frontend

# Install dependencies
npm install

# Start frontend development server
npm start
# Application will open at http://localhost:3000
```

## 🗄️ MongoDB Setup

### Local MongoDB
```bash
# Make sure MongoDB is running
mongod
```

### MongoDB Atlas (Cloud)
1. Create a free account at [mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Add your IP to the whitelist
4. Get your connection string
5. Update `.env` with your connection string

Example:
```
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/smart_nutrition_tracker?retryWrites=true&w=majority
```

## 🔄 API Endpoints

### Foods API
- `GET /api/foods` - Get all foods
- `GET /api/foods/:id` - Get specific food
- `POST /api/foods` - Create new food
- `GET /api/foods/search/:query` - Search foods

### Meals API
- `POST /api/meals` - Add new meal with nutrient scaling
- `GET /api/meals` - Get all meals
- `GET /api/meals/date/:date` - Get meals for specific date
- `DELETE /api/meals/:id` - Delete meal and update daily budget

### Daily Summary API
- `GET /api/daily-summary/today` - Get today's summary
- `GET /api/daily-summary/:date` - Get summary for specific date
- `PUT /api/daily-summary/:date` - Update daily targets

## 📊 Features Explained

### Nutrient Scaling Algorithm
When you log a food item with a specific quantity, the algorithm automatically calculates the actual nutrients:
```
Scaled Nutrient = (Base Nutrient / Serving Size) × Quantity
```

For example:
- Chicken breast: 165 cal per 100g
- Log 150g of chicken: 165 × (150/100) = 247.5 calories

### Dynamic Color Coding
Progress bars change color based on consumption percentage:
- **Green** (0-50%): Well under budget
- **Yellow** (50-80%): Getting close to budget
- **Orange** (80-100%): Approaching budget limit
- **Red** (>100%): Budget exceeded

### Budget Alerts
When you exceed your daily calorie budget, the app displays:
1. A warning banner at the top
2. An alert box on the dashboard
3. Visual indication in the progress bars

## 🎨 Customization

### Change Daily Targets
To update daily nutrition targets, you can modify the values in:
1. `DailyBudget` model (default values)
2. Add a settings page to the frontend (future feature)

Current defaults:
- Calories: 2000 kcal
- Protein: 150g
- Carbs: 225g
- Fats: 65g

### Add More Foods
The app includes 10 sample foods. To add more:
1. Modify the `SAMPLE_FOODS` array in `FoodLogger.js`
2. Or add foods to MongoDB and fetch them via API

## 🔐 Security Notes

- Use environment variables for sensitive data (.env)
- Validate all inputs on both frontend and backend
- Never commit .env files with real credentials
- Use HTTPS in production

## 🚢 Deployment

### Backend Deployment (Heroku/Railway)
```bash
# Set up environment variables in your hosting platform
# Push to deployment platform
```

### Frontend Deployment (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the build folder
```

## 🐛 Troubleshooting

### MongoDB Connection Issues
- Check if MongoDB is running
- Verify connection string in .env
- Ensure IP is whitelisted (if using MongoDB Atlas)

### CORS Errors
- Check backend is running on port 5000
- Verify proxy setting in frontend `package.json`

### Port Already in Use
```bash
# Find and kill process using port 5000
lsof -i :5000
kill -9 <PID>
```

## 📝 Future Enhancements

- [ ] User authentication and profiles
- [ ] Multi-day tracking and charts
- [ ] Food database integration (USDA)
- [ ] Actual image upload and storage
- [ ] Customizable daily targets
- [ ] Export nutrition reports
- [ ] Mobile app version
- [ ] Social sharing features
- [ ] AI-based meal suggestions

## 📄 License

MIT License

## 👤 Support

For issues and questions, please create an issue in the project repository.

---

**Happy tracking! 🥗**
