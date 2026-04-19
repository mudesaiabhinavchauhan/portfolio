# Mude Sai Abhinav Chauhan — Portfolio

React portfolio built with React Router, styled for GitHub Pages deployment.

---

## Setup

```bash
# 1. Install dependencies
npm install

# 2. Run locally
npm start
```

Open http://localhost:3000 in your browser.

---

## GitHub Pages Deployment

### Step 1: Update homepage in package.json
Change this line to match YOUR GitHub username:
```json
"homepage": "https://YOUR-USERNAME.github.io/portfolio"
```

### Step 2: Push to GitHub
```bash
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/portfolio.git
git push -u origin main
```

### Step 3: Deploy
```bash
npm run deploy
```

### Step 4: Enable GitHub Pages
- Go to your repo → Settings → Pages
- Set Source branch to: `gh-pages`
- Your live site: https://YOUR-USERNAME.github.io/portfolio

---

## Project Structure

```
src/
  App.js              ← HashRouter + Routes
  components/
    Navbar.js         ← NavLink navigation
    Navbar.css
  pages/
    Home.js           ← About Me, Research Interests, Personal Details, Skills
    Home.css
    Projects.js       ← All projects with GitHub links
    Projects.css
```

## Assignment Checklist

- [x] Home Page: About Me, Research Interests, Personal Details, Profile Picture
- [x] Projects Page: All projects with GitHub links
- [x] NavLink for routing between pages
- [x] Name, Phone, Email (Personal & College), Skills
- [x] At least 2 projects (7 included)
- [x] CSS styling
- [x] HashRouter (required for GitHub Pages)
- [x] gh-pages deploy scripts in package.json
