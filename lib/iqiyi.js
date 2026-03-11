// lib/iqiyi.js
/*
iq-search-drama 
Author: nath
Base https://iq.com
Note: sebenernya bisa, drama, film, anime, selebihnya atur sendiri,
Kalo Search Cantumkan Author nya
*/

const axios = require("axios");
const cheerio = require("cheerio");

class IqiyiScraper {
    constructor() {
        this.author = "Kadokun"; // Menghargai author asli
        this.headers = {
            "User-Agent": "Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/132.0.0.0 Mobile Safari/537.36",
            "Accept": "text/html,application/xhtml+xml",
            "Accept-Language": "en-US,en;q=0.9",
            "Referer": "https://www.iq.com/",
        };
        this.typeOf = { 
            1: "Movie", 
            2: "Drama", 
            3: "Anime", 
            4: "Variety" 
        };
    }

    async search(query) {
        try {
            const res = await axios.get(`https://www.iq.com/search?query=${encodeURIComponent(query)}&originInput=Drama`, { 
                headers: this.headers 
            });
            const $ = cheerio.load(res.data);

            const raw = $("#__NEXT_DATA__").text();
            if (!raw) throw new Error("Gagal mengambil data dari iQIYI");

            const parsed = JSON.parse(raw);
            const result = parsed?.props?.initialState?.search?.result;
            
            if (!result || !result.videos || result.videos.length === 0) {
                throw new Error("Gada hasilnya 🗿");
            }

            // Ambil maksimal 15 hasil
            const videos = result.videos.slice(0, 15);

            return {
                author: this.author,
                data: videos.map(v => ({
                    title: v.name?.replace(/<[^>]+>/g, "").trim(),
                    year: v.publishYear || "",
                    type: this.typeOf[v.chnId] || "Other",
                    episodes: v.marks?.left_bottom?.text || "",
                    rating: v.marks?.right_top?.num || "",
                    url: "https:" + (v.albumUrl || v.url || ""),
                }))
            };
        } catch (error) {
            throw error; // Lempar error ke endpoint supaya ditangkap blok catch di routes
        }
    }
}

// Langsung export instance dari class-nya
module.exports = new IqiyiScraper();
