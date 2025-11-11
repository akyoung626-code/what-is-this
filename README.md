# What's This? - AI Object Identifier

A lightweight web app that identifies real-world objects from photos using on-device AI. No backend, no uploads, no API calls — everything runs locally in your browser for complete privacy.

## Features

- **Image Input**: Upload or capture photos directly from your camera
- **AI Classification**: Uses TensorFlow.js MobileNet for instant object recognition
- **Visual Feedback**: Confidence meter shows prediction accuracy
- **Top Predictions**: View the top 3 most likely classifications
- **Category Emojis**: Visual indicators for common object categories
- **100% Private**: All inference happens locally — no data leaves your device
- **Responsive Design**: Works seamlessly on desktop and mobile devices

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | HTML, CSS, Vanilla JavaScript |
| AI Model | @tensorflow-models/mobilenet |
| Runtime | TensorFlow.js (WASM/WebGL backend) |
| Hosting | Static hosting (GitHub Pages, Netlify, Vercel) |

## Quick Start

### Option 1: Open Locally

1. Clone or download this repository
2. Open `index.html` in a modern web browser
3. That's it! The app will load the AI model and be ready to use

### Option 2: Deploy to GitHub Pages

1. Push this repository to GitHub
2. Go to Settings → Pages
3. Select your branch and root directory
4. Your app will be live at `https://yourusername.github.io/repository-name`

### Option 3: Deploy to Netlify

1. Drag and drop the project folder to [Netlify Drop](https://app.netlify.com/drop)
2. Your app will be instantly live with a custom URL

## How It Works

1. **Landing Screen**: Click "Take/Upload Photo" to select an image
2. **Processing**: The AI model analyzes the image (happens in seconds)
3. **Results**: See the top prediction with confidence score
4. **Explore**: Click "Show Top 3" to see alternative classifications

## Browser Compatibility

This app works in any modern browser that supports:
- ES6 JavaScript
- File API
- WebGL or WebAssembly (for TensorFlow.js)

**Recommended browsers**: Chrome, Firefox, Safari, Edge (latest versions)

## Privacy

This app is designed with privacy in mind:
- No server-side processing
- No image uploads to external services
- No tracking or analytics
- All AI inference runs locally in your browser
- No internet connection required after initial load

## Technical Details

### Model Information

- **Model**: MobileNet v1
- **Size**: ~4MB (downloaded on first load)
- **Categories**: 1000+ object classes from ImageNet
- **Accuracy**: Trained on millions of images

### Performance

- **Model Load Time**: 2-5 seconds (cached after first load)
- **Inference Time**: < 1 second per image
- **Browser Requirements**: WebGL or WASM support

## Development

To modify or extend this project:

1. Edit `index.html` for structure changes
2. Edit `styles.css` for styling
3. Edit `app.js` for functionality

### Adding More Emojis

Edit the `categoryEmojis` object in `app.js`:

```javascript
const categoryEmojis = {
    'dog': '🐶',
    'cat': '🐱',
    'your-category': '🎯'
};
```

## Stretch Features (Ideas for Enhancement)

- [ ] Dark/light mode toggle
- [ ] Share result functionality
- [ ] PWA support for offline use
- [ ] Image history/gallery
- [ ] Multiple detection models
- [ ] Custom model training
- [ ] Export results as image with caption

## License

This project is open source and available under the MIT License.

## Credits

- Built with [TensorFlow.js](https://www.tensorflow.org/js)
- Uses [MobileNet](https://github.com/tensorflow/tfjs-models/tree/master/mobilenet) pre-trained model
- Inspired by the need for privacy-first AI applications

## Support

If you encounter issues:
1. Ensure you're using a modern browser
2. Check browser console for errors
3. Try clearing cache and reloading
4. Verify WebGL is enabled in your browser

---

Made with AI and care. Identify anything, anywhere, privately.
