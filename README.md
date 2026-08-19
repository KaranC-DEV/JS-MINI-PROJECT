````markdown
## Concepts Used

### DOM Selection

```javascript
document.querySelector()
````

Used to select HTML elements from the webpage.

### Event Handling

```javascript
addEventListener("click", ...)
```

Used to execute code when the button is clicked.

### Web Speech API

```javascript
window.SpeechRecognition ||
window.webkitSpeechRecognition
```

Used to access the browser's speech recognition functionality.

### Speech Result Handling

```javascript
result.onresult = (e) => {
    let text = e.results[0][0].transcript;
}
```

Used to retrieve the recognized speech as text.

### DOM Manipulation

```javascript
p.innerHTML = text;
```

Used to display the converted speech on the webpage.

## How to Run

1. Clone the repository:

```bash
git clone <your-repository-url>
```

2. Open the project folder.
3. Open `index.html` in a supported browser.
4. Click the "Click & Speak" button.
5. Allow microphone access when prompted.
6. Start speaking.
7. The recognized text will appear on the screen.

## Browser Compatibility

Speech Recognition support depends on the browser.

The application checks for:

```javascript
window.SpeechRecognition
```

and:

```javascript
window.webkitSpeechRecognition
```

For the best experience, use a browser that supports the Web Speech API.
