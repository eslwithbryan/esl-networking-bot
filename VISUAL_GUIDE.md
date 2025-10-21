# 👀 Visual Deployment Walkthrough

## What You'll See: A Picture Guide

This guide describes what you'll see on your screen at each step. Perfect if this is your first time deploying!

---

## 🔑 Getting Your API Key

### Step 1: Anthropic Console Home
**What you'll see:**
- A clean website with dark theme
- "Sign Up" or "Login" button in top right
- Welcome message about Claude API

**What to do:**
- Click "Sign Up" if new
- Or "Login" if you have an account

---

### Step 2: After Logging In
**What you'll see:**
- Left sidebar with menu options:
  - Dashboard
  - API Keys ← CLICK THIS
  - Usage
  - Billing
  - Settings

**What to do:**
- Click "API Keys" in the left sidebar

---

### Step 3: API Keys Page
**What you'll see:**
- Big button: "Create Key" or "+ Create Key"
- Maybe some existing keys (if you have any)
- Table showing key names and creation dates

**What to do:**
- Click "Create Key"
- A popup appears asking for a key name
- Type: "ESL Chatbot"
- Click "Create" or "Generate"

---

### Step 4: Your New API Key
**What you'll see:**
- A green success message
- A long string starting with `sk-ant-`
- A "Copy" button next to it
- ⚠️ Warning: "Save this key now - you won't see it again!"

**What to do:**
1. Click the "Copy" button
2. Open Notepad (Windows) or TextEdit (Mac)
3. Paste the key
4. Save the file as "anthropic-api-key.txt" somewhere safe
5. Click "Done" on the Anthropic page

**Your key looks like:**
```
sk-ant-api03-xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx
```

---

## 🐙 Setting Up GitHub

### Step 1: GitHub Home
**What you'll see:**
- GitHub homepage with spaceship theme
- "Sign up" button in top right
- Tagline: "Where the world builds software"

**What to do:**
- Click "Sign up"
- Enter your email
- Create password
- Create username

---

### Step 2: Verify Email
**What you'll see:**
- GitHub will send you an email
- Subject: "Verify your email address"

**What to do:**
- Open the email
- Click the verification link
- Returns you to GitHub

---

### Step 3: Create Repository
**What you'll see after logging in:**
- GitHub dashboard
- Green "New" button (or "+" icon in top right)

**What to do:**
- Click the "+" in top right
- Select "New repository"

---

### Step 4: New Repository Form
**What you'll see:**
- Form with several fields:
  - Repository name: [empty box]
  - Description: [empty box]
  - Public / Private radio buttons
  - "Add a README file" checkbox

**What to fill in:**
- Repository name: `esl-networking-bot`
- Description: "ESL Networking Practice Chatbot"
- Select: **Public** (important!)
- Check: ✅ "Add a README file"
- Click green "Create repository" button

---

### Step 5: Your New Repository
**What you'll see:**
- Your new repository page
- A README.md file already there
- Green "Add file" button
- Or blue link: "uploading an existing file"

**What to do:**
- Click "uploading an existing file"
- Or click "Add file" → "Upload files"

---

### Step 6: Upload Files
**What you'll see:**
- Big area that says "Drag files here or choose your files"
- Area to drag and drop files

**What to do:**
1. Open the `networking-bot-deploy` folder on your computer
2. Select ALL files and folders inside
3. Drag them to the upload area
4. Wait for upload bars to fill
5. Scroll down
6. Click green "Commit changes" button

**Files uploading:**
```
Uploading: api/
Uploading: src/
Uploading: package.json
... (you'll see each file listed)
```

---

## 🚀 Deploying to Vercel

### Step 1: Vercel Home
**What you'll see:**
- Black and white modern website
- "Sign Up" button
- "Start Deploying" button
- Logos of companies using Vercel

**What to do:**
- Click "Sign Up"
- Click "Continue with GitHub"
- A popup asks to authorize Vercel
- Click "Authorize Vercel"

---

### Step 2: Vercel Dashboard
**What you'll see after logging in:**
- Clean dashboard
- "Add New..." button in top right
- Or "Import Project" button
- "Let's build something new" message

**What to do:**
- Click "Add New..."
- Click "Project" from dropdown

---

### Step 3: Import Repository
**What you'll see:**
- List of your GitHub repositories
- Search box at top
- Each repo has an "Import" button

**What to look for:**
- Find `esl-networking-bot` in the list
- (Use search if you have many repos)

**What to do:**
- Click "Import" next to your repo

---

### Step 4: Configure Project
**What you'll see:**
- Form with several sections:
  - Project Name: `esl-networking-bot`
  - Framework Preset: (dropdown showing "Vite")
  - Root Directory: `./`
  - Build Command: `npm run build`
  - Output Directory: `dist`
  - Install Command: `npm install`
  - Environment Variables: (empty section)

**Important section - Environment Variables:**
- You'll see a box that says "Add" or "+"
- This is where your API key goes!

**What to do:**
1. Scroll to "Environment Variables"
2. Click "+ Add" or the plus icon
3. A form appears with:
   - Name (Key): [empty]
   - Value: [empty]
   - Environment: dropdown

**Fill in exactly:**
- Name: `ANTHROPIC_API_KEY`
- Value: [Paste your sk-ant-... key here]
- Environment: Select "Production"
- Click "Add"

**You should see:**
```
✅ ANTHROPIC_API_KEY | •••••••••• | Production
```

---

### Step 5: Deploy!
**What you'll see:**
- Big blue "Deploy" button at bottom
- All your settings shown above it

**What to do:**
- Double-check your environment variable is added
- Click "Deploy"

---

### Step 6: Deployment Progress
**What you'll see:**
- Vercel starts building your project
- Terminal-like output showing:
  ```
  Cloning repository...
  Installing dependencies...
  Building...
  ```
- Progress bars
- Log messages scrolling

**What to expect:**
- Takes 2-3 minutes
- Shows lots of technical messages (normal!)
- Don't close the page!

---

### Step 7: Success! 🎉
**What you'll see:**
- Confetti animation! 🎊
- Big green checkmark
- "Congratulations!"
- Your project URL: `https://esl-networking-bot-xxx.vercel.app`
- "Continue to Dashboard" button

**What to do:**
1. Copy your URL (save it!)
2. Click the URL to test it
3. Or click "Continue to Dashboard"

---

## 🧪 Testing Your Site

### Step 1: First Load
**What you'll see:**
- Your chatbot loads in the browser
- Big heading: "Networking Practice"
- Grid of 6 colorful scenario cards:
  - 💼 Job Fair / Career Event
  - 🏘️ Community Center Event
  - 🏡 Meeting a New Neighbor
  - 👨‍👩‍👧 Meeting Other Parents
  - ☕ Coffee Shop Small Talk
  - 🎓 College Information Session
- "How It Works" section at bottom

**What to do:**
- Click on any scenario card

---

### Step 2: Industry Selection (if Job Fair)
**What you'll see (if you clicked Job Fair):**
- New page with heading: "Choose Your Industry"
- 5 industry cards:
  - 🏥 Healthcare - Maria
  - 💼 Sales & Marketing - James
  - 💻 Technology & Software - Priya
  - 🏨 Hospitality & Tourism - Carlos
  - 📚 Education & Training - Lisa

**What to do:**
- Click an industry card

---

### Step 3: Chat Interface
**What you'll see:**
- Top bar showing:
  - Scenario emoji
  - Scenario name
  - Character name
  - Buttons: "Change Industry", "Get Score", "New"
- Empty chat area (or one greeting message)
- Blue box with "Helpful Phrases"
- Text input box at bottom
- Blue "Send" button

**First AI message might be:**
```
Hi there! I'm Maria, a medical assistant at 
San Diego Children's Hospital. I've been 
working in pediatrics for about 8 years now. 
What brings you to the job fair today?
```

---

### Step 4: Have a Conversation
**What to type:**
- Start simple: "Hi! I'm interested in healthcare."
- Or: "Nice to meet you. What do you do?"

**What you'll see:**
- Your message appears on the right (blue)
- AI thinks (3 bouncing dots)
- AI response appears on left (white)
- Conversation continues!

---

### Step 5: Get Feedback
**After 6+ messages:**
- "Get Score" button becomes clickable (orange)

**What to do:**
- Click "Get Score"
- Wait 10-15 seconds

**What you'll see:**
- New page with:
  - Big score: "7/10" or similar
  - "Good Progress! 👍" (or similar)
  - Green box: ✅ Your Strengths (3 points)
  - Blue box: 📈 Areas for Growth (3 points)
  - Purple box: 💬 Teacher's Note
  - Two buttons: "Try Same Again" and "Choose Different Scenario"

---

## ✅ Everything Works!

**You should be able to:**
- ✅ Load the site
- ✅ See all scenarios
- ✅ Click a scenario
- ✅ Choose an industry (if job fair)
- ✅ Type messages
- ✅ Get AI responses
- ✅ Have a 6+ message conversation
- ✅ Get feedback and scores
- ✅ Try different scenarios

---

## 🚨 Common Visual Problems

### Problem: Page is All White
**What it means**: CSS not loading
**What you see**: Plain text with no colors
**Fix**: 
1. Clear browser cache (Ctrl+Shift+R)
2. Check all files uploaded to GitHub

---

### Problem: "API Key Error" Message
**What you see**: Error message when sending first chat
**Fix**:
1. Go to Vercel dashboard
2. Your project → Settings → Environment Variables
3. Check `ANTHROPIC_API_KEY` is spelled correctly
4. Redeploy: Deployments → "..." → Redeploy

---

### Problem: Build Failed Screen
**What you see**: Red X during deployment
**Fix**:
1. Click "View Details" to see error
2. Most common: Missing files
3. Go back to GitHub and verify all files uploaded
4. Try deploying again

---

## 📱 Mobile View

**What it looks like on phone:**
- Same interface but narrower
- Scenario cards stack vertically
- Chat messages adapt to screen width
- All buttons still accessible
- Should work perfectly!

---

## 🎉 You're Done!

If you can see and do everything in the "Everything Works" section above, you're successful!

**Your live URL is:**
```
https://esl-networking-bot-[random].vercel.app
```

Share this URL with your students and start teaching! 🎓

---

## 💡 Pro Tips

1. **Bookmark your URLs:**
   - Your live site
   - Vercel dashboard
   - GitHub repository
   - Anthropic console

2. **Test on different devices:**
   - Desktop computer
   - Tablet
   - Mobile phone
   - Different browsers

3. **Show students first:**
   - Do a demo in class
   - Walk through one scenario together
   - Answer questions
   - Then assign for homework

---

**Happy teaching!** 🎓

*Remember: If something doesn't look like described here, check the troubleshooting section in DEPLOYMENT_GUIDE.md!*
