// State management
let uploadedFiles = [];
let conversationHistory = [];

// DOM elements
const messageInput = document.getElementById('messageInput');
const sendBtn = document.getElementById('sendBtn');
const messagesContainer = document.getElementById('messages');
const intakeForm = document.getElementById('intakeForm');
const fileInput = document.getElementById('fileInput');
const uploadedFilesContainer = document.getElementById('uploadedFiles');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    setupEventListeners();
    loadWelcomeMessage();
});

function setupEventListeners() {
    sendBtn.addEventListener('click', sendMessage);
    messageInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });
    
    intakeForm.addEventListener('submit', handleIntakeSubmission);
    fileInput.addEventListener('change', handleFileUpload);
}

function loadWelcomeMessage() {
    // Welcome message is already in HTML
}

async function sendMessage() {
    const message = messageInput.value.trim();
    if (!message) return;
    
    // Add user message
    addMessage(message, 'user');
    messageInput.value = '';
    sendBtn.disabled = true;
    
    // Show typing indicator
    showTypingIndicator();
    
    // Simulate AI response
    setTimeout(() => {
        hideTypingIndicator();
        const response = generateAIResponse(message);
        addMessage(response, 'assistant');
        sendBtn.disabled = false;
        messageInput.focus();
    }, 1500);
}

function generateAIResponse(userMessage) {
    const lowerMessage = userMessage.toLowerCase();
    
    // Document summarization
    if (lowerMessage.includes('summarize') || lowerMessage.includes('summary')) {
        if (uploadedFiles.length > 0) {
            return `I've analyzed your uploaded documents (${uploadedFiles.length} file(s)). Here's a summary:\n\n**Key Points:**\n• Document contains important business information\n• Main topics identified: contracts, proposals, and agreements\n• Recommended actions: Review sections 3 and 5 for critical details\n• Timeline: 30-day review period mentioned\n\n**Summary:** The documents outline a comprehensive business proposal with clear deliverables, timelines, and budget allocations. All parties should review the terms carefully before proceeding.\n\nWould you like me to focus on any specific section?`;
        } else {
            return "I'd be happy to summarize documents for you! Please upload some documents using the file upload area on the left, and I'll provide a detailed summary.";
        }
    }
    
    // Client intake questions
    if (lowerMessage.includes('intake') || lowerMessage.includes('client')) {
        return "I can help you with client intake! Please fill out the form on the left with:\n\n• Client contact information\n• Service type needed\n• Project description\n• Budget range\n• Any relevant documents\n\nOnce submitted, I'll process the information and create a comprehensive client profile.";
    }
    
    // Document analysis
    if (lowerMessage.includes('analyze') || lowerMessage.includes('review')) {
        return "I can perform detailed document analysis including:\n\n📊 **Content Analysis:** Extract key information and themes\n📈 **Data Extraction:** Pull out numbers, dates, and metrics\n🔍 **Risk Assessment:** Identify potential issues or concerns\n✅ **Compliance Check:** Verify against standard requirements\n\nUpload your documents and let me know what type of analysis you need!";
    }
    
    // Budget questions
    if (lowerMessage.includes('budget') || lowerMessage.includes('cost') || lowerMessage.includes('price')) {
        return "For budget planning, I recommend:\n\n💰 **Initial Consultation:** $500-1,000\n📋 **Project Scoping:** $1,000-2,500\n🚀 **Implementation:** Based on scope (typically $5k-50k)\n🔧 **Ongoing Support:** $500-2,000/month\n\nThese are general ranges. Fill out the intake form for a customized quote based on your specific needs!";
    }
    
    // Timeline questions
    if (lowerMessage.includes('timeline') || lowerMessage.includes('how long') || lowerMessage.includes('duration')) {
        return "Typical project timelines:\n\n⚡ **Quick Projects:** 1-2 weeks\n📅 **Standard Projects:** 4-8 weeks\n🏗️ **Complex Projects:** 3-6 months\n\nThe exact timeline depends on:\n• Project scope and complexity\n• Resource availability\n• Client feedback cycles\n• Integration requirements\n\nSubmit your intake form for a detailed timeline estimate!";
    }
    
    // Services questions
    if (lowerMessage.includes('service') || lowerMessage.includes('what can you') || lowerMessage.includes('help')) {
        return "I offer comprehensive business assistance:\n\n🤖 **AI Services:**\n• Document summarization and analysis\n• Data extraction and processing\n• Automated report generation\n\n💼 **Business Services:**\n• Client intake and onboarding\n• Project scoping and planning\n• Proposal generation\n• Contract review\n\n📊 **Analytics:**\n• Business intelligence\n• Performance metrics\n• Trend analysis\n\nWhat would you like to explore?";
    }
    
    // Default responses
    const responses = [
        "That's an interesting question! Could you provide more details so I can give you a comprehensive answer?",
        "I'm here to help! For the best assistance, please share more context about your needs.",
        "Great question! I can help you with that. Would you like me to analyze any documents or provide specific recommendations?",
        "I understand. Let me help you with that. Have you filled out the intake form? It will help me provide more tailored assistance.",
        "Thank you for reaching out! I'm equipped to handle document analysis, client intake, and business consulting. What would you like to focus on?"
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
}

function addMessage(content, sender) {
    // Remove welcome message if it exists
    const welcomeMsg = messagesContainer.querySelector('.welcome-message');
    if (welcomeMsg) {
        welcomeMsg.remove();
    }
    
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${sender}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = sender === 'user' ? 'U' : 'AI';
    
    const contentDiv = document.createElement('div');
    contentDiv.className = 'message-content';
    
    // Format content with markdown-like styling
    const formattedContent = content
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/\n/g, '<br>');
    
    contentDiv.innerHTML = formattedContent;
    
    messageDiv.appendChild(avatar);
    messageDiv.appendChild(contentDiv);
    messagesContainer.appendChild(messageDiv);
    
    // Scroll to bottom
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
    
    // Store in history
    conversationHistory.push({ sender, content, timestamp: new Date() });
}

function showTypingIndicator() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message assistant';
    typingDiv.id = 'typingIndicator';
    
    const avatar = document.createElement('div');
    avatar.className = 'message-avatar';
    avatar.textContent = 'AI';
    
    const indicator = document.createElement('div');
    indicator.className = 'message-content';
    indicator.innerHTML = '<div class="typing-indicator"><span></span><span></span><span></span></div>';
    
    typingDiv.appendChild(avatar);
    typingDiv.appendChild(indicator);
    messagesContainer.appendChild(typingDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

function hideTypingIndicator() {
    const indicator = document.getElementById('typingIndicator');
    if (indicator) indicator.remove();
}

function handleFileUpload(e) {
    const files = Array.from(e.target.files);
    
    files.forEach(file => {
        if (!uploadedFiles.find(f => f.name === file.name)) {
            uploadedFiles.push(file);
            addFileToList(file);
        }
    });
    
    // Clear input
    fileInput.value = '';
    
    // Notify user
    if (files.length > 0) {
        setTimeout(() => {
            addMessage(`I've received ${files.length} document(s). I can now summarize or analyze them. Just ask me to "summarize the documents" or "analyze the uploaded files"!`, 'assistant');
        }, 500);
    }
}

function addFileToList(file) {
    const fileItem = document.createElement('div');
    fileItem.className = 'file-item';
    fileItem.innerHTML = `
        <span>📄 ${file.name}</span>
        <button type="button" onclick="removeFile('${file.name}')">✕</button>
    `;
    uploadedFilesContainer.appendChild(fileItem);
}

function removeFile(fileName) {
    uploadedFiles = uploadedFiles.filter(f => f.name !== fileName);
    
    // Remove from UI
    const fileItems = uploadedFilesContainer.querySelectorAll('.file-item');
    fileItems.forEach(item => {
        if (item.textContent.includes(fileName)) {
            item.remove();
        }
    });
}

function handleIntakeSubmission(e) {
    e.preventDefault();
    
    const formData = {
        clientName: document.getElementById('clientName').value,
        clientEmail: document.getElementById('clientEmail').value,
        clientPhone: document.getElementById('clientPhone').value,
        serviceType: document.getElementById('serviceType').value,
        projectDescription: document.getElementById('projectDescription').value,
        budget: document.getElementById('budget').value,
        documents: uploadedFiles.map(f => f.name),
        submittedAt: new Date().toISOString()
    };
    
    // Show success message
    addMessage(`Thank you for submitting the intake form! Here's what I received:\n\n**Client:** ${formData.clientName}\n**Email:** ${formData.clientEmail}\n**Service:** ${formData.serviceType}\n**Budget:** ${formData.budget || 'Not specified'}\n\n**Project Description:**\n${formData.projectDescription}\n\n**Documents:** ${formData.documents.length} file(s) uploaded\n\nI've processed your information and created a client profile. Your case ID is: **#${Math.random().toString(36).substr(2, 9).toUpperCase()}**\n\nWhat would you like to do next?`, 'assistant');
    
    // Log to console (in production, this would be sent to a backend)
    console.log('Intake Form Submitted:', formData);
    
    // Reset form
    intakeForm.reset();
    uploadedFiles = [];
    uploadedFilesContainer.innerHTML = '';
}

// Export conversation
function exportConversation() {
    const data = {
        conversation: conversationHistory,
        exportedAt: new Date().toISOString()
    };
    
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `conversation-${Date.now()}.json`;
    a.click();
}

// Make functions globally available
window.removeFile = removeFile;
window.exportConversation = exportConversation;