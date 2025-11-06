# LLM Business Assistant

AI-powered chatbot for document summarization and client intake.

## Features

- 📄 **Document Upload & Summarization**: Upload PDF, DOC, DOCX, TXT files and get instant summaries
- 💼 **Client Intake Form**: Structured form for collecting client information
- 💬 **Interactive Chat**: AI-powered Q&A for business consulting
- 📊 **Data Analysis**: Extract insights from uploaded documents
- 🔄 **Session Management**: Track conversation history

## Quick Start

### 1. Install Dependencies

```bash
pip install -r requirements.txt
```

### 2. Start the Server

```bash
python server.py
```

### 3. Open in Browser

Navigate to: `http://localhost:5000`

## Usage

### Client Intake Form

1. Fill out the form on the left sidebar:
   - Client Name
   - Email
   - Phone
   - Service Type
   - Project Description
   - Budget Range

2. Upload relevant documents (optional)

3. Click "Submit Intake Form"

### Document Summarization

1. Upload documents using the file upload area
2. Ask the chatbot to "summarize the documents"
3. Get instant analysis and key points

### Chat Interface

Ask questions like:
- "What services do you offer?"
- "What's the typical timeline for a project?"
- "Can you analyze the uploaded documents?"
- "What's included in the consulting package?"

## API Endpoints

### Submit Intake Form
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

### Upload Document
```http
POST /api/upload
Content-Type: multipart/form-data

file: [binary]
clientId: "client123"
```

### Summarize Documents
```http
POST /api/summarize
Content-Type: application/json

{
  "documentIds": ["doc1", "doc2"]
}
```

### Chat
```http
POST /api/chat
Content-Type: application/json

{
  "message": "What services do you offer?",
  "conversationId": "conv123"
}
```

## Customization

### Modify Response Templates

Edit `app.js` to customize AI responses:

```javascript
function generateAIResponse(userMessage) {
    // Add your custom logic here
    if (userMessage.includes('custom_keyword')) {
        return "Your custom response";
    }
    // ...
}
```

### Add Form Fields

Edit `index.html` to add new form fields:

```html
<div class="form-group">
    <label for="newField">New Field</label>
    <input type="text" id="newField">
</div>
```

### Styling

Modify `style.css` to change the appearance:

```css
.container {
    /* Your custom styles */
}
```

## Integration with LLM APIs

To integrate with actual LLM APIs (OpenAI, Anthropic, etc.), modify `server.py`:

```python
import openai

def generate_chat_response(message, conversation_id):
    response = openai.ChatCompletion.create(
        model="gpt-4",
        messages=[
            {"role": "user", "content": message}
        ]
    )
    return response.choices[0].message.content
```

## File Structure

```
llm-business-assistant/
├── index.html          # Main UI
├── style.css           # Styling
├── app.js              # Frontend logic
├── server.py           # Backend API
├── requirements.txt    # Python dependencies
└── README.md          # This file
```

## Production Deployment

### Using Gunicorn

```bash
pip install gunicorn
gunicorn -w 4 -b 0.0.0.0:5000 server:app
```

### Using Docker

```dockerfile
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "server.py"]
```

## Troubleshooting

**Server won't start**
- Check if port 5000 is available
- Try a different port: `python server.py --port 8000`

**File upload fails**
- Check file size (default limit: 16MB)
- Verify file format is supported
- Check upload folder permissions

**Chat not responding**
- Check browser console for errors
- Verify server is running
- Check network tab for API calls

## License

MIT License - Free for commercial and personal use.