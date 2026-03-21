const { YoutubeTranscript } = require('youtube-transcript');

YoutubeTranscript.fetchTranscript('https://youtu.be/_OOLTxA4NwE')
    .then(res => console.log("SUCCESS:", res.length, "items"))
    .catch(err => console.error("ERROR:", err.message));
