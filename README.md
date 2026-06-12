# FitVoice AI 🏋️‍♂️🤖

FitVoice AI is an AI-powered fitness assistant that generates personalized workout plans and nutrition recommendations through natural voice interactions. Users can communicate with an AI fitness coach and receive customized guidance tailored to their fitness goals, experience level, and dietary preferences.

## 🚀 Features

* 🎙️ Voice-based fitness consultation
* 🤖 AI-generated workout plans
* 🥗 Personalized nutrition recommendations
* 🔐 Secure authentication with Clerk
* ☁️ Real-time backend powered by Convex
* 🧠 Google Gemini AI integration
* 📱 Fully responsive modern UI
* ⚡ Fast and scalable Next.js application

## 🛠️ Tech Stack

### Frontend

* Next.js 15
* React 19
* TypeScript
* Tailwind CSS
* shadcn/ui
* Lucide React

### Backend

* Convex
* Clerk Authentication
* Vapi Voice AI

### AI

* Google Gemini 2.0 Flash

## 📂 Project Structure

```bash
src/
├── app/
│   ├── page.tsx
│   ├── generate-program/
│   ├── profile/
│   ├── sign-in/
│   └── sign-up/
│
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── ProfileHeader.tsx
│   ├── TerminalOverlay.tsx
│   └── ...
│
├── constants/
│
convex/
├── schema.ts
├── plans.ts
├── users.ts
├── http.ts
└── auth.config.ts
```

## ⚙️ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/fitvoice-ai.git
cd fitvoice-ai
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

Create a `.env.local` file:

```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

NEXT_PUBLIC_CONVEX_URL=

GEMINI_API_KEY=

CLERK_WEBHOOK_SECRET=

NEXT_PUBLIC_VAPI_WEB_TOKEN=
NEXT_PUBLIC_VAPI_WORKFLOW_ID=
```

### Run Development Server

```bash
npm run dev
```

Visit:

```txt
http://localhost:3000
```

## 🔄 How It Works

1. User signs in using Clerk.
2. User starts a voice conversation with the AI coach.
3. Vapi collects fitness information.
4. Convex HTTP Action receives user data.
5. Gemini generates:

   * Personalized workout plan
   * Personalized nutrition plan
6. Plans are stored in Convex.
7. Users can view their plans from the Profile page.

## 📸 Screenshots

Add screenshots of:

* Landing Page
* Voice Assistant Interface
* Generated Workout Plan
* Diet Plan Dashboard

## 🔒 Security

* Clerk Authentication
* Protected Routes
* Secure Convex Backend
* Environment Variable Protection

## 🎯 Future Improvements

* Progress Tracking
* BMI & Body Fat Analysis
* Exercise Demonstration Videos
* AI Chat Assistant
* Fitness Analytics Dashboard
* Workout History
* Mobile App Version

## 👨‍💻 Author

**Soham Mondal**

📧 Email: [sohammondal29@gmail.com](mailto:sohammondal29@gmail.com)

## 📄 License

This project is licensed under the MIT License.

---

Built with ❤️ using Next.js, Convex, Clerk, Vapi, and Gemini AI.
