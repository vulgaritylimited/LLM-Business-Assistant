# LLM Business Assistant - Installation Guide

## System Requirements

### Minimum Requirements
- **Operating System:** Windows 10/11, macOS 10.15+, Linux (Ubuntu 20.04+)
- **Python:** 3.8 or higher
- **RAM:** 2 GB
- **Disk Space:** 500 MB
- **Internet:** Required for initial setup

### Recommended Requirements
- **Operating System:** Windows 11, macOS 12+, Linux (Ubuntu 22.04+)
- **Python:** 3.11 or higher
- **RAM:** 4 GB
- **Disk Space:** 1 GB
- **Internet:** Broadband connection

## Platform-Specific Installation

### 🖥️ Desktop/Laptop Installation

#### Windows

**Step 1: Install Python**
1. Download Python from https://www.python.org/downloads/
2. Run the installer
3. ✅ Check "Add Python to PATH"
4. Click "Install Now"

**Step 2: Extract the Package**
1. Extract `LLM-Business-Assistant-v1.0.zip` to a folder
2. Open Command Prompt
3. Navigate to the extracted folder:
   ```cmd
   cd C:\path\to\LLM-Business-Assistant-v1.0
   ```

**Step 3: Install Dependencies**
```cmd
pip install -r requirements.txt
```

**Step 4: Run the Application**
```cmd
python server.py
```

**Step 5: Access the Interface**
- Open your browser
- Go to: `http://localhost:5000`

#### macOS

**Step 1: Install Python**
```bash
# Using Homebrew (recommended)
brew install python@3.11

# Or download from python.org
```

**Step 2: Extract and Navigate**
```bash
unzip LLM-Business-Assistant-v1.0.zip
cd LLM-Business-Assistant-v1.0
```

**Step 3: Install Dependencies**
```bash
pip3 install -r requirements.txt
```

**Step 4: Run the Application**
```bash
python3 server.py
```

**Step 5: Access the Interface**
- Open Safari or Chrome
- Go to: `http://localhost:5000`

#### Linux (Ubuntu/Debian)

**Step 1: Install Python**
```bash
sudo apt update
sudo apt install python3 python3-pip
```

**Step 2: Extract and Navigate**
```bash
unzip LLM-Business-Assistant-v1.0.zip
cd LLM-Business-Assistant-v1.0
```

**Step 3: Install Dependencies**
```bash
pip3 install -r requirements.txt
```

**Step 4: Run the Application**
```bash
python3 server.py
```

**Step 5: Access the Interface**
- Open Firefox or Chrome
- Go to: `http://localhost:5000`

### 📱 Android Installation

**Note:** The LLM Business Assistant is a web-based application. For Android access:

**Option 1: Remote Access (Recommended)**
1. Install the desktop version on a server or computer
2. Access from Android browser using the server's IP address
3. Example: `http://192.168.1.100:5000`

**Option 2: Termux (Advanced Users)**
1. Install Termux from F-Droid
2. Install Python in Termux:
   ```bash
   pkg install python
   ```
3. Extract and run the application:
   ```bash
   cd /sdcard/Download
   unzip LLM-Business-Assistant-v1.0.zip
   cd LLM-Business-Assistant-v1.0
   pip install -r requirements.txt
   python server.py
   ```
4. Access via: `http://localhost:5000`

## Quick Start Guide

### First Time Setup

1. **Start the Server**
   ```bash
   python server.py
   ```

2. **Open Your Browser**
   - Navigate to `http://localhost:5000`

3. **You Should See:**
   - Modern chat interface
   - Client intake form on the left
   - Welcome message in the center

### Basic Usage

1. **Fill Out Client Intake Form**
   - Enter client name, email, phone
   - Select service type
   - Describe the project
   - Choose budget range

2. **Upload Documents**
   - Click the file upload area
   - Select PDF, DOC, DOCX, or TXT files
   - Multiple files supported

3. **Chat with AI Assistant**
   - Type questions in the input box
   - Ask for document summaries
   - Get business consulting advice

## Configuration

### Change Port (Optional)

If port 5000 is already in use:

```bash
# Windows/Linux/macOS
python server.py --port 8000
```

Then access via: `http://localhost:8000`

### Environment Variables (Optional)

Create a `.env` file in the root directory:

```env
PORT=5000
DEBUG=False
UPLOAD_FOLDER=uploads
MAX_FILE_SIZE=16777216
```

## Troubleshooting

### Port Already in Use

**Windows:**
```cmd
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**macOS/Linux:**
```bash
lsof -i :5000
kill -9 <PID>
```

### Module Not Found Error

```bash
pip install --upgrade -r requirements.txt
```

### Permission Denied (Linux/macOS)

```bash
sudo python3 server.py
```

Or change port to > 1024:
```bash
python3 server.py --port 8080
```

### Browser Can't Connect

1. Check if server is running
2. Verify the URL: `http://localhost:5000`
3. Try `http://127.0.0.1:5000`
4. Check firewall settings

## Updating

### Update to Latest Version

1. Download the new version
2. Extract to a new folder
3. Copy your `uploads/` and `data/` folders to the new version
4. Install new dependencies:
   ```bash
   pip install -r requirements.txt
   ```

## Uninstallation

### Windows
1. Delete the application folder
2. Remove Python packages (optional):
   ```cmd
   pip uninstall flask flask-cors requests python-dotenv
   ```

### macOS/Linux
1. Delete the application folder:
   ```bash
   rm -rf LLM-Business-Assistant-v1.0
   ```
2. Remove Python packages (optional):
   ```bash
   pip3 uninstall flask flask-cors requests python-dotenv
   ```

## Support

### Getting Help
- Check the USER_GUIDE.md for usage instructions
- Review TROUBLESHOOTING.md for common issues
- Check FAQ.md for frequently asked questions

### System Check

Run this command to verify your setup:
```bash
python --version
pip --version
```

Expected output:
```
Python 3.8.0 (or higher)
pip 21.0.0 (or higher)
```

## Next Steps

After installation:
1. Read the USER_GUIDE.md
2. Review USE_CASES.md for practical examples
3. Explore the examples/ folder
4. Customize for your needs

---

**Installation Complete! 🎉**

Access your LLM Business Assistant at: `http://localhost:5000`