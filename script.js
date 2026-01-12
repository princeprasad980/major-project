const searchBtn = document.getElementById('searchBtn');
const wordInput = document.getElementById('wordInput');
const resultDiv = document.getElementById('result');
const errorMsg = document.getElementById('errorMsg');


const API_URL = "https://api.dictionaryapi.dev/api/v2/entries/en/";


async function getWordData() {
    const word = wordInput.value.trim();

    
    if (!word) {
        alert("Please enter a word to search.");
        return;
    }

    
    resultDiv.classList.add('hidden');
    errorMsg.classList.add('hidden');

    try {
        const response = await fetch(`${API_URL}${word}`);
        
        
        if (!response.ok) {
            throw new Error("Word not found. Please try another word.");
        }

        const data = await response.json();
        displayData(data[0]);
    } catch (err) {
        errorMsg.innerText = err.message;
        errorMsg.classList.remove('hidden');
    }
}


function displayData(data) {
    
    const meaningObj = data.meanings[0];
    document.getElementById('wordTitle').innerText = data.word;
    document.getElementById('pos').innerText = meaningObj.partOfSpeech;
    document.getElementById('definition').innerText = meaningObj.definitions[0].definition;

    
    const exampleText = meaningObj.definitions[0].example;
    document.getElementById('example').innerText = exampleText ? exampleText : "Example not available";

    
    document.getElementById('phonetic').innerText = data.phonetic || (data.phonetics[1] ? data.phonetics[1].text : "");

    
    const audioBtn = document.getElementById('audioBtn');
    const audioSrc = data.phonetics.find(p => p.audio !== "")?.audio;

    if (audioSrc) {
        audioBtn.classList.remove('hidden');
        audioBtn.onclick = () => {
            const audio = new Audio(audioSrc);
            audio.play();
        };
    } else {
        audioBtn.classList.add('hidden');
    }

    resultDiv.classList.remove('hidden');
}


searchBtn.addEventListener('click', getWordData);

wordInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        getWordData();
    }
});