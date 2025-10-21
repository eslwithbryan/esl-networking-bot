# 🗣️ ESL Networking Practice Chatbot

An interactive AI-powered chatbot that helps ESL students practice professional networking and social conversations in a safe, supportive environment.

![Screenshot](https://via.placeholder.com/800x400?text=ESL+Networking+Practice+Bot)

## 🎯 Purpose

This tool provides ESL students with:
- **Safe Practice Environment**: Practice networking without fear of judgment
- **Multiple Scenarios**: Job fairs, community events, casual conversations
- **Industry-Specific Practice**: Healthcare, tech, sales, hospitality, education
- **Immediate Feedback**: Get scores and suggestions after conversations
- **Real-World Skills**: Learn phrases and strategies for actual networking

## ✨ Features

- **6 Diverse Scenarios**
  - Job Fair / Career Event (with 5 industry options)
  - Community Center Event
  - Meeting a New Neighbor
  - Meeting Other Parents
  - Coffee Shop Small Talk
  - College Information Session

- **Interactive AI Conversations**
  - Realistic character responses
  - Context-aware dialogue
  - Helpful phrase suggestions

- **Personalized Feedback**
  - Scores from 1-10
  - Specific strengths identified
  - Actionable improvement suggestions
  - Encouraging teacher notes

## 🚀 Quick Start

See **QUICK_START.md** for 15-minute deployment guide.

See **DEPLOYMENT_GUIDE.md** for complete, detailed instructions.

## 📋 What You'll Need

1. **Anthropic API Key** (from console.anthropic.com)
2. **GitHub Account** (free at github.com)
3. **Vercel Account** (free at vercel.com)

## 💰 Cost

- **Hosting**: Free on Vercel
- **API Usage**: ~$10-30/month for typical classroom (30 students)
- **Per Student**: Approximately $0.30-1.00/month

## 🎓 Classroom Use

### For Teachers

**Suggested Activities:**
- Homework practice before class discussions
- In-class demonstrations and pair work
- Individual assessment tool
- Progress tracking via feedback scores

**Privacy & Safety:**
- No student data stored
- Conversations not saved
- Each session independent
- COPPA and FERPA compliant

### For Students

**How to Use:**
1. Choose a scenario that interests you
2. Chat naturally with the AI character
3. Use suggested phrases if you get stuck
4. Click "Get Score" after 6+ messages for feedback
5. Try different scenarios to practice various situations

## 🛠️ Technology Stack

- **Frontend**: React + Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **AI**: Claude (Anthropic)
- **Backend**: Vercel Serverless Functions
- **Hosting**: Vercel

## 📁 Project Structure

```
networking-bot-deploy/
├── api/
│   └── chat.js              # Serverless function for API calls
├── src/
│   ├── App.jsx              # Main React component
│   ├── main.jsx             # Entry point
│   └── index.css            # Styles
├── index.html               # HTML template
├── package.json             # Dependencies
├── vite.config.js           # Vite configuration
├── tailwind.config.js       # Tailwind configuration
├── vercel.json              # Vercel deployment config
├── DEPLOYMENT_GUIDE.md      # Detailed deployment instructions
├── QUICK_START.md           # 15-minute quick start
└── README.md                # This file
```

## 🔒 Security

- API keys stored as environment variables
- No keys in frontend code
- Serverless functions handle all API calls
- No user data collection or storage

## 🔧 Customization

### Adding New Scenarios

Edit `src/App.jsx` and add to the `scenarios` array:

```javascript
{
  id: 'your-scenario',
  title: 'Your Scenario Title',
  description: 'Description here',
  emoji: '🎯',
  icon: YourIcon,
  color: 'from-blue-50 to-indigo-50',
  borderColor: 'border-blue-200 hover:border-blue-400',
  hasIndustryChoice: false,
  character: 'Character Name',
  systemPrompt: 'Your detailed prompt here...'
}
```

### Modifying Industries

Edit the `industries` array in `src/App.jsx` to change industry characters or add new ones.

### Adjusting Feedback Criteria

Modify the `analyzeNetworkingSkills` function in `src/App.jsx` to change how feedback is generated.

## 📊 Monitoring

### Check API Usage
1. Visit console.anthropic.com
2. Go to "Usage" section
3. View costs and set billing alerts

### View Deployment Logs
1. Visit vercel.com/dashboard
2. Click your project
3. Go to "Deployments"
4. Click any deployment to see logs

## 🆘 Troubleshooting

See **DEPLOYMENT_GUIDE.md** for comprehensive troubleshooting section.

Common issues:
- **API Key Error**: Check environment variables in Vercel
- **Build Failed**: Verify all files uploaded to GitHub
- **No Response**: Check Anthropic account has credits

## 📝 License

This project is created for educational purposes. Feel free to use and modify for your classroom needs.

## 🙏 Acknowledgments

- Built with [Claude](https://www.anthropic.com/claude) by Anthropic
- Icons by [Lucide](https://lucide.dev/)
- Deployed on [Vercel](https://vercel.com)

## 📧 Support

For deployment help:
- Read DEPLOYMENT_GUIDE.md
- Check Vercel docs: vercel.com/docs
- Anthropic support: support.anthropic.com

## 🎉 Start Teaching!

Ready to deploy? Start with **QUICK_START.md** for the fastest path to a live site.

Your students will thank you for this practice tool! 🎓
