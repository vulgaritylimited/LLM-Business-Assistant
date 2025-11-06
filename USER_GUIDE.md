# LLM Business Assistant - User Guide

## Table of Contents
1. [Getting Started](#getting-started)
2. [Interface Overview](#interface-overview)
3. [Client Intake Form](#client-intake-form)
4. [Document Management](#document-management)
5. [Chat Interface](#chat-interface)
6. [Advanced Features](#advanced-features)
7. [Tips & Best Practices](#tips--best-practices)

---

## Getting Started

### Launching the Application

1. Open terminal/command prompt
2. Navigate to the application folder
3. Run: `python server.py`
4. Open browser to: `http://localhost:5000`

### First Look

When you open the application, you'll see:
- **Left Sidebar:** Client intake form
- **Center Area:** Chat interface
- **Top Header:** Application title and description

---

## Interface Overview

### Main Components

```
┌─────────────────────────────────────────────────────┐
│  🤖 LLM Business Assistant                          │
│  Document Summarization & Client Intake System     │
├──────────────┬──────────────────────────────────────┤
│              │                                      │
│  Client      │         Chat Area                   │
│  Intake      │                                      │
│  Form        │    [Messages Display]               │
│              │                                      │
│  [Form       │    [Type message here...]           │
│   Fields]    │    [Send Button]                    │
│              │                                      │
│  [Upload]    │                                      │
│              │                                      │
│  [Submit]    │                                      │
│              │                                      │
└──────────────┴──────────────────────────────────────┘
```

---

## Client Intake Form

### Form Fields

#### 1. Client Name (Required)
- Enter the full name of the client
- Example: "John Doe"

#### 2. Email (Required)
- Enter a valid email address
- Example: "john.doe@company.com"

#### 3. Phone (Optional)
- Enter phone number with country code
- Example: "+1 (555) 123-4567"

#### 4. Service Type (Required)
Select from:
- **Consulting** - Business consulting services
- **Development** - Software development
- **Design** - Design and creative services
- **Marketing** - Marketing and advertising
- **Other** - Other services

#### 5. Project Description (Required)
- Detailed description of the project
- Include goals, requirements, and expectations
- Minimum 50 characters recommended

#### 6. Budget Range (Optional)
Select from:
- Under $5,000
- $5,000 - $10,000
- $10,000 - $25,000
- $25,000 - $50,000
- Over $50,000

### Submitting the Form

1. Fill all required fields (marked with *)
2. Upload relevant documents (optional)
3. Click "Submit Intake Form"
4. Confirmation message appears in chat
5. Case ID is generated automatically

### Form Validation

The form validates:
- ✅ Required fields are filled
- ✅ Email format is correct
- ✅ Phone format is valid (if provided)
- ✅ Description has minimum length

---

## Document Management

### Uploading Documents

#### Supported Formats
- **PDF** (.pdf)
- **Word** (.doc, .docx)
- **Text** (.txt)

#### Upload Process

1. **Click Upload Area**
   - Located in the client intake form
   - Shows "📎 Upload Documents"

2. **Select Files**
   - Choose one or multiple files
   - Maximum size: 16 MB per file
   - Multiple files can be uploaded

3. **View Uploaded Files**
   - Files appear below upload area
   - Each file shows name and remove button
   - Click ✕ to remove a file

#### Document Processing

After upload:
- Files are stored securely
- AI assistant is notified
- Ready for summarization

### Document Summarization

#### Request Summary

In the chat, type:
- "Summarize the documents"
- "Give me a summary of uploaded files"
- "Analyze the documents"

#### Summary Includes

- **Statistics:** Word count, page count
- **Key Points:** Main topics identified
- **Recommendations:** Suggested actions
- **Content Preview:** First 300 characters

#### Example Summary

```
Document Summary: contract.pdf

Statistics:
- Word Count: 2,450
- Character Count: 15,230
- Estimated Reading Time: 12 minutes

Key Points:
- Document contains structured business information
- Multiple sections identified with clear headings
- Contains actionable items and recommendations
- Includes dates, numbers, and specific details

Recommendations:
- Review all sections carefully
- Pay attention to highlighted action items
- Verify all dates and deadlines
- Cross-reference with related documents
```

---

## Chat Interface

### Starting a Conversation

1. **Type Your Message**
   - Click the input box at the bottom
   - Type your question or request
   - Press Enter or click Send

2. **Message Types**
   - Questions about services
   - Document analysis requests
   - Business consulting queries
   - General information

### Common Questions

#### About Services
```
You: "What services do you offer?"

AI: I offer comprehensive business assistance:

🤖 AI Services:
• Document summarization and analysis
• Data extraction and processing
• Automated report generation

💼 Business Services:
• Client intake and onboarding
• Project scoping and planning
• Proposal generation
• Contract review

📊 Analytics:
• Business intelligence
• Performance metrics
• Trend analysis
```

#### About Pricing
```
You: "What are your rates?"

AI: For budget planning, I recommend:

💰 Initial Consultation: $500-1,000
📋 Project Scoping: $1,000-2,500
🚀 Implementation: Based on scope (typically $5k-50k)
🔧 Ongoing Support: $500-2,000/month
```

#### About Timeline
```
You: "How long does a project take?"

AI: Typical project timelines:

⚡ Quick Projects: 1-2 weeks
📅 Standard Projects: 4-8 weeks
🏗️ Complex Projects: 3-6 months

The exact timeline depends on:
• Project scope and complexity
• Resource availability
• Client feedback cycles
• Integration requirements
```

### Chat Features

#### Message History
- All messages are saved
- Scroll up to view previous messages
- Conversation persists during session

#### Typing Indicator
- Shows when AI is processing
- Three animated dots
- Indicates response is coming

#### Message Formatting
- **Bold text** for emphasis
- Bullet points for lists
- Line breaks for readability
- Emojis for visual appeal

---

## Advanced Features

### API Integration

The application provides REST API endpoints:

#### Submit Intake
```http
POST /api/intake
Content-Type: application/json

{
  "clientName": "John Doe",
  "clientEmail": "john@example.com",
  "serviceType": "consulting",
  "projectDescription": "Need help with...",
  "budget": "10k-25k"
}
```

#### Upload Document
```http
POST /api/upload
Content-Type: multipart/form-data

file: [binary]
clientId: "client123"
```

#### Chat
```http
POST /api/chat
Content-Type: application/json

{
  "message": "What services do you offer?",
  "conversationId": "conv123"
}
```

### Data Export

#### Export Conversation
```javascript
// In browser console
exportConversation()
```

This downloads a JSON file with:
- All messages
- Timestamps
- Client information
- Document references

### Customization

#### Change Colors
Edit `style.css`:
```css
:root {
    --primary-color: #667eea;
    --secondary-color: #764ba2;
}
```

#### Add Custom Responses
Edit `app.js`:
```javascript
function generateAIResponse(userMessage) {
    if (userMessage.includes('custom')) {
        return "Your custom response";
    }
}
```

---

## Tips & Best Practices

### For Best Results

#### Client Intake
✅ **DO:**
- Fill all required fields completely
- Provide detailed project descriptions
- Upload relevant documents
- Be specific about requirements

❌ **DON'T:**
- Leave required fields empty
- Use vague descriptions
- Upload unrelated files
- Skip budget information

#### Document Upload
✅ **DO:**
- Upload relevant documents only
- Use supported formats
- Keep files under 16 MB
- Name files descriptively

❌ **DON'T:**
- Upload corrupted files
- Exceed size limits
- Upload sensitive data without encryption
- Use unsupported formats

#### Chat Interaction
✅ **DO:**
- Ask clear, specific questions
- Provide context when needed
- Use proper grammar
- Be patient for responses

❌ **DON'T:**
- Ask multiple questions at once
- Use unclear language
- Expect instant responses
- Spam the chat

### Workflow Recommendations

#### New Client Onboarding
1. Have client fill intake form
2. Upload project documents
3. Review AI summary
4. Ask clarifying questions via chat
5. Export conversation for records

#### Document Analysis
1. Upload documents first
2. Wait for upload confirmation
3. Request summary
4. Ask specific questions about content
5. Save summary for reference

#### Consultation Session
1. Start with general questions
2. Get service information
3. Discuss specific needs
4. Request pricing estimates
5. Schedule follow-up

### Keyboard Shortcuts

- **Enter:** Send message
- **Ctrl/Cmd + A:** Select all text
- **Ctrl/Cmd + C:** Copy text
- **Ctrl/Cmd + V:** Paste text

### Performance Tips

#### For Faster Performance
- Close unused browser tabs
- Clear browser cache regularly
- Use modern browsers (Chrome, Firefox, Edge)
- Ensure stable internet connection

#### For Better Experience
- Use desktop/laptop for full features
- Enable JavaScript
- Allow cookies for session management
- Use recommended screen resolution (1920x1080+)

---

## Troubleshooting

### Common Issues

#### Form Won't Submit
- Check all required fields are filled
- Verify email format
- Ensure description is long enough
- Try refreshing the page

#### Documents Won't Upload
- Check file size (max 16 MB)
- Verify file format is supported
- Ensure stable internet connection
- Try uploading one file at a time

#### Chat Not Responding
- Check internet connection
- Refresh the page
- Clear browser cache
- Restart the server

#### Can't Access Application
- Verify server is running
- Check URL: `http://localhost:5000`
- Try different browser
- Check firewall settings

---

## Getting Help

### Resources
- **Installation Guide:** INSTALLATION.md
- **Use Cases:** USE_CASES.md
- **FAQ:** docs/FAQ.md
- **Troubleshooting:** docs/TROUBLESHOOTING.md

### Support Channels
- Check documentation first
- Review example files
- Test with sample data
- Contact system administrator

---

**Happy Automating! 🚀**

For more information, see the complete documentation in the `docs/` folder.