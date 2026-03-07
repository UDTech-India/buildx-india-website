UDTech India – BuildX India Hackathon Website Volunteer Guide
Welcome!

Thank you for volunteering to build the BuildX India Hackathon website. This guide will explain what to do, how to work on GitHub, and the rules you must follow to ensure smooth collaboration.

1️⃣ Project Overview

The volunteer is responsible for building the official BuildX India website, including:

Landing page

Event information page

Mentor & judges page

Sponsor section

Participant registration form

The website must be:

Responsive (works on desktop & mobile)

Professional design (modern, clean UI)

Organized using GitHub best practices

2️⃣ Repository Setup

Repository: UDTech-India/buildx-india-website

Folder structure:

buildx-india-website
│
├── frontend
│   ├── pages
│   ├── components
│   └── styles
├── backend
├── assets
└── README.md
3️⃣ GitHub Workflow – How to Work

You must follow this workflow for every task:

Step 1 – Clone the repository
git clone https://github.com/UDTech-India/buildx-india-website.git
Step 2 – Create a feature branch

Use one branch per task/page:

git checkout -b feature/landing-page

Other examples:

feature/event-info
feature/mentors-page
feature/sponsor-section
feature-registration-form
Step 3 – Work on your code

Write clean and modular code

Follow the folder structure

Add images in assets/ folder

Use reusable components wherever possible

Step 4 – Commit changes
git add .
git commit -m "Added landing page hero section"
Step 5 – Push branch
git push origin feature/landing-page
Step 6 – Create Pull Request

Go to the repository → Pull Requests → New Pull Request

Select: base: main and compare: feature/landing-page

Add a description of what you implemented

Submit Pull Request for review

Note: You cannot merge to main. The Project Lead  will review and merge your code.

4️⃣ Tasks / Pages

Each task should be done in a separate branch.

1️⃣ Landing Page

Hero section with title, tagline, register button

Hackathon overview

Call-to-action buttons

2️⃣ Event Information Page

Date, rules, and timeline

3️⃣ Mentor & Judges Page

Cards with mentor/judge photos, names, and roles

4️⃣ Sponsor Section

Grid layout of sponsors with logos and links

5️⃣ Registration Form

Collect participant info (name, email, team, GitHub link)

Form validation and success message

Connect to backend API if ready

5️⃣ Rules for Volunteers

All work must be done in feature branches.

No direct commits to main branch – must use Pull Requests.

Keep commits small and meaningful.

Follow the folder structure and naming conventions.

All code must be original; do not copy external templates unless allowed.

Be responsive in communication – reply to comments on GitHub or messages.

If stuck, ask the Project Lead instead of guessing.

Do not delete or rename files without approval.

Respect deadlines for each task.

6️⃣ Communication & Reporting

Daily updates on GitHub Issues or Discord/WhatsApp group

Mention the Project Lead in PRs for review



Report blockers immediately

7️⃣ Completion

After all pages are completed and merged:

Test the website on desktop & mobile

Ensure all links, forms, and pages work

Submit final demo to the Project Lead
