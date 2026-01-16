let userInp = document.getElementById('inputBox');

const speak = (text) => {
    if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel(); // Stop previous speech
        const utterance = new SpeechSynthesisUtterance(text);
        window.speechSynthesis.speak(utterance);
    }
};

const getVal = (val) => {
    let speakText = val;
    switch (val) {
        case '+': speakText = "Plus"; break;
        case '-': speakText = "Minus"; break;
        case '*': speakText = "Multiply"; break;
        case '/': speakText = "Divide"; break;
        case '.': speakText = "Point"; break;
    }
    speak(speakText);
    userInp.value += val;
    console.log(val)
};

const resetVal = () => {
    speak("All Clear");
    userInp.value = "";
};

const result = () => {
    try {
        let res = eval(userInp.value);
        userInp.value = res;
        speak("Equals " + res);
    } catch (e) {
        userInp.value = "Error";
        speak("Error");
    }
}