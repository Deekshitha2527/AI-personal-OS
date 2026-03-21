const { YoutubeTranscript } = require('youtube-transcript');

async function test(id) {
    try {
        const res = await YoutubeTranscript.fetchTranscript(id);
        console.log("SUCCESS for", id, ":", res.length, "items");
    } catch (e) {
        console.error("FAIL for", id, ":", e.message);
    }
}
test('dQw4w9WgXcQ'); // Rick roll
test('_OOLTxA4NwE'); // User video
