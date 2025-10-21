# 📂 Understanding Your Files

## What Does Each File Do?

This guide explains every file in your deployment package so you understand what you're working with.

---

## 📄 Root Directory Files

### `package.json`
**What it is**: Your project's "recipe card"
**What it does**: Lists all the code libraries your chatbot needs
**Touch it?**: ❌ No - unless adding new features

### `index.html`
**What it is**: The main HTML page
**What it does**: Creates the webpage structure and loads your React app
**Touch it?**: ❌ Rarely - only to change page title

### `vite.config.js`
**What it is**: Build tool configuration
**What it does**: Tells Vite how to build your project
**Touch it?**: ❌ No - unless you know what you're doing

### `tailwind.config.js`
**What it is**: Styling configuration
**What it does**: Tells Tailwind CSS which files to style
**Touch it?**: ❌ No - unless changing design system

### `postcss.config.js`
**What it is**: CSS processing configuration
**What it does**: Helps Tailwind CSS work properly
**Touch it?**: ❌ No - required for Tailwind

### `vercel.json`
**What it is**: Deployment configuration
**What it does**: Tells Vercel how to build and deploy your app
**Touch it?**: ❌ No - unless you understand Vercel deployment

### `.gitignore`
**What it is**: Git ignore list
**What it does**: Tells Git which files NOT to upload to GitHub
**Touch it?**: ❌ No - protects your environment variables

### `.env.example`
**What it is**: Example environment variables file
**What it does**: Shows what environment variables you need
**Touch it?**: ✅ Copy to `.env.local` for local development

---

## 📁 `src/` Directory (Your React Code)

### `src/App.jsx`
**What it is**: **THE MAIN CHATBOT CODE** ⭐
**What it does**: Contains ALL the chatbot functionality, scenarios, and logic
**Touch it?**: ✅ YES - This is where you customize!

**What you can change:**
- Add new scenarios (lines ~200-400)
- Add new industries (lines ~15-150)
- Modify character prompts
- Change UI colors and text
- Adjust feedback system

**Be careful with:**
- The `sendMessage` function (handles API calls)
- The `analyzeNetworkingSkills` function (creates feedback)
- React hooks (useState, etc.)

### `src/main.jsx`
**What it is**: App entry point
**What it does**: Starts your React application
**Touch it?**: ❌ No - critical for app to run

### `src/index.css`
**What it is**: Global styles
**What it does**: Sets up Tailwind CSS and basic page styling
**Touch it?**: ⚠️ Rarely - only for global style changes

---

## 📁 `api/` Directory (Backend Code)

### `api/chat.js`
**What it is**: **SERVERLESS FUNCTION** 🔧
**What it does**: Securely handles API calls to Claude/Anthropic
**Touch it?**: ⚠️ Maybe - only to change API settings

**What you can safely change:**
- `max_tokens` (line ~20) - controls response length
- Model name (currently `claude-sonnet-4-20250514`)

**What NOT to touch:**
- API key handling
- Request/response structure
- Error handling (unless debugging)

---

## 📚 Documentation Files

### `README.md`
**What it is**: Project overview
**What it does**: Provides high-level information about the project
**Touch it?**: ✅ Update with your specific deployment details

### `DEPLOYMENT_GUIDE.md`
**What it is**: Complete deployment instructions
**What it does**: Step-by-step guide to get your site live
**Touch it?**: ✅ Add notes about your specific setup

### `QUICK_START.md`
**What it is**: 15-minute deployment guide
**What it does**: Fast-track instructions for experienced users
**Touch it?**: ✅ Personalize for your situation

### `FILE_STRUCTURE.md` (this file)
**What it is**: File explanation guide
**What it does**: Helps you understand what each file does
**Touch it?**: ✅ Add your own notes if helpful

---

## 🎨 Customization Priority

### Want to Change Scenarios?
👉 Edit `src/App.jsx` → Find `scenarios` array

### Want to Change Characters?
👉 Edit `src/App.jsx` → Find `industries` array

### Want to Change Colors/Design?
👉 Edit `src/App.jsx` → Search for `className` attributes
👉 Tailwind classes like `bg-blue-500`, `text-gray-800`, etc.

### Want to Change How Feedback Works?
👉 Edit `src/App.jsx` → Find `analyzeNetworkingSkills` function

### Want to Change API Settings?
👉 Edit `api/chat.js` → Modify parameters in fetch call

---

## 🚨 DON'T TOUCH Unless You Know What You're Doing

- `package.json` (breaks dependencies)
- `vite.config.js` (breaks build)
- `tailwind.config.js` (breaks styling)
- `postcss.config.js` (breaks Tailwind)
- `vercel.json` (breaks deployment)
- `.gitignore` (exposes secrets)
- `src/main.jsx` (breaks app initialization)

---

## 💡 Safe Customization Examples

### Example 1: Add a New Scenario

In `src/App.jsx`, find the `scenarios` array and add:

```javascript
{
  id: 'library-visit',
  title: 'Library Visit',
  description: 'Practice asking for help at the library',
  emoji: '📚',
  icon: BookOpen, // Import this from lucide-react
  color: 'from-teal-50 to-cyan-50',
  borderColor: 'border-teal-200 hover:border-teal-400',
  hasIndustryChoice: false,
  character: 'Linda, a librarian',
  systemPrompt: 'You are Linda, a friendly librarian...'
}
```

### Example 2: Change Welcome Message

In `src/App.jsx`, find the scenario selection screen and modify the heading:

```javascript
<h1 className="text-5xl font-bold text-gray-800 mb-4">
  Welcome to ESL Practice! {/* Changed this line */}
</h1>
```

### Example 3: Adjust Response Length

In `api/chat.js`, change max_tokens:

```javascript
max_tokens: 1500,  // Changed from 1000 to 1500
```

---

## 🔍 Finding Things

Use your code editor's search (Ctrl+F or Cmd+F) to find:

- **Scenarios**: Search for `const scenarios =`
- **Industries**: Search for `const industries =`
- **Feedback System**: Search for `analyzeNetworkingSkills`
- **API Calls**: Search for `fetch('/api/chat'`
- **Colors**: Search for `from-` or `bg-`

---

## 📞 Still Confused?

That's okay! Here's what you need to know:

**To make it work:**
1. Don't change any config files
2. Just upload everything to GitHub
3. Deploy to Vercel with your API key
4. It will work!

**To customize later:**
1. Focus on `src/App.jsx`
2. Change scenarios, text, and colors
3. Test changes locally first
4. Push to GitHub when happy

---

## ✅ Quick Reference

| Want to...                  | File to Edit      | Difficulty |
| --------------------------- | ----------------- | ---------- |
| Add new scenario            | `src/App.jsx`     | Easy       |
| Change character dialogue   | `src/App.jsx`     | Easy       |
| Modify colors/styling       | `src/App.jsx`     | Easy       |
| Change feedback criteria    | `src/App.jsx`     | Medium     |
| Adjust API settings         | `api/chat.js`     | Medium     |
| Change page title           | `index.html`      | Easy       |
| Add dependencies            | `package.json`    | Hard       |
| Modify build process        | `vite.config.js`  | Hard       |

---

## 🎯 Remember

- **Green files** ✅ = Safe to customize
- **Yellow files** ⚠️ = Customize with caution
- **Red files** ❌ = Don't touch unless expert

**Most important**: `src/App.jsx` is where 90% of your customization happens!

---

Happy customizing! 🎨
