const playButton1 = document.querySelector('#play-button1 .play-icon');

    playButton1.addEventListener('click', function(event) {
        event.stopPropagation(); // optional: prevent bubbling
        window.location.href = './newMusicFriday/index.html'; // ✅ relative path
    });


const playButton2 = document.querySelector('#play-button2 .play-icon');

    playButton2.addEventListener('click', function(event) {
        event.stopPropagation(); // optional: prevent bubbling
        window.location.href = './hindiMusic/index.html'; // ✅ relative path
    });

const playButton3 = document.querySelector('#play-button3 .play-icon');

    playButton3.addEventListener('click', function(event) {
        event.stopPropagation(); // optional: prevent bubbling
        window.location.href = './punjabiMusic/index.html'; // ✅ relative path
    });

const playButton4 = document.querySelector('#play-button4 .play-icon');

    playButton4.addEventListener('click', function(event) {
        event.stopPropagation(); // optional: prevent bubbling
        window.location.href = './englishMusic/index.html'; // ✅ relative path
    });