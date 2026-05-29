# 🍔 Food Image Classifier

A deep learning-powered web application that classifies food images directly in the browser using TensorFlow.js.

Users can upload an image of food, and the model will predict its category along with confidence scores for each supported class.

## 🚀 Live Demo

[View Demo](https://food-image-classifier.netlify.app)

## ✨ Features

- Upload food images directly from your device
- Real-time image classification in the browser
- Confidence score visualization
- Responsive modern UI
- Client-side inference using TensorFlow.js
- No backend required

## 🍽️ Supported Categories

- 🥔 Baked Potato
- 🍗 Crispy Chicken
- 🍩 Donut
- 🍕 Pizza
- 🥪 Sandwich

## 🧠 Model Information

The model was trained using **TensorFlow/Keras** with **EfficientNetB0** as the feature extractor and later converted to **TensorFlow.js** for browser deployment.

### Training Pipeline

- Image Augmentation
- Transfer Learning with EfficientNetB0
- Fine-Tuning
- TensorFlow.js Conversion

## 🛠️ Technologies Used

### Frontend

- React
- Vite
- CSS3

### Machine Learning

- TensorFlow
- TensorFlow.js
- EfficientNetB0

## 📂 Project Structure

```text
food-image-classifier/
├── public/
│   └── tfjs_model/
├── src/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── package.json
└── README.md
```

## ⚙️ Installation

Clone the repository:

```bash
git clone https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
```

Navigate to the project folder:

```bash
cd food-image-classifier
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build for production:

```bash
npm run build
```

## 📊 Prediction Output

The application displays:

- Predicted food category
- Confidence percentage
- Confidence comparison across all supported classes

## ⚠️ Notes

This project is intended for educational and portfolio purposes.

Prediction accuracy may vary depending on:

- Image quality
- Lighting conditions
- Camera angle
- Training data limitations

## 👩‍💻 Author

Michelle Anditio

- LinkedIn: https://www.linkedin.com/in/michelle-anditio
- GitHub: https://github.com/Michelle-Anditio

---

Built with ❤️ using React, TensorFlow.js, and Deep Learning.
