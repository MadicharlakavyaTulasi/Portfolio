# Kavya Tulasi Madicharla - Personal Portfolio Website

A responsive personal portfolio website built using **HTML5**, **CSS3**, and a small amount of vanilla **JavaScript**, showcasing professional experience, technical skills, projects, certifications, and contact information.

## About the Project

This portfolio website serves as a central platform to present my professional profile as a QA Automation Engineer. The website highlights my experience in test automation, technical expertise, certifications, and project contributions — themed visually around the language of test suites (pass/fail states, terminal output, test assertions).

## Portfolio Objectives

* Showcase professional summary and technical expertise
* Highlight work experience and achievements
* Present projects and certifications
* Provide easy access to professional profiles
* Enable recruiters and collaborators to connect

---

## Technologies Used

* HTML5
* CSS3
* Vanilla JavaScript (mobile nav toggle, hero terminal animation)

---

## Project Structure

```text
portfolio-website/
│── index.html
│── css/
│   └── style.css
│── js/
│   └── main.js
│── assets/
│   ├── images/
│   └── icons/
│── README.md
```

---

## Running locally

No build step is required — this is a static site.

```bash
# Clone or download the project, then from the project root:
cd portfolio-website

# Option 1: just open it directly
open index.html          # macOS
start index.html         # Windows
xdg-open index.html      # Linux

# Option 2 (recommended): serve it so relative paths/fonts behave
# exactly as in production
python3 -m http.server 8000
# then visit http://localhost:8000

# Option 3: Node alternative
npx serve .
```

---

## Deploying

Any static host works. Two common options:

**GitHub Pages**
```bash
git init
git add .
git commit -m "Initial portfolio commit"
git branch -M main
git remote add origin https://github.com/MadicharlakavyaTulasi/portfolio-website.git
git push -u origin main
# Then in GitHub: Settings → Pages → Source: main branch → / (root)
```

**Netlify (drag-and-drop)**
1. Go to https://app.netlify.com/drop
2. Drag the `portfolio-website` folder onto the page
3. Netlify gives you a live URL instantly

---

## Website Sections

* Hero Section (with animated terminal showing a "test run")
* About Me
* Skills
* Experience
* Projects
* Certifications & Education
* Contact Information
* Social Links

---

## Personal Information

### Name

**Kavya Tulasi Madicharla**

### Contact Details

* Phone: +91 9347764313
* Location: Hyderabad - 500001
* Email: [kavyatulasimadicharla@gmail.com](mailto:kavyatulasimadicharla@gmail.com)

### Professional Profiles

* LinkedIn: https://www.linkedin.com/in/madicharla-kavyatulasi-8320791a5/
* GitHub: https://github.com/MadicharlakavyaTulasi

---

## Professional Summary

ISTQB-certified QA Automation Engineer with 2+ years of experience in Agile environments, specializing in functional, integration, and regression testing. Proficient in Selenium (Java, TestNG, Cucumber) and Playwright (JavaScript, Cucumber), with hands-on experience in API testing using Postman and REST Assured, along with backend validation using SQL.

---

## Technical Skills

### Testing Tools
Selenium, Playwright, Postman, REST Assured, Manual Testing, Mobile Testing

### Programming Languages
JavaScript, Python, Java, TypeScript, SQL, PL/SQL, C

### Frameworks and Methodologies
TestNG, Cucumber, Agile, Scrum

### Project Management Tools
Git, JIRA, Microsoft Excel

### Soft Skills
Problem Solving, Leadership, Communication, Teamwork, Presentation Skills

### Languages Known
English, Telugu, Hindi

---

## Experience

### Virtusa | Engineer - QA Automation
**January 2024 - Present**
* Designed and executed 200+ automated test scenarios using Selenium and Playwright.
* Performed functional, integration, and regression testing in Agile sprints.
* Conducted API testing using Postman and backend validation using SQL.
* Participated in defect triaging and root cause analysis using JIRA.
* Improved automation coverage and reduced rework effort by 25-30%.

### Virtusa | Intern - Delivery
**May 2023 - September 2023**
* Validated PL/SQL-based data systems.
* Performed backend data validation and workflow testing.
* Supported Agile team activities and testing initiatives.

---

## Education

**Sasi Institute of Technology and Engineering**
Bachelor of Technology - Computer Science and Engineering
* CGPA: 8.9
* Duration: 2019 - 2023
* Location: Tadepalligudem, Andhra Pradesh

---

## Certifications

* ISTQB Foundation Level Certification (2024)
* LambdaTest Certified - Manual Testing
* Oracle Database PL/SQL Developer Certified Professional
* Oracle Database SQL Certified Associate
* Python and C Certifications - HackerRank / Simplilearn
* Professional Communication - Coursera (Georgia Institute of Technology)

---

## Customizing

* **Add a profile photo**: drop an image into `assets/images/` and reference it in the hero or about section with an `<img>` tag (remember the `alt` attribute).
* **Colors**: all theme colors live as CSS custom properties at the top of `css/style.css` under `:root`.
* **Terminal animation text**: edit the `terminalScript` array in `js/main.js`.

---

## License

This project is intended for personal and professional portfolio purposes only.
