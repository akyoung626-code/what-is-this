// Screen elements
const landingScreen = document.getElementById('landing-screen');
const processingScreen = document.getElementById('processing-screen');
const resultScreen = document.getElementById('result-screen');
const errorMessage = document.getElementById('error-message');

// Input elements
const fileUpload = document.getElementById('file-upload');

// Result elements
const imagePreview = document.getElementById('image-preview');
const resultText = document.getElementById('result-text');
const confidenceFill = document.getElementById('confidence-fill');
const confidencePercent = document.getElementById('confidence-percent');
const topPredictions = document.getElementById('top-predictions');

// Buttons
const tryAgainBtn = document.getElementById('try-again-btn');
const showTopBtn = document.getElementById('show-top-btn');

// Model
let model = null;
let currentPredictions = [];

// Category emoji mapping
const categoryEmojis = {
    'dog': '🐶',
    'cat': '🐱',
    'bird': '🐦',
    'cup': '☕',
    'bottle': '🍾',
    'car': '🚗',
    'book': '📚',
    'phone': '📱',
    'computer': '💻',
    'keyboard': '⌨️',
    'mouse': '🖱️',
    'pizza': '🍕',
    'banana': '🍌',
    'apple': '🍎',
    'orange': '🍊',
    'chair': '🪑',
    'table': '🪑',
    'flower': '🌸',
    'tree': '🌳',
    'sunglasses': '🕶️',
    'watch': '⌚',
    'shoe': '👟',
    'ball': '⚽',
    'bike': '🚴',
    'airplane': '✈️',
    'umbrella': '☂️'
};

// Initialize the app
async function init() {
    try {
        // Pre-load the model on page load for faster inference
        showProcessingScreen();
        processingScreen.querySelector('.processing-text').textContent = 'Loading AI model...';

        model = await mobilenet.load();
        console.log('MobileNet model loaded successfully');

        showLandingScreen();
    } catch (error) {
        showError('Failed to load AI model. Please refresh the page.');
        console.error('Model loading error:', error);
    }
}

// Event listeners
fileUpload.addEventListener('change', handleImageUpload);
tryAgainBtn.addEventListener('click', resetApp);
showTopBtn.addEventListener('click', toggleTopPredictions);

// Handle image upload
async function handleImageUpload(event) {
    const file = event.target.files[0];

    if (!file) return;

    if (!file.type.startsWith('image/')) {
        showError('Please select a valid image file');
        return;
    }

    // Show processing screen
    showProcessingScreen();

    // Create image element for classification
    const img = new Image();
    const reader = new FileReader();

    reader.onload = async (e) => {
        img.src = e.target.result;
        imagePreview.src = e.target.result;

        img.onload = async () => {
            await classifyImage(img);
        };
    };

    reader.readAsDataURL(file);
}

// Classify image using MobileNet
async function classifyImage(img) {
    try {
        if (!model) {
            model = await mobilenet.load();
        }

        // Get predictions (top 3)
        const predictions = await model.classify(img);
        currentPredictions = predictions;

        if (predictions && predictions.length > 0) {
            displayResults(predictions);
        } else {
            showError('Could not identify the object. Please try another image.');
        }
    } catch (error) {
        showError('An error occurred during classification. Please try again.');
        console.error('Classification error:', error);
    }
}

// Display results
function displayResults(predictions) {
    const topPrediction = predictions[0];
    const confidence = Math.round(topPrediction.probability * 100);

    // Get emoji for category
    const emoji = getEmojiForPrediction(topPrediction.className);

    // Update result text
    resultText.innerHTML = `This looks like <strong>${topPrediction.className}</strong> ${emoji}<br>
        <span style="font-size: 0.9rem; color: #888;">${confidence}% confident</span>`;

    // Update confidence bar
    confidenceFill.style.width = `${confidence}%`;
    confidencePercent.textContent = `${confidence}%`;

    // Hide top predictions initially
    topPredictions.classList.add('hidden');
    topPredictions.innerHTML = '';

    // Show result screen
    showResultScreen();
}

// Get emoji for prediction
function getEmojiForPrediction(className) {
    const lowerClassName = className.toLowerCase();

    // Check for exact matches or partial matches
    for (const [key, emoji] of Object.entries(categoryEmojis)) {
        if (lowerClassName.includes(key)) {
            return emoji;
        }
    }

    return '🔍'; // Default emoji
}

// Toggle top predictions
function toggleTopPredictions() {
    if (!currentPredictions || currentPredictions.length === 0) return;

    if (topPredictions.classList.contains('hidden')) {
        // Show top predictions
        topPredictions.innerHTML = '<h3 style="margin-bottom: 10px; font-size: 1.1rem;">Top 3 Guesses:</h3>';

        currentPredictions.slice(0, 3).forEach((prediction, index) => {
            const confidence = Math.round(prediction.probability * 100);
            const emoji = getEmojiForPrediction(prediction.className);

            const item = document.createElement('div');
            item.className = 'prediction-item';
            item.innerHTML = `
                <span class="prediction-name">${index + 1}. ${prediction.className} ${emoji}</span>
                <span class="prediction-confidence">${confidence}%</span>
            `;
            topPredictions.appendChild(item);
        });

        topPredictions.classList.remove('hidden');
        showTopBtn.textContent = 'Hide Details';
    } else {
        // Hide top predictions
        topPredictions.classList.add('hidden');
        showTopBtn.textContent = 'Show Top 3';
    }
}

// Screen management
function showLandingScreen() {
    landingScreen.classList.add('active');
    processingScreen.classList.remove('active');
    resultScreen.classList.remove('active');
}

function showProcessingScreen() {
    landingScreen.classList.remove('active');
    processingScreen.classList.add('active');
    resultScreen.classList.remove('active');
    processingScreen.querySelector('.processing-text').textContent = 'Thinking...';
}

function showResultScreen() {
    landingScreen.classList.remove('active');
    processingScreen.classList.remove('active');
    resultScreen.classList.add('active');
}

// Error handling
function showError(message) {
    errorMessage.textContent = message;
    errorMessage.classList.add('show');

    setTimeout(() => {
        errorMessage.classList.remove('show');
    }, 5000);

    showLandingScreen();
}

// Reset app
function resetApp() {
    fileUpload.value = '';
    currentPredictions = [];
    topPredictions.classList.add('hidden');
    topPredictions.innerHTML = '';
    showTopBtn.textContent = 'Show Top 3';
    showLandingScreen();
}

// Initialize on page load
init();
