# DermaVision – Team Vision & Feature Alignment Survey

A team alignment survey created to help the DermaVision graduation project team collect opinions, discuss project direction, and agree on features, priorities, and implementation decisions.

## 🌐 Live Demo

**[Open DermaVision Team Survey](https://dermavision-team-survey.vercel.app/)**

## 📌 Project Overview

This is an internal survey website developed for the DermaVision graduation project team.

It allows team members to answer a structured questionnaire about the project's vision, MVP scope, user journey, AI assessment, monitoring features, UI/UX, and technical considerations.

The survey contains **44 questions** organized into **6 sections**.

## 🛠️ Technologies Used

- React
- Vite
- JavaScript
- CSS
- Formspree – form submission and email notifications
- Git & GitHub
- Vercel – deployment and hosting

## ✨ Main Features

- Responsive interface for desktop and mobile.
- Right-to-left (RTL) layout supporting Egyptian Arabic.
- Six organized survey sections.
- Question navigation and input validation.
- Review answers before submission.
- Form submission through Formspree.
- Submission success and error feedback.
- Prevention of duplicate submissions.
- Email notifications containing submitted answers.

## 📋 Survey Structure

The questionnaire covers:

- Project vision and target users.
- MVP scope and priorities.
- User journey and application features.
- AI inputs, outputs, and assessment.
- Monitoring, history, and reports.
- UI/UX and technical considerations.

## 🚀 Run Locally

### 1. Clone the repository

```bash
git clone https://github.com/Shahdasklany/dermavision-team-survey.git
```

### 2. Navigate to the project folder

```bash
cd dermavision-team-survey
```

### 3. Install dependencies

```bash
npm install
```

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/YOUR_FORM_ID
```

Replace the example endpoint with your own Formspree endpoint.

### 5. Start the development server

```bash
npm run dev
```

### 6. Build for production

```bash
npm run build
```

The production build is generated in the `dist` directory.

To preview the production build locally:

```bash
npm run preview
```

## 📧 Formspree Integration

The website uses Formspree to receive survey submissions and send email notifications.

Each submission includes:

- Respondent name and role.
- Submission date and time.
- Total number of questions and answered questions.
- Question labels and submitted answers.
- Survey schema version.

The Formspree endpoint is configured through the `VITE_FORMSPREE_ENDPOINT` environment variable.

For deployment, add this variable to the hosting platform's environment variables before building the project.

**Important:** Email notifications must be enabled in the Formspree dashboard.

## ☁️ Deployment

The project is deployed using **Vercel** and connected to the GitHub repository.

- **Live URL:** https://dermavision-team-survey.vercel.app/
- **Repository:** https://github.com/Shahdasklany/dermavision-team-survey
- **Production branch:** `main`
- **Build command:** `npm run build`
- **Output directory:** `dist`

New commits pushed to the `main` branch trigger automatic deployments through Vercel.

## 🔐 Environment Variables

The `.env` file contains the local Formspree endpoint configuration and should not be committed to GitHub.

The repository includes `.env.example` as a template.

For Vercel deployment, configure:

| Variable | Description |
|---|---|
| `VITE_FORMSPREE_ENDPOINT` | Formspree form endpoint |

Note: Vite environment variables prefixed with `VITE_` are included in the client-side build. Do not store private API keys or sensitive secrets in them.

## 🎓 Project Context

DermaVision is an AI-powered mobile application focused on eczema assessment and monitoring.

This survey website is an internal team coordination tool created to support discussion and alignment during the graduation project development process.

---

**Developed for the DermaVision Graduation Project Team.**