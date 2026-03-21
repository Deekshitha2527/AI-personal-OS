async function test() {
    try {
        const videoId = '_OOLTxA4NwE';
        const res = await fetch(`https://www.youtube.com/watch?v=${videoId}`);
        const html = await res.text();
        const match = html.match(/"videoDetails":({.*?})/);
        if (!match) throw new Error("No videoDetails found");
        const details = JSON.parse(match[1]);
        console.log("Title:", details.title);
        console.log("Description length:", details.shortDescription ? details.shortDescription.length : 0);
        console.log("Description Preview:", details.shortDescription ? details.shortDescription.substring(0, 100) : "None");
    } catch(e) {
        console.error("Failed:", e.message);
    }
}
test();
