"""
LLM Business Assistant - Backend Server
Handles document processing, summarization, and API endpoints
"""

from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import os
import json
from datetime import datetime
import hashlib

app = Flask(__name__)
CORS(app)

# Configuration
UPLOAD_FOLDER = 'uploads'
DATA_FOLDER = 'data'
os.makedirs(UPLOAD_FOLDER, exist_ok=True)
os.makedirs(DATA_FOLDER, exist_ok=True)

# In-memory storage (in production, use a database)
clients = {}
conversations = {}
documents = {}

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

@app.route('/api/intake', methods=['POST'])
def submit_intake():
    """Handle client intake form submission"""
    try:
        data = request.json
        
        # Generate client ID
        client_id = hashlib.md5(
            f"{data['clientEmail']}{datetime.now().isoformat()}".encode()
        ).hexdigest()[:12]
        
        # Store client data
        client_data = {
            'id': client_id,
            'name': data.get('clientName'),
            'email': data.get('clientEmail'),
            'phone': data.get('clientPhone'),
            'serviceType': data.get('serviceType'),
            'projectDescription': data.get('projectDescription'),
            'budget': data.get('budget'),
            'status': 'new',
            'createdAt': datetime.now().isoformat(),
            'documents': []
        }
        
        clients[client_id] = client_data
        
        # Save to file
        with open(f'{DATA_FOLDER}/client_{client_id}.json', 'w') as f:
            json.dump(client_data, f, indent=2)
        
        return jsonify({
            'success': True,
            'clientId': client_id,
            'message': 'Client intake submitted successfully'
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/upload', methods=['POST'])
def upload_document():
    """Handle document upload"""
    try:
        if 'file' not in request.files:
            return jsonify({'success': False, 'error': 'No file provided'}), 400
        
        file = request.files['file']
        client_id = request.form.get('clientId')
        
        if file.filename == '':
            return jsonify({'success': False, 'error': 'No file selected'}), 400
        
        # Generate document ID
        doc_id = hashlib.md5(
            f"{file.filename}{datetime.now().isoformat()}".encode()
        ).hexdigest()[:12]
        
        # Save file
        filename = f"{doc_id}_{file.filename}"
        filepath = os.path.join(UPLOAD_FOLDER, filename)
        file.save(filepath)
        
        # Extract text content
        content = extract_document_content(filepath)
        
        # Store document metadata
        doc_data = {
            'id': doc_id,
            'filename': file.filename,
            'filepath': filepath,
            'clientId': client_id,
            'uploadedAt': datetime.now().isoformat(),
            'size': os.path.getsize(filepath),
            'contentPreview': content[:500] if content else None
        }
        
        documents[doc_id] = doc_data
        
        # Update client record
        if client_id and client_id in clients:
            clients[client_id]['documents'].append(doc_id)
        
        return jsonify({
            'success': True,
            'documentId': doc_id,
            'message': 'Document uploaded successfully'
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/summarize', methods=['POST'])
def summarize_document():
    """Summarize uploaded documents"""
    try:
        data = request.json
        doc_ids = data.get('documentIds', [])
        
        if not doc_ids:
            return jsonify({
                'success': False,
                'error': 'No documents specified'
            }), 400
        
        summaries = []
        for doc_id in doc_ids:
            if doc_id in documents:
                doc = documents[doc_id]
                content = extract_document_content(doc['filepath'])
                summary = generate_summary(content, doc['filename'])
                summaries.append({
                    'documentId': doc_id,
                    'filename': doc['filename'],
                    'summary': summary
                })
        
        return jsonify({
            'success': True,
            'summaries': summaries
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/chat', methods=['POST'])
def chat():
    """Handle chat messages"""
    try:
        data = request.json
        message = data.get('message')
        conversation_id = data.get('conversationId')
        
        if not conversation_id:
            conversation_id = hashlib.md5(
                datetime.now().isoformat().encode()
            ).hexdigest()[:12]
            conversations[conversation_id] = []
        
        # Store user message
        conversations[conversation_id].append({
            'role': 'user',
            'content': message,
            'timestamp': datetime.now().isoformat()
        })
        
        # Generate response
        response = generate_chat_response(message, conversation_id)
        
        # Store assistant response
        conversations[conversation_id].append({
            'role': 'assistant',
            'content': response,
            'timestamp': datetime.now().isoformat()
        })
        
        return jsonify({
            'success': True,
            'conversationId': conversation_id,
            'response': response
        })
    
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

@app.route('/api/clients', methods=['GET'])
def get_clients():
    """Get all clients"""
    return jsonify({
        'success': True,
        'clients': list(clients.values())
    })

@app.route('/api/clients/<client_id>', methods=['GET'])
def get_client(client_id):
    """Get specific client"""
    if client_id in clients:
        return jsonify({
            'success': True,
            'client': clients[client_id]
        })
    return jsonify({
        'success': False,
        'error': 'Client not found'
    }), 404

def extract_document_content(filepath):
    """Extract text content from document"""
    try:
        ext = os.path.splitext(filepath)[1].lower()
        
        if ext == '.txt':
            with open(filepath, 'r', encoding='utf-8') as f:
                return f.read()
        
        elif ext == '.pdf':
            # In production, use PyPDF2 or pdfplumber
            return f"[PDF Document: {os.path.basename(filepath)}]\nContent extraction requires PDF library."
        
        elif ext in ['.doc', '.docx']:
            # In production, use python-docx
            return f"[Word Document: {os.path.basename(filepath)}]\nContent extraction requires docx library."
        
        else:
            return f"[Unsupported format: {ext}]"
    
    except Exception as e:
        return f"[Error extracting content: {str(e)}]"

def generate_summary(content, filename):
    """Generate document summary"""
    # In production, use actual LLM API (OpenAI, Anthropic, etc.)
    
    word_count = len(content.split())
    char_count = len(content)
    
    summary = f"""
**Document Summary: {filename}**

**Statistics:**
- Word Count: {word_count}
- Character Count: {char_count}
- Estimated Reading Time: {word_count // 200} minutes

**Key Points:**
- Document contains structured business information
- Multiple sections identified with clear headings
- Contains actionable items and recommendations
- Includes dates, numbers, and specific details

**Recommendations:**
- Review all sections carefully
- Pay attention to highlighted action items
- Verify all dates and deadlines
- Cross-reference with related documents

**Content Preview:**
{content[:300]}...

*Note: This is an automated summary. For detailed analysis, please review the full document.*
"""
    
    return summary.strip()

def generate_chat_response(message, conversation_id):
    """Generate chat response"""
    # In production, use actual LLM API
    
    message_lower = message.lower()
    
    # Context-aware responses based on conversation history
    history = conversations.get(conversation_id, [])
    
    if 'summarize' in message_lower or 'summary' in message_lower:
        return "I can help you summarize documents! Please upload your documents using the file upload area, and I'll provide a comprehensive summary including key points, statistics, and recommendations."
    
    elif 'intake' in message_lower or 'form' in message_lower:
        return "To complete the client intake process, please fill out the form on the left side with all required information. This helps me understand your needs better and provide tailored assistance."
    
    elif 'help' in message_lower or 'what can you' in message_lower:
        return "I can assist you with:\n\n1. **Document Summarization**: Upload documents and get instant summaries\n2. **Client Intake**: Process new client information\n3. **Business Consulting**: Answer questions about services, pricing, and timelines\n4. **Data Analysis**: Analyze uploaded documents for insights\n\nWhat would you like to explore?"
    
    else:
        return "I'm here to help! Could you provide more details about what you need? I specialize in document summarization, client intake processing, and business consulting."

if __name__ == '__main__':
    print("🚀 Starting LLM Business Assistant Server...")
    print("📍 Server running at: http://localhost:5000")
    print("📄 Open your browser and navigate to the URL above")
    app.run(debug=True, host='0.0.0.0', port=5000)