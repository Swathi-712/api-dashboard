API Dashboard

A Next.js application that creates pages dynamically via a POST API, featuring reusable and interactive components.

Demo Pages
/welcome: Includes image, text, stats, and a clickable CTA.
/home: Features image, text, and a CTA with a click counter.
/about: Contains image, text, and stats.

API Endpoint
URL: /api/pages
Method: POST
Body: JSON object with slug and components array (e.g., ImageBlock, TextSection, CTA with props)
Sample curl: curl -X POST -H "Content-Type: application/json" -d "{\"slug\":\"home\",\"components\":[{\"type\":\"ImageBlock\",\"props\":{\"src\":\"https://picsum.photos/800/600\",\"alt\":\"Home Image\"}},{\"type\":\"TextSection\",\"props\":{\"content\":\"Welcome to Home\",\"title\":\"Info\"}},{\"type\":\"CTA\",\"props\":{\"text\":\"Home CTA\"}}]}" http://localhost:3000/api/pages
Response: {"message": "Page created successfully at /home", "url": "/home", "timestamp": "2025-08-01T12:38:00Z", "componentsUsed": ["ImageBlock", "TextSection", "CTA"]}

Deployment
Deployed at: https://api-dashboard-qkpyr1ek2-swathi-thokalas-projects.vercel.app