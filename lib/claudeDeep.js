/*
Fitur: ai Claude 
type: -
Creator: nath
base: https://deepai.org/chat/claude-3-haiku
NOTE: Jan hapus wm hargai creator
*/

const axios = require('axios');

function generateApiKey() {
    const r = Math.floor(1e11 * Math.random());
    return "tryit-" + r + "-a3edf17b505349f1794bcdbc7290a045";
}

function generateUUID() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
        const r = Math.random() * 16 | 0;
        const v = c === 'x' ? r : (r & 0x3 | 0x8);
        return v.toString(16);
    });
}

async function askClaude(question) {
    try {
        const apiKey = generateApiKey();
        const sessionUuid = generateUUID();

        const formData = new URLSearchParams();
        formData.append('chat_style', 'claudeai_0');
        formData.append('chatHistory', JSON.stringify([{ role: "user", content: question }]));
        formData.append('model', 'standard');
        formData.append('session_uuid', sessionUuid);
        formData.append('hacker_is_stinky', 'very_stinky');

        const response = await axios.post("https://api.deepai.org/hacking_is_a_serious_crime", formData.toString(), {
            headers: {
                "api-key": apiKey,
                "user-agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36",
                "referer": "https://deepai.org/chat/claude-3-haiku",
                "content-type": "application/x-www-form-urlencoded",
                "accept": "*/*"
            }
        });

        return response.data;
    } catch (err) {
        throw new Error(err.message);
    }
}

module.exports = { askClaude };
