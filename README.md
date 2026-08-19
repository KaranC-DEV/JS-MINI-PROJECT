Concepts Used
DOM Selection
document.querySelector()

Used to select HTML elements from the webpage.

Event Handling
addEventListener("click", ...)

Used to execute code when the button is clicked.

Web Speech API
window.SpeechRecognition ||
window.webkitSpeechRecognition

Used to access the browser's speech recognition functionality.

Speech Result Handling
result.onresult = (e) => {
    let text = e.results[0][0].transcript;
}

Used to retrieve the recognized speech as text.

DOM Manipulation
p.innerHTML = text;

Used to display the converted speech on the webpage.

How to Run
Clone the repository:
git clone <your-repository-url>
Open the project folder.
Open index.html in a supported browser.
Click the "Click & Speak" button.
Allow microphone access when prompted.
Start speaking.
The recognized text will appear on the screen.
Browser Compatibility

Speech Recognition support depends on the browser.

The application checks for:

window.SpeechRecognition

and:

window.webkitSpeechRecognition

For the best experience, use a browser that supports the Web Speech API.