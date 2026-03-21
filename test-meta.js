async function test() {
    try {
        const videoId = '_OOLTxA4NwE';
        const res = await fetch(`https://www.youtube.com/watch?v=${videoId}`);
        const html = await res.text();
        const titleMatch = html.match(/<title>(.*?) - YouTube<\/title>/);
        const descMatch = html.match(/"shortDescription":"(.*?)"/);
        console.log("Title:", titleMatch ? titleMatch[1] : "No title");
        console.log("Description length:", descMatch ? descMatch[1].length : 0);
        console.log("Description Preview:", descMatch ? descMatch[1].substring(0, 100) : "None");
    } catch(e) {
        console.error("Failed:", e.message);
    }
}
test();
