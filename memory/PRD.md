# NexaTech IT Services Website - Product Requirements Document

## Original Problem Statement
Build an ultra-high-profile, world-class techy website for an IT services business offering:
- Website design & development
- App development
- AI Chatbots
- AI-powered automated call systems
- Cloud solutions
- Digital transformation

**Key Requirements:**
- Modern techy dark theme with sharp edges and cyan-green accents
- AI-powered FAQ chatbot for automatic customer support
- Multi-language support (English, Spanish, Mandarin, Arabic, Hindi, French)
- Contact form for lead generation
- Global business positioning
- Professional, conversion-optimized design

## Tech Stack
- **Frontend:** React, Tailwind CSS (via index.css), Shadcn UI components
- **Backend:** FastAPI, Python
- **Database:** MongoDB
- **AI Integration:** Emergent LLM (GPT-5.1 recommended)

## User Personas
1. **Potential Clients:** Business owners seeking IT transformation services
2. **Global Audience:** Multi-language users from 50+ countries
3. **Tech-Savvy Decision Makers:** Looking for cutting-edge solutions

## Implementation Status

### ✅ Completed (January 30, 2025)

#### Animations & Micro-Interactions
1. **Entrance Animations**
   - Fade-in-up animations for hero content (staggered 0.2s-0.8s delays)
   - Slide-in-left animations for contact section
   - Slide-in-right animations for contact form
   - Service cards with sequential fade-in (0.1s-0.6s delays)
   
2. **Hover Effects**
   - Service cards: lift + scale + glow + shimmer sweep
   - Service icons: scale + rotate + color change
   - Buttons: ripple effect + lift + enhanced shadow
   - Contact details: slide animation + icon transformation
   - Stats: scale-up on hover with glow effect
   
3. **Continuous Animations**
   - Shimmer effect on hero gradient text
   - Floating background grid animation
   - Pulsing glow on AI chat button
   - Underline growth animation on "Learn More" links
   
4. **Interactive Transitions**
   - Smooth form input focus states with lift effect
   - Button ripple animations
   - Language dropdown slide-in
   - Section title underline with glow

#### Frontend Implementation
1. **Header Component** (`/app/frontend/src/components/Header.jsx`)
   - Fixed navigation with logo (NEXATECH)
   - Language selector with 6 languages
   - Smooth scroll navigation
   - Mobile responsive with hamburger menu
   - Sharp-edged buttons with dark theme

2. **Hero Section** (`/app/frontend/src/components/Hero.jsx`)
   - Large impactful headline with cyan-green gradient accent
   - Compelling value proposition
   - Dual CTA buttons (Start Your Project, Explore Services)
   - Stats showcase (500+ Projects, 50+ Countries, 98% Satisfaction)
   - Tech grid background pattern

3. **Services Section** (`/app/frontend/src/components/Services.jsx`)
   - 6 service cards with hover effects
   - Services included:
     * Web Development & Design
     * Mobile App Development
     * AI Chatbots & Automation
     * AI Voice Call Systems
     * Cloud Solutions
     * Digital Transformation
   - Icon-based design with feature lists
   - Sharp-edged cards with subtle borders

4. **AI Chat Component** (`/app/frontend/src/components/AIChat.jsx`)
   - Floating chat button with AI badge
   - Full chat interface with mock responses
   - Context-aware FAQ responses
   - Typing indicators
   - Minimizable chat window
   - Currently using MOCK DATA

5. **Contact Section** (`/app/frontend/src/components/Contact.jsx`)
   - Split layout with contact info + form
   - Contact details (email, phone, global presence)
   - 24/7 availability indicator
   - Service selection dropdown
   - Form validation
   - Currently using MOCK submission

6. **Footer Component** (`/app/frontend/src/components/Footer.jsx`)
   - Brand information and tagline
   - Social media links
   - Quick links (Services, Company, Legal)
   - Back to top functionality
   - Copyright information

7. **Design System** (`/app/frontend/src/App.css`)
   - Dark theme with black background (#000000)
   - Cyan-green brand color (#00FFD1)
   - Sharp corners (border-radius: 0px)
   - High contrast typography
   - Smooth transitions and hover effects
   - Fully responsive (mobile, tablet, desktop)

8. **Mock Data** (`/app/frontend/src/mockData.js`)
   - 6 IT services with descriptions
   - FAQ data
   - 6 language options
   - Testimonials
   - Stats
   - Chat responses

## API Contracts (To Be Implemented)

### Backend Endpoints Needed

#### 1. Contact Form Submission
```
POST /api/contact
Request Body:
{
  "name": "string",
  "email": "string",
  "phone": "string",
  "service": "string",
  "message": "string",
  "language": "string"
}
Response: { "success": true, "message": "Contact form submitted" }
```

#### 2. AI Chat
```
POST /api/chat
Request Body:
{
  "message": "string",
  "session_id": "string",
  "language": "string"
}
Response: { "response": "string", "session_id": "string" }

GET /api/chat/history/{session_id}
Response: { "messages": [...] }
```

#### 3. Language Support
```
GET /api/translations/{lang_code}
Response: { "translations": {...} }
```

## MongoDB Collections Needed

### 1. contacts
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  service: String,
  message: String,
  language: String,
  created_at: DateTime,
  status: String // "new", "contacted", "converted"
}
```

### 2. chat_sessions
```javascript
{
  _id: ObjectId,
  session_id: String,
  messages: [
    {
      role: String, // "user" or "assistant"
      content: String,
      timestamp: DateTime
    }
  ],
  language: String,
  created_at: DateTime,
  last_activity: DateTime
}
```

### 3. faqs
```javascript
{
  _id: ObjectId,
  question: String,
  answer: String,
  category: String,
  language: String,
  priority: Number
}
```

## Integration Requirements

### AI Chat Integration
- **Provider:** Emergent LLM (using EMERGENT_LLM_KEY)
- **Model:** gpt-5.1 (recommended) or claude-4-sonnet-20250514
- **Library:** emergentintegrations
- **Features Required:**
  - Multi-language support
  - Context retention per session
  - FAQ knowledge base
  - Friendly, professional tone
  - Service recommendation capability

## Prioritized Backlog

### P0 - Critical (Backend Development)
1. ⏳ Implement backend API for contact form submission
2. ⏳ Integrate real AI chatbot with Emergent LLM
3. ⏳ Set up MongoDB collections and models
4. ⏳ Create chat session management
5. ⏳ Connect frontend to backend APIs
6. ⏳ Remove all mock data and use real data

### P1 - Important (Enhancements)
1. ⏳ Implement actual multi-language translations
2. ⏳ Add email notification system for contact form
3. ⏳ Create admin dashboard to view contacts
4. ⏳ Add analytics tracking (page views, conversions)
5. ⏳ Implement rate limiting for AI chat
6. ⏳ Add SEO meta tags and structured data

### P2 - Nice to Have (Future Features)
1. ⏳ Blog/Case studies section
2. ⏳ Portfolio showcase with project examples
3. ⏳ Team member profiles
4. ⏳ Live chat with human handoff option
5. ⏳ Video testimonials
6. ⏳ Pricing calculator
7. ⏳ Client portal for project tracking

## Next Action Items

### Immediate Next Steps:
1. **Get user approval** for frontend design and functionality
2. **Proceed with backend development:**
   - Install emergentintegrations library
   - Set up AI chat endpoint with Emergent LLM key
   - Create contact form submission endpoint
   - Implement MongoDB models
3. **Frontend-Backend Integration:**
   - Replace mock data with API calls
   - Test all user flows end-to-end
4. **Testing & QA:**
   - Test AI chat with various queries
   - Test contact form submission
   - Test multi-language selector
   - Mobile responsiveness testing

### Business Enhancement Suggestion:
**Lead Magnet:** Add a "Free IT Consultation" scheduler or "Get Free Website Audit" CTA to increase conversion rates and capture more qualified leads.

---

**Document Version:** 1.0  
**Last Updated:** January 30, 2025  
**Status:** Frontend Complete (Mock Data) | Backend Pending
