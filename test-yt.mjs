import { YoutubeTranscript } from 'youtube-transcript';

YoutubeTranscript.fetchTranscript('https://youtu.be/_OOLTxA4NwE')
    .then(console.log)
    .catch(console.error);
