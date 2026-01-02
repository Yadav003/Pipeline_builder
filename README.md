# VectorShift Pipeline Builder

A modern, drag-and-drop node-based pipeline builder with React and FastAPI. Build complex data processing workflows visually.

## Features

- **Drag-and-Drop Interface**: Intuitive node-based pipeline builder using ReactFlow
- **9 Node Types**: Input, Output, LLM, Text, Calculator, Database, API, Filter, Summarizer
- **Data Flow**: Real-time data propagation through connected nodes
- **Backend Validation**: DAG validation using Kahn's algorithm
- **Professional Styling**: Beautiful gradient UI with responsive design
- **Text Templating**: Support for `{{ variable }}` substitution in text nodes

## Project Structure

```
task/
├── frontend/              # React application
│   ├── src/
│   │   ├── nodes/        # Node component types
│   │   ├── utils/        # Utility functions
│   │   ├── App.js
│   │   ├── ui.js         # Main UI component
│   │   ├── store.js      # Zustand state management
│   │   ├── index.css
│   │   └── styles.css    # Main styling
│   └── package.json
├── backend/              # FastAPI application
│   ├── main.py          # FastAPI server
│   └── requirements.txt
└── README.md
```

## Installation

### Frontend Setup
```bash
cd frontend
npm install
npm start
```
Frontend runs on `http://localhost:3000`

### Backend Setup
```bash
cd backend
pip install -r requirements.txt
python main.py
```
Backend runs on `http://localhost:8000`

## Tech Stack

### Frontend
- React 18.2.0
- ReactFlow 11.8.3
- Zustand (State Management)
- CSS3 with CSS Variables

### Backend
- FastAPI
- Python 3.12
- Uvicorn

## Usage

1. **Add Nodes**: Click the node buttons (Input, Calculator, Output, etc.) and drag them to the canvas
2. **Connect Nodes**: Click and drag from one node's handle to another
3. **Configure Nodes**: Edit node properties (name, value, operation, etc.)
4. **Run Pipeline**: Click "Submit Pipeline" to validate and execute

## Node Types

- **Input Node**: Entry point for data with configurable types
- **Output Node**: Display final results
- **Calculator**: Perform mathematical operations (Add, Subtract, Multiply, Divide)
- **Text Node**: Process text with variable substitution
- **LLM Node**: Language model integration
- **Database Node**: Database operations
- **API Node**: External API calls
- **Filter Node**: Data filtering
- **Summarizer Node**: Text summarization

## API Endpoints

### POST `/pipelines/parse`
Validate and analyze pipeline structure.

**Request Body:**
```json
{
  "nodes": [...],
  "edges": [...]
}
```

**Response:**
```json
{
  "valid": true,
  "error": null
}
```

## Development

### Key Files
- [frontend/src/ui.js](frontend/src/ui.js) - Main UI component
- [frontend/src/store.js](frontend/src/store.js) - State management
- [frontend/src/utils/dataFlow.js](frontend/src/utils/dataFlow.js) - Data flow calculation
- [backend/main.py](backend/main.py) - API server

## License

MIT
