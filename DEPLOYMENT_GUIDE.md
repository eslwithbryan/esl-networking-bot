# ESL Networking Practice Chatbot - Deployment Guide

## 📋 What This Is

This is a networking practice chatbot for ESL students. It helps them practice professional conversation skills in various scenarios like job fairs, community events, and casual networking situations.

## 🎯 Complete Deployment Instructions

Follow these steps **exactly** as written. This guide assumes you've never deployed a web application before.

---

## Part 1: Get Your Anthropic API Key

### Step 1: Create an Anthropic Account
1. Go to https://console.anthropic.com
2. Click "Sign Up" in the top right
3. Create an account with your email
4. Verify your email address

### Step 2: Get Your API Key
1. Log into https://console.anthropic.com
2. Click on "API Keys" in the left sidebar
3. Click "Create Key"
4. Give it a name like "ESL Chatbot"
5. Copy the key that appears (it looks like: `sk-ant-...`)
6. **IMPORTANT**: Save this key somewhere safe! You won't be able to see it again.

### Step 3: Add Credits (If Needed)
1. If you don't have credits, click "Billing" in the sidebar
2. Add a payment method and some credits ($5-10 is plenty to start)

---

## Part 2: Prepare Your Files

### Step 1: Install Git (If You Haven't Already)
1. Go to https://git-scm.com/downloads
2. Download Git for your operating system
3. Install it with default settings
4. Open Terminal (Mac) or Command Prompt (Windows)
5. Type: `git --version` to verify installation

### Step 2: Create a GitHub Account
1. Go to https://github.com
2. Click "Sign up" in the top right
3. Create a free account
4. Verify your email

### Step 3: Upload Your Code to GitHub
1. Go to https://github.com and log in
2. Click the "+" in the top right, then "New repository"
3. Name it: `esl-networking-bot`
4. Keep it **Public**
5. Check "Add a README file"
6. Click "Create repository"

### Step 4: Upload Files to GitHub
You have the deployment package in the `networking-bot-deploy` folder. Here's how to upload it:

**Option A - Using GitHub Website (Easiest):**
1. On your new repository page, click "uploading an existing file"
2. Drag ALL the files from the `networking-bot-deploy` folder
3. Make sure you include:
   - `api/` folder with `chat.js`
   - `src/` folder with all React files
   - `package.json`
   - `vite.config.js`
   - `tailwind.config.js`
   - `postcss.config.js`
   - `vercel.json`
   - `index.html`
   - `.gitignore`
4. Scroll down and click "Commit changes"

**Option B - Using Command Line (If You Know Git):**
```bash
cd path/to/networking-bot-deploy
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/YOUR-USERNAME/esl-networking-bot.git
git push -u origin main
```

---

## Part 3: Deploy to Vercel

### Step 1: Create a Vercel Account
1. Go to https://vercel.com
2. Click "Sign Up"
3. Choose "Continue with GitHub"
4. Authorize Vercel to access your GitHub

### Step 2: Import Your Project
1. Once logged in, click "Add New..."
2. Click "Project"
3. Find your `esl-networking-bot` repository
4. Click "Import"

### Step 3: Configure the Build
1. Vercel will auto-detect it's a Vite project
2. Keep all default settings:
   - Framework Preset: Vite
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Install Command: `npm install`

### Step 4: Add Your API Key (CRITICAL!)
1. Before clicking "Deploy", scroll down to "Environment Variables"
2. Click "Add"
3. For **Name**, type exactly: `ANTHROPIC_API_KEY`
4. For **Value**, paste your API key (the one that starts with `sk-ant-...`)
5. Leave Environment as "Production"
6. Click "Add"

### Step 5: Deploy!
1. Click the big blue "Deploy" button
2. Wait 2-3 minutes for deployment to complete
3. You'll see a success screen with confetti! 🎉

### Step 6: Visit Your Site
1. Click "Continue to Dashboard"
2. Click on your project domain (something like `esl-networking-bot.vercel.app`)
3. Your chatbot is now live!

---

## Part 4: Share with Students

### Your Live URL
Your site will have a URL like:
```
https://esl-networking-bot.vercel.app
```

You can:
1. Share this link directly with students
2. Add it to Canvas as an external link
3. Add it to your course website
4. Create a QR code for easy access

### Custom Domain (Optional)
If you want a custom domain like `networking.yourschool.com`:
1. Go to your Vercel dashboard
2. Click on your project
3. Go to "Settings" → "Domains"
4. Follow instructions to add your domain

---

## Part 5: Monitoring and Updates

### Check Usage and Costs
1. Log into https://console.anthropic.com
2. Go to "Usage" to see how many API calls you're making
3. Set up billing alerts if you want notifications

### Make Updates to Your Chatbot
1. Make changes to files in your GitHub repository
2. Commit and push changes
3. Vercel automatically redeploys! (takes ~2 minutes)

### View Deployment Logs
1. Go to your Vercel dashboard
2. Click on your project
3. Click "Deployments" to see all versions
4. Click any deployment to see logs

---

## 🆘 Troubleshooting

### Problem: "API Key Not Found" Error
**Solution**: 
1. Go to Vercel dashboard → Your Project → Settings → Environment Variables
2. Make sure `ANTHROPIC_API_KEY` is spelled exactly right
3. Make sure the value is your full API key
4. Redeploy: Deployments → Click "..." → Redeploy

### Problem: "Module not found" or Build Errors
**Solution**:
1. Make sure all files were uploaded to GitHub correctly
2. Check the `package.json` file is in the root directory
3. In Vercel, go to Settings → General → Build & Output Settings
4. Confirm:
   - Build Command: `npm run build`
   - Output Directory: `dist`

### Problem: Chatbot Doesn't Respond
**Solution**:
1. Open browser console (F12 key)
2. Look for errors
3. Common causes:
   - API key not set correctly
   - Anthropic account out of credits
   - API endpoint not working

### Problem: Page Shows But Looks Broken
**Solution**:
1. Clear your browser cache (Ctrl+Shift+R or Cmd+Shift+R)
2. Check that Tailwind CSS is configured correctly
3. Verify all files in `src/` folder were uploaded

---

## 📊 Expected Costs

With typical classroom use (30 students, each practicing 15 minutes per week):
- **Estimated monthly cost**: $10-30
- **Per student per month**: $0.30-1.00

The first 100 API calls are often free, so start small and monitor usage!

---

## ✅ Success Checklist

Before sharing with students, verify:
- [ ] Can you access your site URL?
- [ ] Can you select a scenario?
- [ ] Can you type a message and get a response?
- [ ] Can you click "Get Score" after 6+ messages?
- [ ] Does feedback appear correctly?
- [ ] Can you try different scenarios?

---

## 🎓 For Teachers

### How to Use in Class
1. **Homework Assignment**: Have students practice 2 scenarios before class
2. **In-Class Practice**: Use projector to demonstrate, then pair practice
3. **Assessment**: Assign specific scenarios for assessment
4. **Progress Tracking**: Have students screenshot their feedback scores

### Privacy & Safety
- No student data is stored
- Conversations are not saved
- Each session is independent
- Anthropic's API is COPPA and FERPA compliant

### Customization
To modify scenarios or characters:
1. Edit `src/App.jsx` in GitHub
2. Find the `scenarios` or `industries` arrays
3. Modify the prompts and descriptions
4. Commit changes → Auto-redeploys!

---

## 📞 Need Help?

1. **Deployment Issues**: Check Vercel documentation at vercel.com/docs
2. **API Issues**: Check Anthropic console at console.anthropic.com
3. **Code Issues**: Review the error messages in browser console (F12)

---

## 🎉 You Did It!

Congratulations! Your ESL networking chatbot is now live and ready for students to use. This is a powerful learning tool that gives them safe, judgment-free practice for real-world conversations.

**Pro Tip**: Start with a few students as a pilot, gather feedback, then roll out to your full class!

---

## Quick Reference Card

**Your Important Links:**
- Website: `https://esl-networking-bot.vercel.app` (yours will be different)
- Vercel Dashboard: https://vercel.com/dashboard
- GitHub Repository: https://github.com/YOUR-USERNAME/esl-networking-bot
- Anthropic Console: https://console.anthropic.com

**Your Important Credentials:**
- GitHub Username: ___________
- Vercel Account: Connected to GitHub
- Anthropic API Key: (stored in Vercel environment variables)

**Support:**
- Vercel Support: vercel.com/support
- Anthropic Support: support.anthropic.com
