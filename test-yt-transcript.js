const { YoutubeTranscript } = require('youtube-transcript');

async function main() {
    try {
        console.log("Fetching transcript for aqz-KE-bpKQ");
        const transcriptItems = await YoutubeTranscript.fetchTranscript('aqz-KE-bpKQ');
        console.log("Success! Items:", transcriptItems.length);
    } catch (err) {
        console.error("Error fetching transcript:", err);
    }
}

main();
