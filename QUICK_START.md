# ⚡ QUICK START - 15 Minutes to Live Site

## 🎯 Goal
Get your ESL Networking Chatbot online in 15 minutes.

## ✅ Prerequisites
- [ ] You have an email address
- [ ] You have a credit card for Anthropic (charges will be minimal: ~$10-30/month)

---

## Step 1: Get API Key (5 minutes)
1. Go to: https://console.anthropic.com
2. Sign up with email
3. Click "API Keys" → "Create Key" → Copy the key
4. Add billing if needed (Settings → Billing)
5. **Save your API key somewhere safe!**

## Step 2: Create GitHub Account (2 minutes)
1. Go to: https://github.com
2. Sign up
3. Verify email

## Step 3: Upload Code (3 minutes)
1. Click "+" → "New repository"
2. Name it: `esl-networking-bot`
3. Make it Public
4. Check "Add a README"
5. Create repository
6. Click "uploading an existing file"
7. Drag ALL files from the `networking-bot-deploy` folder
8. Click "Commit changes"

## Step 4: Deploy to Vercel (5 minutes)
1. Go to: https://vercel.com
2. Click "Sign Up" → "Continue with GitHub"
3. Click "Add New..." → "Project"
4. Find your `esl-networking-bot` repo → "Import"
5. Scroll to "Environment Variables"
6. Add:
   - Name: `ANTHROPIC_API_KEY`
   - Value: [paste your API key]
7. Click "Deploy"
8. Wait 2 minutes ☕
9. Click your new URL

## Step 5: Test (1 minute)
1. Click a scenario
2. Type a message
3. Get a response
4. ✅ Success!

---

## 🎉 Done!

Your URL will be something like:
```
https://esl-networking-bot-abc123.vercel.app
```

Share this link with your students!

---

## 📞 Problems?

### Can't log in to Anthropic?
- Check your email for verification link
- Try "Forgot password"

### Build failed on Vercel?
- Make sure ALL files were uploaded to GitHub
- Check that `package.json` is in the root folder

### "API Key Error"?
- Go to Vercel → Your Project → Settings → Environment Variables
- Verify `ANTHROPIC_API_KEY` is correct
- Redeploy: Deployments → "..." → Redeploy

### Still stuck?
- Read the full DEPLOYMENT_GUIDE.md
- Check Vercel logs in dashboard
- Contact support: vercel.com/support

---

## 💡 Pro Tips

1. **Monitor usage**: Check console.anthropic.com to see API usage
2. **Update easily**: Make changes in GitHub → Auto-deploys to Vercel
3. **Custom domain**: Add in Vercel Settings → Domains
4. **Share via QR**: Use a QR code generator with your URL

---

## What's Next?

- Share URL with students
- Monitor first week of usage
- Check API costs
- Customize scenarios if needed (edit `src/App.jsx` in GitHub)

**Enjoy your new teaching tool! 🎓**
