⚡️ Project Spec: “What’s This?”

Goal:
A lightweight web app that identifies real-world objects from photos or camera input using on-device AI (no backend).

🧩 Core Features

Image Input

Upload or capture image (using <input type="file" accept="image/*" capture="camera">)

Display preview on screen

AI Classification

Use TensorFlow.js MobileNet
 for instant, in-browser inference

Output: top prediction + confidence score (%)

Visual Feedback

Confidence meter (e.g., bar or circle that fills based on probability)

Optional “Try again” / “New photo” button

Edge-Only Privacy

No uploads, no API calls — all inference happens locally in browser

🧠 Tech Stack
Layer	Tech
Frontend	HTML, CSS, Vanilla JS
Model	@tensorflow-models/mobilenet
Runtime	TensorFlow.js (WASM or WebGL backend)
Hosting	GitHub Pages / Netlify (static)
🪄 UX Flow

Landing Screen:
Button → “Take a Photo” or “Upload Image”

Processing Screen:
Spinner or “Thinking…” message while MobileNet loads

Result Screen:
Show prediction + confidence
Example:

“This looks like a golden retriever (92% sure) 🐶”

Interactions:

Click “Try another” to reset

Optional: “Show top 3 guesses”

🎨 Stretch Ideas

Add emojis for categories (dog → 🐶, cup → ☕️)

Dark/light mode toggle

“Share result” → auto-generate caption + image

Offline PWA support (works with no internet)

🧰 Example Dependencies
npm install @tensorflow/tfjs @tensorflow-models/mobilenet

<script src="https://cdn.jsdelivr.net/npm/@tensorflow/tfjs"></script>
<script src="https://cdn.jsdelivr.net/npm/@tensorflow-models/mobilenet"></script>