# Semantic Search Application

A full-stack application that allows you to upload documents (PDF or TXT) or enter text, then perform semantic search to find similar sentences based on your query.

## Features

- 📄 **Text Input**: Paste or type text directly
- 📁 **File Upload**: Upload PDF or TXT files for automatic text extraction
- 🔍 **Semantic Search**: Find sentences similar to your query using ML
- ⚡ **Real-time Results**: Get top 3 matching sentences instantly

## Project Structure

```
csea_web/
├── app.py                 # Flask backend server
├── ml.py                  # Machine learning logic (sentence transformers)
├── requirements.txt       # Python dependencies
├── gdscWeb/               # Python virtual environment
├── templates/             # HTML templates (if needed)
└── gdsc_web_frontend/     # Next.js frontend application
    ├── app/
    │   ├── page.tsx       # Main page component
    │   ├── layout.tsx     # App layout
    │   └── globals.css    # Global styles
    └── package.json       # Node.js dependencies
```

## Prerequisites

- Python 3.10+
- Node.js 18+
- npm or yarn

## Installation

### 1. Clone the Repository

```bash
git clone <repository-url>
cd csea_web
```

### 2. Backend Setup

```bash
# Create virtual environment (if not exists)
python -m venv gdscWeb

# Activate virtual environment
# Windows:
.\gdscWeb\Scripts\Activate.ps1
# or
.\gdscWeb\Scripts\activate.bat

# macOS/Linux:
source gdscWeb/bin/activate

# Install Python dependencies
pip install -r requirements.txt
```

### 3. Frontend Setup

```bash
# Navigate to frontend directory
cd gdsc_web_frontend

# Install Node.js dependencies
npm install
```

## Running the Application

### Start the Backend Server

```bash
# From the root directory (csea_web)
# Make sure virtual environment is activated

python app.py
```

The Flask server will start at: `http://127.0.0.1:5000`

### Start the Frontend Development Server

```bash
# In a new terminal, navigate to frontend directory
cd gdsc_web_frontend

npm run dev
```

The Next.js app will start at: `http://localhost:3000`

## Usage

1. **Open the Application**: Navigate to `http://localhost:3000` in your browser

2. **Input Text**: Choose one of two options:

   - **Text Input Tab**: Paste or type your text directly in the textarea
   - **File Upload Tab**: Click to upload a PDF or TXT file. The text will be automatically extracted and filled in the text input area.

3. **Enter Query**: Type your search query in the "Search Query" field

4. **Search**: Click the "Search" button or press Enter

5. **View Results**: The top 3 most semantically similar sentences will be displayed on the right side

## API Endpoints

### GET `/helloWorld/<mainText>/<query>`

Performs semantic search on the provided text.

**Parameters:**

- `mainText`: The text to search within (URL encoded)
- `query`: The search query (URL encoded)

**Response:** JSON array of matching sentences

### POST `/upload`

Uploads a file and extracts text content.

**Body:** `multipart/form-data` with `file` field

**Supported formats:** PDF, TXT

**Response:**

```json
{
  "text": "Extracted text content..."
}
```

## Dependencies

### Backend (Python)

- Flask - Web framework
- Flask-CORS - Cross-origin resource sharing
- Flask-RESTful - REST API support
- sentence-transformers - Semantic similarity
- PyPDF2 - PDF text extraction

### Frontend (Node.js)

- Next.js 15 - React framework
- React 19 - UI library
- TailwindCSS - Styling

## Troubleshooting

### Backend won't start

- Ensure virtual environment is activated
- Check all dependencies are installed: `pip install -r requirements.txt`
- Verify Python version: `python --version`

### Frontend won't start

- Ensure you're in the `gdsc_web_frontend` directory
- Check Node.js version: `node --version`
- Try deleting `node_modules` and reinstalling: `rm -rf node_modules && npm install`

### File upload not working

- Ensure Flask backend is running on `http://127.0.0.1:5000`
- Check browser console for CORS errors
- Verify PyPDF2 is installed: `pip install PyPDF2`

### Search returns no results

- Ensure text is provided (either pasted or uploaded)
- Check if the Flask server is running
- Look at Flask terminal for any error messages

## License

MIT License
