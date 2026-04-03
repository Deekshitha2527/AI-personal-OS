import { YoutubeTranscript } from 'youtube-transcript';

(async () => {
    try {
        const transcript = await YoutubeTranscript.fetchTranscript('aqz-KE-bpKQ');
        console.log("Success! Items: ", transcript.length);
    } catch (e) {
        console.error("ERROR CAUGHT:");
        console.error(e.message);
    }
})();
