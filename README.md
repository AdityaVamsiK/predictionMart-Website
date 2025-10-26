# PredictionMart Landing Page

A modern, single-page landing site for PredictionMart - a prediction market platform that empowers investors and analysts to forecast outcomes using market intelligence.

## 🌟 Features

- **Modern Design**: Clean, professional interface inspired by leading prediction market platforms
- **Interactive Calculator**: Payoff calculator to help users understand potential profits/losses
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile devices
- **Smooth Animations**: Scroll-triggered animations for engaging user experience
- **Educational Content**: Clear explanations of prediction markets with real-world examples

## 📁 Project Structure

```
Prediction-mart/
├── index.html      # Main HTML file
├── app.js         # JavaScript for interactivity
└── README.md      # Project documentation
```

## 🚀 Getting Started

### Option 1: Open Directly in Browser
Simply open `index.html` in your web browser.

### Option 2: Using a Local Server (Recommended)

**Python 3:**
```bash
python -m http.server 8000
```

**Python 2:**
```bash
python -m SimpleHTTPServer 8000
```

**Node.js (with http-server):**
```bash
npx http-server
```

Then navigate to `http://localhost:8000` in your browser.

## 📋 Sections

1. **Hero Section**: Mission statement with call-to-action
2. **About**: Explanation of prediction markets
3. **How It Works**: 3-step process guide
4. **Examples**: Real-world transaction scenarios
5. **Calculator**: Interactive payoff calculator widget
6. **Target Customers**: Customer personas
7. **Footer**: Links and legal information

## 🎨 Technologies Used

- **Tailwind CSS**: Utility-first CSS framework (CDN)
- **Font Awesome**: Icons
- **Vanilla JavaScript**: No frameworks required

## 🔧 Customization

### Colors
The color scheme can be modified in the `<head>` section of `index.html`:

```javascript
colors: {
    primary: '#3b82f6',    // Blue
    secondary: '#8b5cf6',  // Purple
}
```

### Content
Edit the HTML directly to update:
- Headlines
- Descriptions
- Example scenarios
- Customer personas

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 📄 License

This project is open source and available for modification and distribution.

## 🎯 Next Steps

Consider adding:
- Contact form
- Blog section
- API integration for live market data
- User authentication
- Additional interactive widgets

---

Built with ❤️ for PredictionMart
