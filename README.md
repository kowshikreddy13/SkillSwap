# SkillSwap 🚀

**SkillSwap** is a modern, student-centric skill exchange platform where knowledge is the primary currency. It gamifies the learning experience, allowing students to mentor each other, track progress, and earn rewards while building a vibrant community of learners.

![SkillSwap Dashboard](https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6)

## ✨ Key Features

-   **Intelligent Matching:** Powered by AI to suggest the best skill swaps based on your interests and expertise.
-   **Active Marketplace:** Browse through a variety of skills offered by other students.
-   **Learning Hub:** Track your ongoing swaps, progress, and hours learned.
-   **Gamified Experience:** Earn points, badges, and level up as you teach and learn.
-   **Responsive Design:** Fully optimized for both desktop and mobile viewing with a sleek dark/light mode.

## 🛠️ Tech Stack

-   **Frontend:** React (TypeScript)
-   **Build Tool:** Vite
-   **Styling:** Tailwind CSS
-   **AI Integration:** Google Gemini AI
-   **Icons & Assets:** Lucide React, Unsplash (Dynamic assets)

## 🚀 Getting Started

### Prerequisites

-   [Node.js](https://nodejs.org/) (v18 or higher recommended)

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/kowshikreddy13/SkillSwap.git
    cd SkillSwap
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    -   Copy `.env.example` to `.env.local`
    -   Add your **Gemini API Key** to `VITE_GEMINI_API_KEY`:
        ```bash
        VITE_GEMINI_API_KEY=your_actual_api_key_here
        ```
    -   *Get your API key at [Google AI Studio](https://aistudio.google.com/app/apikey)*

4.  **Run the development server:**
    ```bash
    npm run dev
    ```

5.  **Build for production:**
    ```bash
    npm run build
    ```

## 📜 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙌 Contributing

Contributions are welcome! Feel free to open issues or submit pull requests to improve the platform.
