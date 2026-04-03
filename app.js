const path = require('path');
const fs = require('fs');
const express = require('express');
const app = express();
const PORT = process.env.PORT || 4000;
const possibleWords = ['marsh', 'chonk', 'hello', 'tasty', 'allow'];
app.use(express.json()); 

// Define a GET endpoint
app.get('/status', (req, res) => {
    res.json({
        status: 'Running',
        timestamp: new Date().toISOString()
    });
});



app.get('/startGame', async (req, res) => {
    const filePath = path.join(__dirname, 'main.html');
        res.set('Content-Type','text/html')
    res.sendFile(filePath);

    // or res.send(html)
});

app.get('/getStartingWord', (req, res) => {
    possibleWords.sort(() => Math.random()-0.5);
    chosenWordArray = possibleWords.slice(0, 1);
    res.json({
        status: 'Success',
        yourword: chosenWordArray[0],
    });
});

app.post('/makeAGuess', (req, res) => {
    const receivedData = req.body;
    console.log(receivedData);

    const guess = receivedData.guesses;
    const secret = receivedData.secretWord.split('');
    const results = Array(guess.length).fill(0);

    // Step 1: mark greens (correct letter, correct position)
    for (let i = 0; i < guess.length; i++) {
        if (guess[i] === secret[i]) {
            results[i] = 2;
            secret[i] = null; // mark letter as used
        }
    }

    // Step 2: mark yellows (correct letter, wrong position)
    for (let i = 0; i < guess.length; i++) {
        if (results[i] === 0) {
            const index = secret.indexOf(guess[i]);
            if (index !== -1) {
                results[i] = 1;
                secret[index] = null; // mark letter as used
            }
        }
    }

    receivedData['results'] = results;

    res.json({
        status: 'Success',
        yourResults: receivedData
    });
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});