# VidTrackr Lite - Influencer Campaign Management Platform

### **Project: VidTrackr Lite - Influencer Campaign Management Platform**

**Summary:**
VidTrackr Lite is a modern, full-stack web application designed for marketing professionals to efficiently manage and analyze influencer marketing campaigns. It features a secure, multi-user environment where users can track campaign timelines, monitor influencer performance metrics in an intuitive Airtable-style grid, and generate AI-powered summaries to gain quick, actionable insights.

**Key Features Implemented:**

*   **Secure User Authentication & Data Isolation:** Built a complete authentication system with Firebase (Email/Password), including user registration, login, and profile management. All campaign data is stored securely and is isolated on a per-user basis using localStorage, ensuring privacy.
*   **Dynamic Campaign & Influencer Tracking:** Developed a robust system for creating, updating, and deleting campaigns and the influencers associated with them. The UI allows for seamless management of campaign details like name, date ranges, and influencer-specific data points.
*   **Interactive & Editable Data Grid:** The core feature is an Airtable-style table where users can perform rapid, inline editing of performance metrics (views, likes, comments) for each influencer. This was built using React state management to ensure a responsive and real-time feel.
*   **AI-Powered Performance Summaries (Genkit):** Integrated Google's Gemini Pro model using Genkit to create a "Smart Summary" feature. With one click, the system analyzes the performance data for a given campaign and generates a concise, insightful summary of key highlights and areas for improvement.
*   **Data Visualization & Dashboard:** Created a central dashboard that provides an at-a-glance overview of key statistics across all campaigns, including total views, likes, and comments. It features an interactive bar chart (built with Recharts) to visually compare performance across different campaigns.
*   **Professional UI/UX:** Designed and implemented a polished, professional user interface using **ShadCN UI** components and **Tailwind CSS**. The application is fully responsive, features a collapsible sidebar for navigation, and includes subtle animations and hover effects to enhance the user experience.
*   **Media Linking & CSV Export:** Included functionality for users to link local media files (like content screenshots) to each influencer post and to export campaign performance data to a CSV file for reporting and offline analysis.

**Technical Stack:**

*   **Frontend:** Next.js, React, TypeScript
*   **UI/Styling:** ShadCN UI, Tailwind CSS, Lucide Icons, Recharts (for charts)
*   **Authentication:** Firebase Authentication
*   **Generative AI:** Google Genkit (with Gemini Pro)
*   **State Management:** React Context API with `useReducer` for predictable state transitions.
*   **Deployment:** Configured for deployment on Firebase App Hosting.
