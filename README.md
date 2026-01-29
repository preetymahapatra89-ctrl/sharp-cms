# Next.js Blog Website (with Strapi CMS)

A modern, responsive blog website built using **Next.js** and **Strapi (Headless CMS)**.  
The project includes blog listing, pagination, search functionality, blog details pages, contact form integration, and unit testing.

---

## 🚀 Features

- ⚡ Built with **Next.js (App Router)**
- 🧠 **Strapi Headless CMS** for content management
- 📝 Blog listing with:
  - Pagination
  - Search functionality
- 📄 Blog details page (using `documentId`)
- 📬 Contact form with API integration
- 🧪 Unit testing using **Jest** & **React Testing Library**
- 🎨 Styled using **Tailwind CSS**
- 🌙 Supports scalable and maintainable project structure

---

## 🛠️ Tech Stack

- **Frontend:** Next.js, React, TypeScript
- **Backend CMS:** Strapi
- **Styling:** Tailwind CSS
- **Testing:** Jest, React Testing Library
- **API Communication:** Fetch API
- **Version Control:** Git

---

## ⚙️ Setup Instructions

- **Clone the Repository:**
  - git clone https://bitbucket.org/<preety89/sharp-cms/branch/sharpcms_29012026.git
  - cd sharpcms_29012026
- **Install Dependencies:** npm install
- **Run the Development Server:** npm run dev
- The application will be available at http://localhost:3000

---

## 🔐 Environment Variables

- Create a .env.local file in the root of the project:
  - **STRAPI_URL:** Strapi Base URL (Server-side) is used for server-side API calls
  - **NEXT_PUBLIC_STRAPI_URL:** Public Strapi URL (Client-side) is exposed to the browser
  - **STRAPI_API_TOKEN:** Secure access token generated in Strapi to authenticate API requests

---

## 🚀 Deployment

- Frontend Deployment (Vercel)
  - Push the repository to Bitbucket or GitHub
  - Import the project into Vercel
  - Add environment variables in Vercel Dashboard
    - **STRAPI_URL:** https://loved-basketball-ffd59e3dd7.strapiapp.com
    - **NEXT_PUBLIC_STRAPI_URL:** https://loved-basketball-ffd59e3dd7.strapiapp.com
  - Deploy

  ***
