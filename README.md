# 🚀 BriefReady

### Understand More. Read Less. Be Ready.

**From vague project requests to development-ready requirements.**

<p align="center">
  <a href="https://briefready-ochre-eight.vercel.app/"><b>🌐 LIVE DEMO — TRY BRIEFREADY</b></a> |
  <a href="https://github.com/Aryan-Shelar/briefready"><b>💻 GitHub Repository</b></a>
</p>

BriefReady is an AI-powered project requirement intelligence platform designed to transform unstructured project descriptions and supported documents into clear, structured requirement analysis.

It helps developers, students, freelancers, and teams understand what a project actually requires before development begins.

**Our goal is simple: reduce assumptions, identify missing information, and bring clarity before writing code.**

---

## 🎯 Problem Statement

Many projects begin with vague or incomplete requirements.

Instructions such as "Build a modern website with all necessary features" may sound simple, but they leave important questions unanswered:

- What exactly should the website do?
- Which features are required?
- What are the project constraints?
- What information is still missing?
- Which details need clarification?

Starting development without answering these questions can lead to misunderstandings, scope changes, wasted time, and unnecessary rework.

## 💡 Our Solution

BriefReady uses AI to analyze project descriptions and supported documents, identifying what is clearly specified and what needs attention.

It organizes the analysis into three categories:

- ✅ **Confirmed** – Requirements explicitly stated in the input.
- ⚠️ **Unclear** – Requirements that are vague or need clarification.
- ❌ **Missing** – Important information that has not been provided.

BriefReady also categorizes findings into areas such as features, deliverables, constraints, dates, responsibilities, and content.

This gives users a clearer picture of their project before development starts.

---

## 📸 Application Screenshots

### 🏠 Homepage

![BriefReady Homepage](./screenshots/Homepage.png)

### 📝 Requirement Input Page

![BriefReady Requirement Input](./screenshots/inputpage.jpeg)

### 📊 AI Analysis Results

![BriefReady Analysis Results](./screenshots/output.jpeg)

---

## ✨ Key Features

- 📝 **Project Requirement Analysis** – Analyze project descriptions written in natural language.
- 📄 **Document Upload** – Provide supported documents for AI-powered requirement analysis.
- 🤖 **AI-Powered Processing** – Use Google Gemini to analyze project information.
- ✅ **Confirmed Requirements** – Identify details explicitly mentioned in the input.
- ⚠️ **Unclear Requirements** – Detect vague information that needs clarification.
- ❌ **Missing Requirements** – Highlight important information that has not been provided.
- 🔍 **Requirement Categorization** – Organize findings into features, deliverables, constraints, dates, responsibilities, and more.
- 📊 **Structured Results** – Display analysis in a clear and organized interface.

## 🌟 Why BriefReady?

General-purpose AI tools can also analyze project requirements. BriefReady focuses on making this particular process easier and more consistent.

| General AI Tools | BriefReady |
|---|---|
| General-purpose conversations | Purpose-built requirement analysis |
| Users need to structure prompts and results | Dedicated analysis workflow |
| Output format depends on the prompt | Confirmed / Unclear / Missing classification |
| Users organize findings themselves | Categorized requirement findings |

**BriefReady helps turn project understanding into a structured first step toward development.**

---

## 🛠️ Technology Stack

### Frontend
- Next.js 16
- React.js
- TypeScript
- Tailwind CSS

### UI & Animations
- Framer Motion
- Three.js
- Lucide Icons

### Backend & AI
- Node.js
- Express.js
- TypeScript
- Google Gemini API
- Zod for schema validation

### Tools & Deployment
- Git and GitHub
- pnpm
- Vercel

---

## ⚙️ How It Works

1. **User Input:** Enter a project description or provide a supported document.
2. **Backend Processing:** The Express.js backend receives and processes the input.
3. **AI Analysis:** Google Gemini analyzes the project requirements.
4. **Validation:** Zod validates the structured analysis response.
5. **Results:** The frontend displays categorized findings for the user.

### System Architecture

```text
              USER
                |
                v
        NEXT.JS FRONTEND
                |
                v
       EXPRESS.JS BACKEND
                |
                v
         INPUT PROCESSING
                |
                v
        GOOGLE GEMINI API
                |
                v
       STRUCTURED AI OUTPUT
                |
                v
         ZOD VALIDATION
                |
                v
        ANALYSIS RESULTS
                |
                v
              USER
```

---

## ⚙️ Installation and Setup

### Prerequisites
- Node.js
- pnpm
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/Aryan-Shelar/briefready.git
cd briefready
```

### 2. Set Up the Backend

```bash
cd backend
pnpm install
```

Create a `.env` file inside the backend folder:

```env
PORT=4000
FRONTEND_ORIGIN=http://localhost:3000
GEMINI_API_KEY=your_gemini_api_key
GEMINI_MODEL=your_gemini_model
```

Start the backend:

```bash
pnpm dev
```

### 3. Set Up the Frontend

Open a second terminal in the main project folder:

```bash
pnpm install
pnpm dev
```

Open the local development application at:

`http://localhost:3000`

**Note:** Localhost is only for local development. To use the deployed application, visit the Live Demo link at the top of this README.

---

## 📂 Project Structure

```text
briefready/
│
├── app/
├── components/
├── hooks/
├── lib/
├── public/
├── styles/
│
├── screenshots/
│   ├── Homepage.png
│   ├── inputpage.jpeg
│   └── output.jpeg
│
├── backend/
│   └── src/
│
├── package.json
└── README.md
```

---

## 🔐 Privacy & Security

- Keep API keys and environment variables private.
- Never commit `.env` files to GitHub.
- Avoid uploading sensitive or confidential documents unless you have reviewed the application's data-handling practices.

---

## 🚀 Future Enhancements

Our planned improvements for the next development phase:

### 1. Smart Requirement Prioritization
Prioritize critical missing and unclear requirements based on their impact.

### 2. AI-Generated Clarification Questions
Generate relevant questions to help users clarify project gaps and get better information from clients.

### 3. Interactive Project Brief Generator
Generate a structured project brief covering objectives, features, deliverables, constraints, and responsibilities.

---

## 👥 Team Syntax Error

**Hackathon Project – BriefReady**

- **Aryan Shelar** – Team Leader
- **Sarvesh Bhatambrekar** – Technical Lead

Built with curiosity, collaboration, and a passion for solving real-world problems.

---

## 📌 Project Status

The core application has been implemented, deployed, and tested with initial user feedback. Further improvements are planned.

## 📄 License

This project was developed as part of a hackathon initiative by Team Syntax Error.

---

<p align="center">
  <b>BriefReady 🚀</b>
  <br/>
  Understand More. Read Less. Be Ready.
  <br/><br/>
  <i>Clarity Before Code.</i>
  <br/><br/>
  <a href="https://briefready-ochre-eight.vercel.app/">Try BriefReady Now →</a>
</p>