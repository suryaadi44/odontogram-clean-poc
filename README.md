# Odontogram-poc

Proof of concept for an odontogram application using React and Three.js.

Preview Site: [Preview](https://odontogram-clean-poc.vercel.app)

Suggested ERD: [ERD](https://dbdiagram.io/d/Odontogram-ERD-68e3f6b9d2b621e4228332f4)

Suggested JSON Schema:

```json
{
  "id": 1,
  "createdAt": "2025-10-06T10:30:00Z",
  "updatedAt": "2025-10-06T14:45:00Z",
  "teeth": [
    {
      "id": 1,
      "treatmentIds": [
        101, 102
      ],
      "toothId": "11",
      "isVisible": true,
      "rotation": {
        "tipM": 0.0,
        "y": 0.0,
        "tipB": 0.0
      },
      "shift": {
        "m": 0.0,
        "o": 0.0,
        "b": 0.0
      },
      "defaultColor": "#FFFFFF",
      "isImplant": false,
      "isRCT": true,
      "colorRCT": "#FF0000",
      "isExtracted": false,
      "colorX": "#000000",
      "surfaceColor": {
        "mesial": "#FFE4E1",
        "occlusal": "#FFF8DC",
        "distal": "#FFFFFF",
        "buccal": "#F0F8FF",
        "lingual": "#FFFFFF",
        "facial": "#FFFFFF",
        "incisal": "#FFFFFF",
        "vestibular": "#FFFFFF",
        "cementum": "#FFFFFF",
        "enamel": "#FFFFFF"
      },
      "isPrimaryCounterpartActive": false
    }
  ],
  "annotations": [
    {
      "id": 1,
      "toothId": "11",
      "viewType": "top",
      "text": "Crown needed",
      "position": {
        "x": 2.5,
        "y": 3.0,
        "z": 0.0
      },
      "isVisible": true
    }
  ],
  "strokes": [
    {
      "id": 1,
      "points": [
        {
          "x": 1.2,
          "y": 2.3,
          "z": 0.0
        },
        {
          "x": 1.5,
          "y": 2.6,
          "z": 0.0
        },
        {
          "x": 1.8,
          "y": 2.9,
          "z": 0.0
        }
      ],
      "color": "#0000FF",
      "width": 2.5
    }
  ]
}
```

## How to Run Locally

1. Install dependencies:
   ```bash
   npm install
   ```
2. Start the development server:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to `http://localhost:5173` to view the application.