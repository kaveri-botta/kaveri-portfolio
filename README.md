# Kaveri Botta — Data Analyst Portfolio Website

A modern, professional, recruiter-focused **Data Analyst portfolio website** tailored for **Kaveri Botta**, a B.Tech Computer Science & Engineering graduate (2026) seeking entry-level Data Analyst, Junior Data Analyst, Reporting Analyst, or Analytics Associate roles.

---

## 🌟 Highlights & Features

- **Recruiter 30-Second UX**: Fast-reading information hierarchy designed specifically for recruiters and hiring managers from top consulting and tech firms (Deloitte, EY, Accenture, TCS, Cognizant, etc.).
- **Modern Analytics Aesthetic**: Clean white/light theme with subtle dark elements, polished SaaS dashboard widgets, and typography powered by *Plus Jakarta Sans* and *JetBrains Mono*.
- **Interactive Project Filtering**: Filter projects by technology: **All**, **Excel**, **Power BI**, **SQL / MySQL**, and **Python**.
- **Interactive Case Study Modals**: In-depth analytical case studies with problem statements, data cleaning pipelines, business KPIs, takeaways, and SQL / Excel formula snippets.
- **Featured Spotlight**: Dedicated showcase for the **HR Recruitment Analytics Dashboard**.
- **Factual & Accurate**: Strictly includes only factual data, avoiding fake statistics, fake companies, or arbitrary skill percentages.
- **Accessible & Responsive**: Fully responsive across mobile, tablet, laptop, and 4K displays.
- **Instant Copy Email & Working Contact Form**: Quick copy tooltips and client-side validated form dispatch.

---

## 📁 Project File Structure

```
Kaveri portfolio/
├── index.html              # Main semantic HTML5 webpage with all sections
├── css/
│   ├── style.css           # Core styling, design tokens, typography & reset
│   └── components.css      # Component layouts, cards, modals, badges & responsive CSS
├── js/
│   └── app.js              # Interactivity: filtering, modal injection, copy actions & form validation
├── resume/
│   ├── README.md           # Instructions on updating the PDF resume
│   └── Kaveri_Botta_Data_Analyst.pdf # Resume PDF placeholder
└── README.md               # Documentation and quick start guide
```

---

## 🚀 How to Run & Customize

### 1. Run Locally
Simply double-click `index.html` or open it in any modern web browser (Chrome, Edge, Firefox, Safari).
Alternatively, use VS Code Live Server or run a quick local server:
```bash
# Python 3
python -m http.server 8000
```
Then visit: `http://localhost:8000`

### 2. Replacing Placeholders
- **Resume**: Replace `resume/Kaveri_Botta_Data_Analyst.pdf` with your actual PDF resume.
- **LinkedIn / GitHub**: Update the `href="https://www.linkedin.com"` and `href="https://github.com"` in `index.html` with your actual profile URLs.
- **Email**: Update `kaveri.botta@example.com` in `index.html` and `js/app.js` with your personal email.

### 3. Free Deployment to GitHub Pages
1. Push this repository to GitHub.
2. Go to **Settings** > **Pages**.
3. Under **Branch**, select `main` and `/ (root)`.
4. Click **Save**. Your site will be live on `https://<your-username>.github.io/<repo-name>/` in under a minute!
