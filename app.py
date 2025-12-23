from flask import Flask, jsonify, request
from flask_restful import Api, Resource
from ml import mainFunc
from flask_cors import CORS
import io

app = Flask(__name__)
CORS(app)
api = Api(app)

class HelloWorld(Resource):
    def get(self,mainText,query):
        results = mainFunc(mainText, query)
        return jsonify(results)
api.add_resource(HelloWorld, '/helloWorld/<string:mainText>/<string:query>')

@app.route('/upload', methods=['POST'])
def upload_file():
    if 'file' not in request.files:
        return jsonify({'error': 'No file provided'}), 400
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'}), 400
    
    filename = file.filename.lower()
    
    try:
        if filename.endswith('.pdf'):
            # Extract text from PDF
            import PyPDF2
            pdf_reader = PyPDF2.PdfReader(io.BytesIO(file.read()))
            text = ''
            for page in pdf_reader.pages:
                text += page.extract_text() + '\n'
            return jsonify({'text': text.strip()})
        
        elif filename.endswith('.txt'):
            # Read text file
            text = file.read().decode('utf-8')
            return jsonify({'text': text.strip()})
        
        else:
            return jsonify({'error': 'Unsupported file type. Please upload PDF or TXT files.'}), 400
    
    except Exception as e:
        return jsonify({'error': f'Error processing file: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True)