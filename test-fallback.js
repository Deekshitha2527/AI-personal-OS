async function test() {
    try {
        const videoId = 'aqz-KE-bpKQ';
        console.log("Fetching fallback for", videoId);
        const res = await fetch(`https://www.youtube.com/watch?v=${videoId}`);
        const html = await res.text();
        const match = html.match(/"captions":({.*?}),"videoDetails"/);
        if (!match) throw new Error("No captions found in HTML");
        const parsed = JSON.parse(match[1]);
        const tracks = parsed?.playerCaptionsTracklistRenderer?.captionTracks;
        if (!tracks || tracks.length === 0) throw new Error("No caption tracks");
        const selectedTrack = tracks.find(t => t.languageCode === 'en') || tracks[0];
        const transcriptRes = await fetch(selectedTrack.baseUrl);
        const xml = await transcriptRes.text();
        const textChunks = xml.match(/<text [^>]*>([^<]+)<\/text>/g) || [];
        const combined = textChunks.map(t => t.replace(/<[^>]+>/g, '')).join(' ');
        console.log("Success! Extracted characters:", combined.length);
        console.log("Sample:", combined.substring(0, 100));
    } catch (e) {
        console.error("Fallback failed:", e.message);
    }
}
test();
