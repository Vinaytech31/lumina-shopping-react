# 🛍️ Lumina Shopping - Premium AI E-Commerce Experience

Lumina Shopping is a state-of-the-art e-commerce platform that blends sophisticated design with cutting-edge AI integration. Built with **React 19** and **Vite**, it offers a seamless, high-performance shopping journey, featuring a curated "Vintage Styles" aesthetic and an intelligent AI shopping curator powered by Google Gemini.

---

## Home Page : ![alt text](<Screenshot 2026-05-14 131447-1.png>)

## ✨ Key Features

### 🛒 Seamless Shopping Experience
- **Curated Collections**: Browse through diverse categories including Electronics, Fashion, Home Decor, Sports & Gym, Beauty, and Books.
- **Advanced Discovery**: Real-time search and category filtering for effortless product navigation.
- **Interactive Cart**: Dynamic cart management with real-time quantity updates and persistence.
- **Smart Checkout**: A streamlined, multi-step checkout process with shipping validation.

### 🤖 AI Shopping Curator
- **Conversational Assistant**: An integrated AI concierge that helps users find products, navigate categories, and discover trends.
- **Smart Navigation**: AI-driven site navigation (e.g., "Take me to the fashion section" or "Show me home decor").
- **Personalized Recommendations**: Context-aware product suggestions based on our curated inventory.

### 👤 User & Admin Ecosystem
- **User Profiles**: Personalized dashboards to track order history and manage account details.
- **Admin Command Center**: A comprehensive dashboard featuring real-time sales analytics (powered by Recharts), inventory management, and order tracking.
- **State Persistence**: Full local state persistence using LocalStorage for a consistent experience across sessions.

---

## 🛠️ Tech Stack

- **Frontend**: [React 19](https://react.dev/), [TypeScript](https://www.typescriptlang.org/)
- **Build Tool**: [Vite](https://vitejs.dev/)
- **AI Integration**: [Google Gemini API](https://ai.google.dev/)
- **Data Visualization**: [Recharts](https://recharts.org/)
- **Styling**: Vanilla CSS (Modern aesthetic with glassmorphism and smooth micro-animations)
- **Icons**: Custom SVG icons and premium UI elements

---

## 📂 Folder Structure

```text
Lumina shopping/
├── components/         # Reusable UI components (Navbar, Footer, AI Assistant)
├── pages/              # Main application views (Home, Shop, Admin, Profile, etc.)
├── constants.tsx       # Mock data engine and application constants
├── types.ts            # Global TypeScript interfaces and types
├── index.css           # Global design system and modern styling tokens
├── App.tsx             # Root component with main routing and state logic
├── index.tsx           # Application entry point
├── .env.local          # Environment configuration
└── vite.config.ts      # Vite configuration
```

---

## 🚀 Installation Steps

1. **Clone the Repository**
   ```bash
   git clone https://github.com/Vinaytech31/lumina-shopping-react.git
   cd lumina-shopping-react
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Configure Environment Variables**
   Create a `.env.local` file in the root directory and add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```

4. **Run the Development Server**
   ```bash
   npm run dev
   ```

5. **Build for Production**
   ```bash
   npm run build
   ```

---

## 🔑 Environment Variables

The application requires the following environment variable for the AI Assistant to function:

| Variable | Description |
| :--- | :--- |
| `GEMINI_API_KEY` | Your Google Gemini API Key. Get it from [Google AI Studio](https://aistudio.google.com/). |

---

## 📡 API Interaction

The application primarily operates as a frontend-driven platform with the following external interaction:

- **Google Gemini API**: Used for processing conversational queries in the `AIAssistant` component.
  - **Endpoint**: `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent`
  - **Method**: `POST`
  - **Functionality**: Natural language processing, navigation command generation, and product recommendations.

---

## 🌐 Deployment

This project is optimized for deployment on platforms like **Vercel**, **Netlify**, or **GitHub Pages**. 

1. Ensure the `GEMINI_API_KEY` is set in your deployment platform's environment variables.
2. The build command is `npm run build`.
3. The output directory is `dist/`.

---

## 🔮 Future Improvements

- [ ] **Backend Integration**: Implement a robust Node.js/Express backend for real-time inventory and user management.
- [ ] **Payments**: Integrate Stripe or PayPal for actual transaction processing.
- [ ] **Wishlist**: Add a "Save for Later" feature for guest and logged-in users.
- [ ] **Multilingual Support**: Implement i18n for a global shopping experience.
- [ ] **Dark Mode**: Add a toggle for a native dark theme experience.

---

## ✍️ Author

**Vinay**
- GitHub: [@Vinaytech31](https://github.com/Vinaytech31)
- Project Repository: [Lumina Shopping](https://github.com/Vinaytech31/lumina-shopping-react)

---
<div align="center">
  Built with ❤️ for the future of E-Commerce.
</div>
