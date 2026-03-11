# AI DETECT — AI Medical Symptom Checker

AI DETECT is a web-based medical symptom checker that analyzes user-reported symptoms to identify potential health conditions and provide general health guidance.

> **Disclaimer:** AI DETECT provides informational suggestions only and is not a substitute for professional medical advice, diagnosis, or treatment. Always consult a qualified healthcare provider.

## Features

- **Symptom Checker** — Select from 24+ symptoms and get an instant analysis of possible conditions ranked by severity (low, medium, high).
- **AI Chatbot** — Chat with an AI health assistant for general guidance on symptoms and health topics.
- **Dashboard** — Track your symptom check history over time.
- **User Authentication** — Sign up and log in to save your data locally.

## Conditions Covered

The analyzer covers 25+ conditions across severity levels:

| Severity | Examples |
|----------|----------|
| Low | Common Cold, Tension Headache, Seasonal Allergies |
| Medium | Influenza, Migraine, Food Poisoning, Bronchitis, Anemia |
| High | Pneumonia, COVID-19, Meningitis, Heart Attack, Stroke, Sepsis |

## Tech Stack

- **HTML5** / **CSS3** / **Vanilla JavaScript**
- [Inter](https://fonts.google.com/specimen/Inter) font (Google Fonts)
- [Font Awesome 6](https://fontawesome.com/) icons
- `localStorage` for client-side data persistence

## Getting Started

1. Clone the repository:
   ```bash
   git clone https://github.com/<your-username>/ai-detect.git
   ```
2. Open `index.html` in your browser — no build step or server required.

## Project Structure

```
├── index.html   # Main HTML markup (auth, home, checker, chatbot, dashboard)
├── script.js    # Application logic, symptom/condition data, chatbot responses
├── style.css    # Full styling with red/gray/white color palette
└── README.md
```

## Screenshots

<!-- Add screenshots here -->
<!-- ![Home Page](screenshots/home.png) -->

## License

This project is open source and available under the [MIT License](LICENSE).
