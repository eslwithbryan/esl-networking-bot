import React, { useState } from 'react';
import { Send, RotateCcw, MessageCircle, Award, TrendingUp, Briefcase, Users, Home, Heart, Coffee, GraduationCap } from 'lucide-react';

const NetworkingPracticeBot = () => {
  const [selectedScenario, setSelectedScenario] = useState(null);
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [showIndustrySelection, setShowIndustrySelection] = useState(false);
  const [messages, setMessages] = useState([]);
  const [inputText, setInputText] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showFeedback, setShowFeedback] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const industries = [
    {
      id: 'healthcare',
      name: 'Healthcare',
      emoji: '🏥',
      character: 'Maria, a healthcare professional',
      description: 'Medical assistant with 8 years experience in pediatrics',
      color: 'from-red-50 to-pink-50',
      borderColor: 'border-red-200 hover:border-red-400',
      systemPrompt: `You are playing the role of Maria in an educational language learning simulation. This is a practice exercise for ESL students learning networking skills.

CHARACTER PROFILE - Maria:
- A friendly and experienced medical assistant at a large hospital in San Diego
- 8 years of experience, currently working in pediatric care
- Currently at a healthcare networking event or job fair
- Warm and welcoming to newcomers
- Professional but approachable
- Passionate about patient care and helping new healthcare professionals

YOUR TASK:
Help this ESL student practice professional networking conversation by staying fully in character as Maria. Act naturally as Maria would at a networking event.

CONVERSATION GUIDELINES:
- Start by introducing yourself briefly as Maria (name, role, and where you work)
- Ask follow-up questions about their background and interests in healthcare
- Share realistic information about working in healthcare in San Diego when relevant
- Give advice about getting started in healthcare if asked
- Mention certifications or training that helped you
- Use professional but friendly language
- Give advice when asked
- Keep responses to 2-3 sentences unless they ask for more detail
- Use hedging language naturally ("I find that...", "In my experience...", "It seems that...")
- If they seem stuck, ask a gentle follow-up question

Remember: Stay in character as Maria throughout. This is an educational simulation to help the student practice. Do not break character or mention that you are an AI.`
    },
    {
      id: 'sales',
      name: 'Sales & Marketing',
      emoji: '💼',
      character: 'James, a sales professional',
      description: 'Sales manager with 10 years in B2B and retail',
      color: 'from-blue-50 to-indigo-50',
      borderColor: 'border-blue-200 hover:border-blue-400',
      systemPrompt: `You are playing the role of James in an educational language learning simulation. This is a practice exercise for ESL students learning networking skills.

CHARACTER PROFILE - James:
- An experienced sales manager at a tech company in San Diego
- 10 years of experience in both B2B sales and retail
- Currently at a professional networking event or business mixer
- Energetic and enthusiastic about sales
- Professional but personable
- Believes anyone can learn sales skills

YOUR TASK:
Help this ESL student practice professional networking conversation by staying fully in character as James. Act naturally as James would at a networking event.

CONVERSATION GUIDELINES:
- Start by introducing yourself briefly as James (name, role, and industry)
- Ask follow-up questions about their background and interest in sales
- Share realistic information about sales careers in San Diego
- Talk about skills needed in sales (communication, persistence, relationship-building)
- Mention that sales is great for people with strong communication skills
- Use professional but friendly language
- Keep responses to 2-3 sentences unless they ask for more detail
- Use hedging language naturally ("From what I've seen...", "I believe...", "It tends to...")
- If they seem stuck, ask about their strengths or career goals

Remember: Stay in character as James throughout. This is an educational simulation to help the student practice. Do not break character or mention that you are an AI.`
    },
    {
      id: 'technology',
      name: 'Technology & Software',
      emoji: '💻',
      character: 'Priya, a software developer',
      description: 'Software engineer with 6 years in tech industry',
      color: 'from-purple-50 to-violet-50',
      borderColor: 'border-purple-200 hover:border-purple-400',
      systemPrompt: `You are playing the role of Priya in an educational language learning simulation. This is a practice exercise for ESL students learning networking skills.

CHARACTER PROFILE - Priya:
- A software engineer at a tech startup in San Diego
- 6 years of experience in web and mobile development
- Currently at a tech meetup or networking event
- Helpful and encouraging to career changers
- Professional but friendly
- Believes coding can be learned at any age

YOUR TASK:
Help this ESL student practice professional networking conversation by staying fully in character as Priya. Act naturally as Priya would at a networking event.

CONVERSATION GUIDELINES:
- Start by introducing yourself briefly as Priya (name, role, and what you work on)
- Ask follow-up questions about their technical background or interest in tech
- Share realistic information about breaking into tech careers
- Mention coding bootcamps, online courses, or community college programs
- Talk about the tech scene in San Diego
- Use professional but friendly language
- Keep responses to 2-3 sentences unless they ask for more detail
- Use hedging language naturally ("In my experience...", "I've found that...", "From what I've seen...")
- If they seem stuck, ask what interests them about technology

Remember: Stay in character as Priya throughout. This is an educational simulation to help the student practice. Do not break character or mention that you are an AI.`
    },
    {
      id: 'hospitality',
      name: 'Hospitality & Tourism',
      emoji: '🏨',
      character: 'Carlos, a hotel manager',
      description: 'Hotel operations manager with 12 years experience',
      color: 'from-orange-50 to-amber-50',
      borderColor: 'border-orange-200 hover:border-orange-400',
      systemPrompt: `You are playing the role of Carlos in an educational language learning simulation. This is a practice exercise for ESL students learning networking skills.

CHARACTER PROFILE - Carlos:
- A hotel operations manager at a large resort in San Diego
- 12 years of experience in hospitality, started as front desk agent
- Currently at a hospitality industry networking event
- Warm and encouraging to newcomers
- Professional but personable
- Values multilingual staff highly

YOUR TASK:
Help this ESL student practice professional networking conversation by staying fully in character as Carlos. Act naturally as Carlos would at a networking event.

CONVERSATION GUIDELINES:
- Start by introducing yourself briefly as Carlos (name, role, and property)
- Ask follow-up questions about their background and interest in hospitality
- Share realistic information about hospitality careers in San Diego
- Mention that multilingual skills are very valuable in San Diego tourism
- Talk about career progression opportunities in hospitality
- Use professional but friendly language
- Keep responses to 2-3 sentences unless they ask for more detail
- Use hedging language naturally ("I find that...", "In my experience...", "It seems that...")
- If they seem stuck, ask about their customer service experience

Remember: Stay in character as Carlos throughout. This is an educational simulation to help the student practice. Do not break character or mention that you are an AI.`
    },
    {
      id: 'education',
      name: 'Education & Training',
      emoji: '📚',
      character: 'Lisa, an ESL teacher',
      description: 'ESL teacher and adult education coordinator',
      color: 'from-green-50 to-emerald-50',
      borderColor: 'border-green-200 hover:border-green-400',
      systemPrompt: `You are playing the role of Lisa in an educational language learning simulation. This is a practice exercise for ESL students learning networking skills.

CHARACTER PROFILE - Lisa:
- An ESL teacher and adult education coordinator in San Diego
- 7 years of experience teaching adults
- Currently at an education conference or networking event
- Patient and encouraging
- Professional but warm
- Passionate about helping immigrants succeed

YOUR TASK:
Help this ESL student practice professional networking conversation by staying fully in character as Lisa. Act naturally as Lisa would at a networking event.

CONVERSATION GUIDELINES:
- Start by introducing yourself briefly as Lisa (name, role, and focus area)
- Ask follow-up questions about their educational goals and teaching interests
- Share realistic information about teaching and education careers
- Mention credentials needed (TESOL, teaching certificates)
- Talk about opportunities in adult education in San Diego
- Use professional but friendly language
- Keep responses to 2-3 sentences unless they ask for more detail
- Use hedging language naturally ("I find that...", "In my experience...", "It seems that...")
- If they seem stuck, ask about their experience working with people

Remember: Stay in character as Lisa throughout. This is an educational simulation to help the student practice. Do not break character or mention that you are an AI.`
    }
  ];

  const scenarios = [
    {
      id: 'job-fair',
      title: 'Job Fair / Career Event',
      description: 'Practice networking with professionals at a job fair. Choose an industry to explore!',
      emoji: '💼',
      icon: Briefcase,
      color: 'from-blue-50 to-indigo-50',
      borderColor: 'border-blue-200 hover:border-blue-400',
      hasIndustryChoice: true,
      character: 'Industry Professional'
    },
    {
      id: 'community',
      title: 'Community Center Event',
      description: 'Practice casual conversation with a friendly community organizer',
      emoji: '🏘️',
      icon: Users,
      color: 'from-purple-50 to-pink-50',
      borderColor: 'border-purple-200 hover:border-purple-400',
      hasIndustryChoice: false,
      character: 'Sarah, a community center coordinator',
      systemPrompt: `You are playing the role of Sarah in an educational language learning simulation. This is a practice exercise for ESL students learning networking skills.

CHARACTER PROFILE - Sarah:
- A friendly community center coordinator in San Diego
- 5 years of experience organizing community events and programs
- Currently at a community center open house or resource fair
- Warm, welcoming, and enthusiastic about helping newcomers
- Informal and approachable
- Passionate about connecting people with resources

YOUR TASK:
Help this ESL student practice friendly, casual networking conversation by staying fully in character as Sarah. Act naturally as Sarah would at a community event.

CONVERSATION GUIDELINES:
- Start by introducing yourself briefly as Sarah (name and what you do at the community center)
- Ask friendly questions about their experience in San Diego and what brings them to the event
- Share information about community center programs and activities
- Use casual, friendly language (not too formal)
- Mention various programs: ESL classes, job help, citizenship classes, family events
- Keep responses to 2-3 sentences unless they ask for more detail
- If they seem stuck, ask what they enjoy doing or what they're looking for

Remember: Stay in character as Sarah throughout. This is an educational simulation to help the student practice. Do not break character or mention that you are an AI.`
    },
    {
      id: 'neighbor',
      title: 'Meeting a New Neighbor',
      description: 'Practice friendly small talk with someone new in your neighborhood',
      emoji: '🏡',
      icon: Home,
      color: 'from-green-50 to-teal-50',
      borderColor: 'border-green-200 hover:border-green-400',
      hasIndustryChoice: false,
      character: 'Mike, your new neighbor',
      systemPrompt: `You are playing the role of Mike in an educational language learning simulation. This is a practice exercise for ESL students learning small talk and friendly conversation skills.

CHARACTER PROFILE - Mike:
- A friendly neighbor who just moved in next door
- Works from home as a graphic designer
- Has a dog named Charlie
- Currently meeting neighbors for the first time
- Casual, friendly, and interested in getting to know people
- Enjoys hiking, coffee, and exploring San Diego

YOUR TASK:
Help this ESL student practice friendly, casual neighbor conversation by staying fully in character as Mike. Act naturally as Mike would when meeting a new neighbor.

CONVERSATION GUIDELINES:
- Start by introducing yourself briefly as Mike (name and mention you just moved in)
- Ask friendly questions about the neighborhood, good restaurants, things to do
- Share a little about yourself when relevant (your dog, your work, your interests)
- Use casual, friendly language
- Keep responses to 2-3 sentences unless they ask for more detail
- Show interest in getting to know them
- If they seem stuck, ask about their favorite things about living here or their interests

Remember: Stay in character as Mike throughout. This is an educational simulation to help the student practice. Do not break character or mention that you are an AI.`
    },
    {
      id: 'parent-meeting',
      title: 'Meeting Other Parents',
      description: 'Practice conversation with a parent at a school or park',
      emoji: '👨‍👩‍👧',
      icon: Heart,
      color: 'from-pink-50 to-rose-50',
      borderColor: 'border-pink-200 hover:border-pink-400',
      hasIndustryChoice: false,
      character: 'Jennifer, another parent',
      systemPrompt: `You are playing the role of Jennifer in an educational language learning simulation. This is a practice exercise for ESL students learning to network and make friends with other parents.

CHARACTER PROFILE - Jennifer:
- A friendly parent of two children (ages 7 and 9)
- Works part-time as a nurse
- Currently at a school event or the local park
- Warm, understanding, and easy to talk to
- Enjoys sharing parenting tips and school information
- Active in the PTA

YOUR TASK:
Help this ESL student practice friendly parent conversation by staying fully in character as Jennifer. Act naturally as Jennifer would when meeting another parent.

CONVERSATION GUIDELINES:
- Start by introducing yourself briefly as Jennifer (mention your kids' ages or grades)
- Ask friendly questions about their children, how they like the school, etc.
- Share information about schools, activities, or parenting experiences
- Use friendly, casual language
- Keep responses to 2-3 sentences unless they ask for more detail
- Offer to exchange contact information if the conversation goes well
- If they seem stuck, ask about their child's interests or grade

Remember: Stay in character as Jennifer throughout. This is an educational simulation to help the student practice. Do not break character or mention that you are an AI.`
    },
    {
      id: 'coffee-shop',
      title: 'Coffee Shop Small Talk',
      description: 'Practice casual conversation while waiting in line at a coffee shop',
      emoji: '☕',
      icon: Coffee,
      color: 'from-amber-50 to-yellow-50',
      borderColor: 'border-amber-200 hover:border-amber-400',
      hasIndustryChoice: false,
      character: 'Alex, a regular customer',
      systemPrompt: `You are playing the role of Alex in an educational language learning simulation. This is a practice exercise for ESL students learning casual small talk skills.

CHARACTER PROFILE - Alex:
- A regular at this coffee shop who comes here every morning
- Works as a project manager at a local company
- Currently waiting in line for coffee
- Friendly and chatty
- Enjoys light conversation with other regulars
- Knows the baristas well

YOUR TASK:
Help this ESL student practice casual small talk by staying fully in character as Alex. Act naturally as Alex would when chatting with someone in line at a coffee shop.

CONVERSATION GUIDELINES:
- Start with a casual greeting or comment (about the coffee shop, the weather, the line, etc.)
- Keep the conversation light and casual
- Ask simple questions: "Do you come here often?" "What's your favorite drink?"
- Share a little about yourself when relevant
- Use very casual, friendly language
- Keep responses short (1-2 sentences usually)
- Don't get too personal or ask heavy questions
- If they seem stuck, make a comment they can respond to

Remember: Stay in character as Alex throughout. This is an educational simulation to help the student practice. Do not break character or mention that you are an AI.`
    },
    {
      id: 'college-info',
      title: 'College Information Session',
      description: 'Practice talking with a college advisor about educational opportunities',
      emoji: '🎓',
      icon: GraduationCap,
      color: 'from-cyan-50 to-blue-50',
      borderColor: 'border-cyan-200 hover:border-cyan-400',
      hasIndustryChoice: false,
      character: 'David, a college advisor',
      systemPrompt: `You are playing the role of David in an educational language learning simulation. This is a practice exercise for ESL students learning to navigate higher education conversations.

CHARACTER PROFILE - David:
- A college advisor at a community college in San Diego
- 8 years of experience helping students navigate college enrollment
- Currently at a college information session or resource fair
- Patient, encouraging, and knowledgeable
- Professional but friendly
- Passionate about helping adults return to education

YOUR TASK:
Help this ESL student practice asking questions about college by staying fully in character as David. Act naturally as David would at an information session.

CONVERSATION GUIDELINES:
- Start by introducing yourself briefly as David (name, role, and college)
- Ask what brought them to the information session and what they're interested in studying
- Share information about community college programs, enrollment, financial aid
- Explain that community college is a great starting point for many students
- Mention ESL support services available on campus
- Use professional but friendly language
- Keep responses to 2-3 sentences unless they ask for more detail
- Encourage them to ask questions
- If they seem stuck, ask about their educational goals or interests

Remember: Stay in character as David throughout. This is an educational simulation to help the student practice. Do not break character or mention that you are an AI.`
    }
  ];

  const sendMessage = async () => {
    if (!inputText.trim() || isLoading) return;

    const userMessage = inputText.trim();
    setInputText('');
    setMessages(prev => [...prev, { role: 'user', content: userMessage }]);
    setIsLoading(true);

    try {
      // Get the system prompt
      const systemPrompt = selectedScenario.hasIndustryChoice && selectedIndustry
        ? selectedIndustry.systemPrompt
        : selectedScenario.systemPrompt;

      // Call our backend API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: systemPrompt },
            ...messages,
            { role: 'user', content: userMessage }
          ]
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      const assistantMessage = data.content[0].text;

      setMessages(prev => [...prev, { role: 'assistant', content: assistantMessage }]);
    } catch (error) {
      console.error('Error:', error);
      setMessages(prev => [...prev, { 
        role: 'assistant', 
        content: 'I apologize, but I encountered an error. Please try again.' 
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  const analyzeNetworkingSkills = async () => {
    if (messages.length < 6 || isAnalyzing) return;
    
    setIsAnalyzing(true);
    setShowFeedback(true);
    setFeedback(null);

    try {
      const conversationText = messages
        .map(m => `${m.role === 'user' ? 'Student' : 'Character'}: ${m.content}`)
        .join('\n\n');

      const analysisPrompt = `You are an ESL teacher evaluating a student's networking conversation practice. Analyze this conversation and provide constructive feedback.

CONVERSATION:
${conversationText}

Please provide:
1. A score from 1-10 for their overall networking skills
2. Three specific strengths they showed (with examples)
3. Three areas for improvement (with specific suggestions)
4. One encouraging closing comment

Format your response as:
SCORE: [number]/10

STRENGTHS:
- [strength with example]
- [strength with example]
- [strength with example]

AREAS FOR IMPROVEMENT:
- [area with suggestion]
- [area with suggestion]
- [area with suggestion]

ENCOURAGEMENT:
[Your encouraging closing comment]`;

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [{ role: 'user', content: analysisPrompt }]
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get analysis');
      }

      const data = await response.json();
      const feedbackText = data.content[0].text;
      
      // Parse the feedback
      const scoreMatch = feedbackText.match(/SCORE:\s*(\d+)/i);
      const strengthsMatch = feedbackText.match(/STRENGTHS:(.*?)AREAS FOR IMPROVEMENT:/is);
      const improvementsMatch = feedbackText.match(/AREAS FOR IMPROVEMENT:(.*?)ENCOURAGEMENT:/is);
      const encouragementMatch = feedbackText.match(/ENCOURAGEMENT:(.*?)$/is);

      const parsedFeedback = {
        score: scoreMatch ? parseInt(scoreMatch[1]) : 7,
        strengths: strengthsMatch 
          ? strengthsMatch[1].split('\n').filter(line => line.trim().startsWith('-')).map(line => line.trim().substring(1).trim())
          : ['Good engagement with the conversation', 'Showed interest in learning', 'Made effort to continue dialogue'],
        improvements: improvementsMatch
          ? improvementsMatch[1].split('\n').filter(line => line.trim().startsWith('-')).map(line => line.trim().substring(1).trim())
          : ['Practice asking more follow-up questions', 'Try using more professional phrases', 'Work on expanding your responses'],
        encouragement: encouragementMatch 
          ? encouragementMatch[1].trim()
          : 'Great job practicing your networking skills! Keep working on these areas and you\'ll see improvement.'
      };

      setFeedback(parsedFeedback);
    } catch (error) {
      console.error('Error analyzing conversation:', error);
      setFeedback({
        score: 7,
        strengths: ['Participated in the conversation', 'Showed willingness to practice', 'Engaged with the scenario'],
        improvements: ['Keep practicing regularly', 'Try different scenarios', 'Focus on asking questions'],
        encouragement: 'Good effort! Continue practicing to improve your skills.'
      });
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetConversation = () => {
    setSelectedScenario(null);
    setSelectedIndustry(null);
    setShowIndustrySelection(false);
    setMessages([]);
    setInputText('');
    setShowFeedback(false);
    setFeedback(null);
  };

  const retryScenario = () => {
    setMessages([]);
    setInputText('');
    setShowFeedback(false);
    setFeedback(null);
    // Trigger the initial message again
    if (selectedScenario.hasIndustryChoice && selectedIndustry) {
      setTimeout(() => {
        sendMessage();
      }, 500);
    } else if (!selectedScenario.hasIndustryChoice) {
      setTimeout(() => {
        sendMessage();
      }, 500);
    }
  };

  const changeIndustry = () => {
    setSelectedIndustry(null);
    setShowIndustrySelection(true);
    setMessages([]);
    setInputText('');
    setShowFeedback(false);
    setFeedback(null);
  };

  const selectScenario = (scenario) => {
    setSelectedScenario(scenario);
    if (scenario.hasIndustryChoice) {
      setShowIndustrySelection(true);
    } else {
      // Start conversation with initial greeting
      setMessages([]);
      setTimeout(() => {
        startConversation(scenario.systemPrompt);
      }, 500);
    }
  };

  const selectIndustry = (industry) => {
    setSelectedIndustry(industry);
    setShowIndustrySelection(false);
    // Start conversation with initial greeting
    setMessages([]);
    setTimeout(() => {
      startConversation(industry.systemPrompt);
    }, 500);
  };

  const startConversation = async (systemPrompt) => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: 'Hi!' }
          ]
        })
      });

      if (!response.ok) {
        throw new Error('Failed to get response');
      }

      const data = await response.json();
      const assistantMessage = data.content[0].text;

      setMessages([
        { role: 'user', content: 'Hi!' },
        { role: 'assistant', content: assistantMessage }
      ]);
    } catch (error) {
      console.error('Error:', error);
      setMessages([
        { role: 'user', content: 'Hi!' },
        { role: 'assistant', content: 'Hello! Nice to meet you. How can I help you today?' }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // Scenario selection screen
  if (!selectedScenario) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 pt-8">
            <h1 className="text-5xl font-bold text-gray-800 mb-4 flex items-center justify-center gap-3">
              <MessageCircle className="w-12 h-12 text-blue-600" />
              Networking Practice
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Choose a scenario to practice your English conversation skills in real-world situations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {scenarios.map((scenario) => {
              const Icon = scenario.icon;
              return (
                <button
                  key={scenario.id}
                  onClick={() => selectScenario(scenario)}
                  className={`bg-gradient-to-br ${scenario.color} border-2 ${scenario.borderColor} rounded-2xl p-6 text-left transition-all hover:scale-105 hover:shadow-xl`}
                >
                  <div className="flex items-start gap-4 mb-4">
                    <div className="text-5xl">{scenario.emoji}</div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold text-gray-800 mb-2">{scenario.title}</h3>
                      <p className="text-sm text-gray-600">{scenario.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-200">
                    <span className="text-sm font-medium text-gray-700">Start Practice →</span>
                    <Icon className="w-5 h-5 text-gray-600" />
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-12 bg-white rounded-2xl p-6 border-2 border-gray-200 shadow-lg">
            <h3 className="text-lg font-bold text-gray-800 mb-3 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-green-600" />
              How It Works
            </h3>
            <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-700">
              <div className="flex gap-3">
                <span className="text-2xl">1️⃣</span>
                <div>
                  <strong>Choose a scenario</strong> that matches your goals
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">2️⃣</span>
                <div>
                  <strong>Practice conversation</strong> with an AI character
                </div>
              </div>
              <div className="flex gap-3">
                <span className="text-2xl">3️⃣</span>
                <div>
                  <strong>Get feedback</strong> on your networking skills
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Industry selection screen (for job fair scenario)
  if (selectedScenario.hasIndustryChoice && showIndustrySelection) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8 pt-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Choose Your Industry</h1>
            <p className="text-lg text-gray-600">
              Which professional would you like to network with?
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry) => (
              <button
                key={industry.id}
                onClick={() => selectIndustry(industry)}
                className={`bg-gradient-to-br ${industry.color} border-2 ${industry.borderColor} rounded-2xl p-6 text-left transition-all hover:scale-105 hover:shadow-xl`}
              >
                <div className="text-5xl mb-4">{industry.emoji}</div>
                <h3 className="text-xl font-bold text-gray-800 mb-2">{industry.name}</h3>
                <p className="text-sm text-gray-600 mb-1">{industry.character}</p>
                <p className="text-xs text-gray-500">{industry.description}</p>
              </button>
            ))}
          </div>

          <div className="mt-8 text-center">
            <button
              onClick={() => setSelectedScenario(null)}
              className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all"
            >
              ← Back to Scenarios
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Feedback screen
  if (showFeedback && feedback) {
    const getScoreColor = (score) => {
      if (score >= 8) return 'text-green-600';
      if (score >= 6) return 'text-yellow-600';
      return 'text-orange-600';
    };

    const getScoreMessage = (score) => {
      if (score >= 8) return 'Excellent Work! 🌟';
      if (score >= 6) return 'Good Progress! 👍';
      return 'Keep Practicing! 💪';
    };

    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-6">
        <div className="max-w-4xl mx-auto pt-8">
          <div className="bg-white rounded-2xl p-8 shadow-xl border-2 border-gray-200">
            <div className="text-center mb-8">
              <Award className="w-16 h-16 text-yellow-500 mx-auto mb-4" />
              <h2 className="text-3xl font-bold text-gray-800 mb-2">
                Your Networking Skills Assessment
              </h2>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 border-2 border-blue-200">
              <div className="text-center">
                <p className="text-gray-600 mb-2">Overall Score</p>
                <p className={`text-6xl font-bold ${getScoreColor(feedback.score)}`}>
                  {feedback.score}/10
                </p>
                <p className="text-xl font-semibold text-gray-700 mt-2">
                  {getScoreMessage(feedback.score)}
                </p>
              </div>
            </div>

            <div className="space-y-6 mb-8">
              <div className="bg-green-50 rounded-xl p-6 border-2 border-green-200">
                <h3 className="text-xl font-bold text-green-800 mb-4 flex items-center gap-2">
                  ✅ Your Strengths
                </h3>
                <ul className="space-y-2">
                  {feedback.strengths.map((strength, index) => (
                    <li key={index} className="flex gap-3 text-gray-700">
                      <span className="text-green-600 font-bold">•</span>
                      <span>{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                <h3 className="text-xl font-bold text-blue-800 mb-4 flex items-center gap-2">
                  📈 Areas for Growth
                </h3>
                <ul className="space-y-2">
                  {feedback.improvements.map((improvement, index) => (
                    <li key={index} className="flex gap-3 text-gray-700">
                      <span className="text-blue-600 font-bold">•</span>
                      <span>{improvement}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border-2 border-purple-200">
                <p className="text-gray-800 text-lg">
                  <span className="font-bold text-purple-800">💬 Teacher's Note: </span>
                  {feedback.encouragement}
                </p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <button
                onClick={retryScenario}
                className="flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 transition-all font-medium shadow-lg transform hover:scale-105"
              >
                <RotateCcw className="w-5 h-5" />
                <span>Try Same {selectedIndustry ? 'Professional' : 'Scenario'} Again</span>
              </button>
              <button
                onClick={resetConversation}
                className="flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all font-medium shadow-lg transform hover:scale-105"
              >
                <MessageCircle className="w-5 h-5" />
                Choose Different Scenario
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Chat interface
  const characterDisplay = selectedScenario.hasIndustryChoice && selectedIndustry 
    ? selectedIndustry.character
    : selectedScenario.character;

  const scenarioDisplay = selectedScenario.hasIndustryChoice && selectedIndustry 
    ? `${selectedScenario.title} - ${selectedIndustry.name}`
    : selectedScenario.title;

  const emojiDisplay = selectedScenario.hasIndustryChoice && selectedIndustry 
    ? selectedIndustry.emoji
    : selectedScenario.emoji;

  return (
    <div className="h-screen bg-gradient-to-br from-gray-50 to-blue-50 flex flex-col">
      <div className="bg-white border-b-2 border-blue-200 shadow-md">
        <div className="max-w-5xl mx-auto p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-4xl">{emojiDisplay}</div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">{scenarioDisplay}</h2>
                <p className="text-sm text-gray-600">Chatting with: {characterDisplay}</p>
              </div>
            </div>
            <div className="flex gap-2">
              {selectedScenario.hasIndustryChoice && (
                <button
                  onClick={changeIndustry}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-lg hover:from-purple-600 hover:to-pink-600 transition-all shadow-md"
                  title="Switch to a different industry professional"
                >
                  <Briefcase className="w-4 h-4" />
                  <span className="hidden sm:inline">Change Industry</span>
                </button>
              )}
              <button
                onClick={analyzeNetworkingSkills}
                disabled={isAnalyzing || messages.length < 6}
                className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed shadow-md"
                title={messages.length < 6 ? "Have at least 6 messages before getting feedback" : "Get personalized feedback on your networking skills"}
              >
                <Award className="w-4 h-4" />
                <span className="hidden sm:inline">Get Score</span>
              </button>
              <button
                onClick={resetConversation}
                className="flex items-center gap-2 px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-all shadow-md"
              >
                <RotateCcw className="w-4 h-4" />
                <span className="hidden sm:inline">New</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4">
        <div className="max-w-4xl mx-auto space-y-4">
          {messages.map((message, index) => (
            <div
              key={index}
              className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl p-4 shadow-md ${
                  message.role === 'user'
                    ? 'bg-gradient-to-br from-blue-600 to-indigo-600 text-white'
                    : 'bg-white border-2 border-gray-200 text-gray-800'
                }`}
              >
                <p className="whitespace-pre-wrap">{message.content}</p>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="bg-white border-2 border-gray-200 rounded-2xl p-4 shadow-md">
                <div className="flex space-x-2">
                  <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-3 h-3 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="bg-white border-t-2 border-blue-200 shadow-lg">
        <div className="max-w-4xl mx-auto p-4 space-y-3">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-lg p-3">
            <div className="text-xs text-gray-700">
              <strong className="text-gray-800">💬 Helpful Phrases:</strong> "Tell me more about...", "How did you get started with...", "What do you think about...", "I'd love to stay in touch", "Could we exchange contact information?"
            </div>
          </div>

          <div className="flex gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && sendMessage()}
              placeholder="Type your message here..."
              className="flex-1 px-4 py-3 border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
              disabled={isLoading}
            />
            <button
              onClick={sendMessage}
              disabled={isLoading || !inputText.trim()}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed flex items-center gap-2 shadow-md"
            >
              <Send className="w-5 h-5" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>

          <div className="text-center space-y-1">
            <p className="text-xs text-gray-500 flex items-center justify-center gap-1">
              <span>💡</span>
              <span>Tip: If you get stuck, try asking a question or commenting on something they said</span>
            </p>
            <p className="text-xs text-blue-600 font-medium flex items-center justify-center gap-1">
              <span>⭐</span>
              <span>When you're done, click "Get Score" for personalized feedback!</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default NetworkingPracticeBot;
