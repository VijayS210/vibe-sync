// Vibe Sync - script.js

const music = {
    happy: [
        "Happy Pharrell Williams",
        "Uptown Funk Bruno Mars",
        "Can't Stop The Feeling Justin Timberlake",
        "Walking On Sunshine Katrina and The Waves",
        "Good Time Owl City",
        "Cake By The Ocean DNCE",
        "Sugar Maroon 5",
        "Roar Katy Perry",
        "Thunder Imagine Dragons",
        "Beautiful Day U2",
        "Levitating Dua Lipa",
        "Blinding Lights The Weeknd",
        "Firework Katy Perry",
        "Counting Stars OneRepublic",
        "Hall Of Fame The Script",
        "Dynamite BTS",
        "On Top Of The World Imagine Dragons",
        "Shake It Off Taylor Swift",
        "Senorita Shawn Mendes",
        "Best Day Of My Life"
    ],
    sad: [
        "Someone You Loved",
        "Fix You Coldplay",
        "Let Her Go Passenger",
        "Channa Mereya Hindi Song",
        "Agar Tum Saath Ho",
        "Photograph Ed Sheeran",
        "Arcade Duncan Laurence",
        "Before You Go Lewis Capaldi",
        "Lovely Billie Eilish",
        "Night We Met Lord Huron",
        "Someone Like You Adele",
        "Stay With Me Sam Smith",
        "Jealous Labrinth",
        "Memories Maroon 5",
        "All I Want Kodaline",
        "Lost Stars Adam Levine",
        "Yellow Coldplay",
        "Tum Hi Ho Hindi Song",
        "Neene Bari Neene Kannada Song",
        "Happier Marshmello"
    ],
    angry: [
        "Believer Imagine Dragons",
        "Numb Linkin Park",
        "Lose Yourself Eminem",
        "Stronger Kanye West",
        "Enemy Imagine Dragons",
        "Warriors Imagine Dragons",
        "Radioactive Imagine Dragons",
        "Till I Collapse Eminem",
        "Zinda Hindi Song",
        "Lakshya Hindi Song",
        "Hall Of Fame",
        "Remember The Name",
        "Animals Martin Garrix",
        "Legends Never Die",
        "Unstoppable Sia",
        "Thunder Imagine Dragons",
        "Power Kanye West",
        "Whatever It Takes",
        "Jaago Re Jaago Kannada Song",
        "Belageddu Kannada Song"
    ],
    calm: [
        "Perfect Ed Sheeran",
        "River Flows In You",
        "Weightless Marconi Union",
        "Iktara Hindi Song",
        "Calm Nature Music",
        "Ocean Eyes Billie Eilish",
        "Soft Rain Sounds",
        "Lovely Billie Eilish",
        "Photograph Ed Sheeran",
        "Relaxation Guitar Music",
        "Meditation Music",
        "Yellow Coldplay",
        "Stay With Me Sam Smith",
        "Soft Piano Instrumental",
        "Night We Met",
        "Kun Faya Kun Hindi Song",
        "Perfect Piano Instrumental",
        "A Thousand Years",
        "Relaxing Sleep Music",
        "Jotheyali Kannada Song"
    ],
    motivated: [
        "Hall Of Fame",
        "Remember The Name",
        "Animals Martin Garrix",
        "Legends Never Die",
        "Unstoppable Sia",
        "Thunder Imagine Dragons",
        "Power Kanye West",
        "Whatever It Takes",
        "Lakshya Hindi Song",
        "Believer Imagine Dragons",
        "Eye Of The Tiger",
        "Fight Song",
        "Stronger Kanye West",
        "Never Give Up",
        "Dream Big"
    ],
    love: [
        "Perfect Ed Sheeran",
        "Tum Hi Ho Hindi Song",
        "Senorita Shawn Mendes",
        "Until I Found You",
        "All Of Me John Legend",
        "Love Story Taylor Swift",
        "Kesariya Hindi Song",
        "Shape Of You",
        "Heeriye Hindi Song",
        "Preetiya Hesare Neenu Kannada Song"
    ],
    stress: [
        "Relaxing Piano Music",
        "Weightless Marconi Union",
        "Lovely Billie Eilish",
        "Stay With Me Sam Smith",
        "Kun Faya Kun Hindi Song",
        "Soft Rain Sounds",
        "Meditation Music",
        "Ocean Eyes Billie Eilish",
        "Perfect Piano Instrumental",
        "Calm Nature Music"
    ],
    excited: [
        "Uptown Funk Bruno Mars",
        "Can't Stop The Feeling Justin Timberlake",
        "Dynamite BTS",
        "Shake It Off Taylor Swift",
        "Party Rock Anthem LMFAO",
        "Levitating Dua Lipa",
        "Blinding Lights The Weeknd",
        "Cake By The Ocean DNCE",
        "Sugar Maroon 5",
        "Don't Start Now Dua Lipa"
    ],
    lonely: [
        "Someone You Loved Lewis Capaldi",
        "All By Myself Celine Dion",
        "Lonely Akon",
        "Let Her Go Passenger",
        "Arcade Duncan Laurence",
        "Photograph Ed Sheeran",
        "Fix You Coldplay",
        "Someone Like You Adele",
        "Before You Go Lewis Capaldi",
        "Happier Marshmello"
    ]
};

const quotes = {
    happy: [
        "I'm feeling so alive and joyful right now!",
        "This happiness is radiating from within me.",
        "Life is beautiful when you're this happy.",
        "My heart is full of pure joy today.",
        "I'm smiling from ear to ear!"
    ],
    sad: [
        "My heart feels heavy with sadness today.",
        "Tears are close, but I'll get through this.",
        "This sadness is just a passing cloud.",
        "I feel so down, but I know it'll pass.",
        "My soul is weeping quietly."
    ],
    angry: [
        "I'm furious! This rage is boiling inside me.",
        "How dare they! I'm so angry right now.",
        "This injustice makes my blood boil!",
        "I'm shaking with anger and frustration.",
        "My temper is at its peak!"
    ],
    calm: [
        "I feel so peaceful and serene right now.",
        "My mind is quiet, my heart is calm.",
        "This tranquility is exactly what I needed.",
        "I'm in a state of perfect inner peace.",
        "Everything feels balanced and harmonious."
    ],
    motivated: [
        "I'm fired up and ready to conquer the world!",
        "This motivation is pushing me to achieve greatness.",
        "I feel unstoppable and driven today.",
        "My energy is high, my goals are clear!",
        "I'm determined to make things happen!"
    ],
    love: [
        "My heart is overflowing with love.",
        "I feel so deeply connected and cherished.",
        "This love makes everything worthwhile.",
        "I'm wrapped in warmth and affection.",
        "My soul is filled with romantic bliss."
    ],
    stress: [
        "I'm overwhelmed and stressed out right now.",
        "This pressure is weighing heavily on me.",
        "I need a break from all this tension.",
        "My mind is racing with worries.",
        "I feel anxious and on edge."
    ],
    excited: [
        "I'm bursting with excitement and energy!",
        "This thrill is absolutely electrifying!",
        "I can't contain my excitement right now!",
        "Everything feels amazing and full of possibility!",
        "I'm on cloud nine with pure exhilaration!"
    ],
    lonely: [
        "I feel so alone in this big world.",
        "The silence around me feels deafening.",
        "I wish someone understood how I feel.",
        "This loneliness weighs heavy on my heart.",
        "I'm surrounded by people but still feel alone."
    ]
};

const languageSongs = {
    happy: {
        hindi: ["Badtameez Dil Hindi Song", "Gallan Goodiyaan Hindi Song", "London Thumakda Hindi Song", "Balam Pichkari Hindi Song", "Nagada Sang Dhol Hindi Song"],
        kannada: ["Belageddu Kannada Song", "Rangitaranga Kannada Song", "Yaare Koogadali Kannada Song", "Ellidde Illeethanka Kannada Song", "Jothe Jotheyali Kannada Song"],
        tamil: ["Vaathi Coming Tamil Song", "Aalaporan Tamizhan Tamil Song", "Why This Kolaveri Di Tamil Song", "Dhanush Rowdy Baby Tamil Song", "Kutti Story Tamil Song"],
        telugu: ["Butta Bomma Telugu Song", "Ramulo Ramula Telugu Song", "Samajavaragamana Telugu Song", "Sittharala Sirapadu Telugu Song", "Top Lesi Poddi Telugu Song"]
    },
    sad: {
        hindi: ["Channa Mereya Hindi Song", "Agar Tum Saath Ho Hindi Song", "Tum Hi Ho Hindi Song", "Kabira Hindi Song", "Tujhe Bhula Diya Hindi Song"],
        kannada: ["Neene Bari Neene Kannada Song", "Jotheyali Kannada Song", "Munjaane Manjalli Kannada Song", "Yaarivanu Kannada Song", "Naguva Nayana Kannada Song"],
        tamil: ["Ennai Nokki Paayum Thotta Tamil Song", "Kannamma Tamil Song", "Venmathi Venmathiye Tamil Song", "Snehidhane Tamil Song", "Iravukku Nilavaga Tamil Song"],
        telugu: ["Nee Jathaga Telugu Song", "Ye Maaya Chesave Telugu Song", "Ekkadiki Pothavu Chinnavada Telugu Song", "Nuvvunte Naa Jathaga Telugu Song", "Manasu Palike Telugu Song"]
    },
    angry: {
        hindi: ["Zinda Hindi Song", "Lakshya Hindi Song", "Dangal Title Track Hindi Song", "Sultan Title Track Hindi Song", "Chak De India Hindi Song"],
        kannada: ["Jaago Re Jaago Kannada Song", "Ulidavaru Kandante Kannada Song", "Hebbuli Title Track Kannada Song", "Yash KGF Kannada Song", "Tagaru Bannada Kannada Song"],
        tamil: ["Aalaporan Tamizhan Tamil Song", "Mersal Arasan Tamil Song", "Surviva Tamil Song", "Verithanam Tamil Song", "Master the Blaster Tamil Song"],
        telugu: ["Jai Lava Kusa Telugu Song", "Saahore Baahubali Telugu Song", "Deverakonda Arjun Reddy Telugu Song", "Vakeel Saab Title Song Telugu Song", "Pushpa Srivalli Telugu Song"]
    },
    calm: {
        hindi: ["Iktara Hindi Song", "Kun Faya Kun Hindi Song", "Tere Bina Hindi Song", "Ilahi Hindi Song", "Phir Le Aya Dil Hindi Song"],
        kannada: ["Jotheyali Kannada Song", "Aakasave Beelali Moda Kannada Song", "Huttidare Kannada Nadalli Kannada Song", "Onde Ondu Sari Kannada Song", "Yaarivanu Kannada Song"],
        tamil: ["Vennilave Tamil Song", "Uyire Tamil Song", "Munbe Vaa Tamil Song", "Kannazhaga Tamil Song", "Snehidhane Tamil Song"],
        telugu: ["Inkem Inkem Telugu Song", "Ye Maaya Chesave Telugu Song", "Eega Sa Re Ga Ma Telugu Song", "Samajavaragamana Telugu Song", "Oka Praanam Telugu Song"]
    },
    motivated: {
        hindi: ["Lakshya Hindi Song", "Zinda Hindi Song", "Kar Har Maidaan Fateh Hindi Song", "Apna Time Aayega Hindi Song", "Brothers Anthem Hindi Song"],
        kannada: ["KGF Mother Song Kannada Song", "Tagaru Bannada Kannada Song", "Hebbuli Title Track Kannada Song", "Ulidavaru Kandante Kannada Song", "Raajakumara Kannada Song"],
        tamil: ["Surviva Tamil Song", "Mersal Arasan Tamil Song", "Verithanam Tamil Song", "Master the Blaster Tamil Song", "Aalaporan Tamizhan Tamil Song"],
        telugu: ["Saahore Baahubali Telugu Song", "Srimanthudu Title Song Telugu Song", "Ala Vaikunthapurramuloo Telugu Song", "Butta Bomma Telugu Song", "Mind Block Telugu Song"]
    },
    love: {
        hindi: ["Tum Hi Ho Hindi Song", "Kesariya Hindi Song", "Heeriye Hindi Song", "Raabta Hindi Song", "Kal Ho Naa Ho Hindi Song"],
        kannada: ["Preetiya Hesare Neenu Kannada Song", "Belageddu Kannada Song", "Ellidde Illeethanka Kannada Song", "Jothe Jotheyali Kannada Song", "Onde Ondu Sari Kannada Song"],
        tamil: ["Munbe Vaa Tamil Song", "Kannazhaga Tamil Song", "Uyire Tamil Song", "Kadhal Rojave Tamil Song", "En Iniya Pon Nilave Tamil Song"],
        telugu: ["Inkem Inkem Telugu Song", "Samajavaragamana Telugu Song", "Ye Maaya Chesave Telugu Song", "Nee Jathaga Telugu Song", "Butta Bomma Telugu Song"]
    },
    stress: {
        hindi: ["Kun Faya Kun Hindi Song", "Iktara Hindi Song", "Tere Bina Hindi Song", "Ilahi Hindi Song", "Phir Le Aya Dil Hindi Song"],
        kannada: ["Jotheyali Kannada Song", "Aakasave Beelali Moda Kannada Song", "Naguva Nayana Kannada Song", "Yaarivanu Kannada Song", "Onde Ondu Sari Kannada Song"],
        tamil: ["Vennilave Tamil Song", "Snehidhane Tamil Song", "Kannazhaga Tamil Song", "Munbe Vaa Tamil Song", "Uyire Tamil Song"],
        telugu: ["Inkem Inkem Telugu Song", "Oka Praanam Telugu Song", "Ye Maaya Chesave Telugu Song", "Eega Sa Re Ga Ma Telugu Song", "Samajavaragamana Telugu Song"]
    },
    excited: {
        hindi: ["Badtameez Dil Hindi Song", "Gallan Goodiyaan Hindi Song", "Balam Pichkari Hindi Song", "Nagada Sang Dhol Hindi Song", "Kar Gayi Chull Hindi Song"],
        kannada: ["Belageddu Kannada Song", "Rangitaranga Kannada Song", "Raajakumara Kannada Song", "Hebbuli Title Track Kannada Song", "Yaare Koogadali Kannada Song"],
        tamil: ["Vaathi Coming Tamil Song", "Rowdy Baby Tamil Song", "Why This Kolaveri Di Tamil Song", "Aalaporan Tamizhan Tamil Song", "Kutti Story Tamil Song"],
        telugu: ["Butta Bomma Telugu Song", "Ramulo Ramula Telugu Song", "Mind Block Telugu Song", "Top Lesi Poddi Telugu Song", "Sittharala Sirapadu Telugu Song"]
    },
    lonely: {
        hindi: ["Channa Mereya Hindi Song", "Tujhe Bhula Diya Hindi Song", "Tum Hi Ho Hindi Song", "Kabira Hindi Song", "Agar Tum Saath Ho Hindi Song"],
        kannada: ["Neene Bari Neene Kannada Song", "Munjaane Manjalli Kannada Song", "Yaarivanu Kannada Song", "Naguva Nayana Kannada Song", "Jotheyali Kannada Song"],
        tamil: ["Ennai Nokki Paayum Thotta Tamil Song", "Venmathi Venmathiye Tamil Song", "Snehidhane Tamil Song", "Kannamma Tamil Song", "Iravukku Nilavaga Tamil Song"],
        telugu: ["Nee Jathaga Telugu Song", "Manasu Palike Telugu Song", "Ye Maaya Chesave Telugu Song", "Ekkadiki Pothavu Chinnavada Telugu Song", "Nuvvunte Naa Jathaga Telugu Song"]
    }
};

const moodMetadata = {
    happy: {
        title: "Happy Vibes & Sunshine",
        desc: "Brighten your day with verified cheerful anthems and uplifting expressions.",
        emoji: "😊",
        gradient: "linear-gradient(135deg, #fef7e0 0%, #fde293 40%, #ffffff 100%)",
        borderColor: "rgba(251, 188, 4, 0.4)",
        categoryName: "Top Extensions for Happy Mood"
    },
    sad: {
        title: "Soothing Melancholy",
        desc: "Healing melodies and comforting words for moments of quiet reflection.",
        emoji: "😢",
        gradient: "linear-gradient(135deg, #e8f0fe 0%, #d2e3fc 50%, #ffffff 100%)",
        borderColor: "rgba(66, 133, 244, 0.4)",
        categoryName: "Top Extensions for Sad Mood"
    },
    angry: {
        title: "High Octane & Fierce",
        desc: "Unleash explosive energy with adrenaline-pumping, powerhouse rock and rap.",
        emoji: "😡",
        gradient: "linear-gradient(135deg, #fce8e6 0%, #fad2cf 50%, #ffffff 100%)",
        borderColor: "rgba(234, 67, 53, 0.4)",
        categoryName: "Top Extensions for High Energy"
    },
    calm: {
        title: "Peaceful Serenity & Lo-Fi",
        desc: "Calm your senses with ambient sounds, gentle acoustic strings, and nature.",
        emoji: "😌",
        gradient: "linear-gradient(135deg, #e6f4ea 0%, #ceead6 50%, #ffffff 100%)",
        borderColor: "rgba(52, 168, 83, 0.4)",
        categoryName: "Top Extensions for Calm Mind"
    },
    motivated: {
        title: "Champion Mindset & Drive",
        desc: "Crush your goals with unstoppable motivation and workout victory soundtracks.",
        emoji: "🔥",
        gradient: "linear-gradient(135deg, #feefe3 0%, #fedfc8 50%, #ffffff 100%)",
        borderColor: "rgba(232, 113, 10, 0.4)",
        categoryName: "Top Extensions for Motivation"
    },
    love: {
        title: "Romantic Euphoria",
        desc: "Heartwarming love stories, acoustic serenades, and timeless romantic classics.",
        emoji: "❤️",
        gradient: "linear-gradient(135deg, #fce8e6 0%, #ffd6e0 50%, #ffffff 100%)",
        borderColor: "rgba(236, 72, 153, 0.4)",
        categoryName: "Top Extensions for Romance"
    },
    stress: {
        title: "Deep Relief & Mindfulness",
        desc: "Scientifically proven relaxing frequencies to melt anxiety and release stress.",
        emoji: "😓",
        gradient: "linear-gradient(135deg, #f3e8fd 0%, #e9d5ff 50%, #ffffff 100%)",
        borderColor: "rgba(147, 51, 234, 0.4)",
        categoryName: "Top Extensions for De-stressing"
    },
    excited: {
        title: "Euphoric Party Beats",
        desc: "Dancefloor-ready hits and high-tempo bangers to elevate the celebration.",
        emoji: "🤩",
        gradient: "linear-gradient(135deg, #e0f2fe 0%, #bae6fd 50%, #ffffff 100%)",
        borderColor: "rgba(14, 165, 233, 0.4)",
        categoryName: "Top Extensions for Party & Hype"
    },
    lonely: {
        title: "Midnight Solitude",
        desc: "Mellow acoustic tracks that keep you company during silent nights.",
        emoji: "🥺",
        gradient: "linear-gradient(135deg, #f1f3f4 0%, #e8eaed 50%, #ffffff 100%)",
        borderColor: "rgba(128, 134, 139, 0.4)",
        categoryName: "Top Extensions for Solitude"
    }
};

const reviewerNames = [
    { name: "Devon Miles", avatarColor: "#1a73e8", initial: "D" },
    { name: "Elena Rostova", avatarColor: "#ea4335", initial: "E" },
    { name: "Arjun Verma", avatarColor: "#34a853", initial: "A" },
    { name: "Chloe Bennett", avatarColor: "#fbbc04", initial: "C" },
    { name: "Marcus Chen", avatarColor: "#9333ea", initial: "M" }
];

let currentMood = "happy";
let currentIndex = 0;
let currentSongList = music[currentMood];

function getSelectedLanguage() {
    const select = document.getElementById("languageSelect");
    return select ? select.value.toLowerCase().trim() : "";
}

function onLanguageChanged() {
    showMood(currentMood);
}

function updateHeroBanner(mood) {
    const meta = moodMetadata[mood] || moodMetadata.happy;
    const banner = document.getElementById("heroBanner");
    const title = document.getElementById("heroTitle");
    const desc = document.getElementById("heroDesc");
    const emoji = document.getElementById("heroEmoji");
    const sectionTitle = document.getElementById("songsSectionTitle");

    banner.style.background = meta.gradient;
    banner.style.borderColor = meta.borderColor;
    title.innerText = meta.title;
    desc.innerText = meta.desc;
    emoji.innerText = meta.emoji;
    if (sectionTitle) {
        sectionTitle.innerText = meta.categoryName;
    }
}

function renderSongsGrid(songsList) {
    const grid = document.getElementById("songsGrid");
    if (!grid) return;

    let html = "";
    const total = songsList.length;
    const icons = ["🎵", "🎧", "⚡", "🎹", "✨", "🔥"];
    const iconColors = [
        "linear-gradient(135deg, #4285F4, #0b57d0)",
        "linear-gradient(135deg, #34A853, #137333)",
        "linear-gradient(135deg, #EA4335, #b31412)",
        "linear-gradient(135deg, #FBBC04, #ea8600)",
        "linear-gradient(135deg, #9333ea, #6b21a8)"
    ];

    const displayCount = Math.min(6, total);

    for (let i = 0; i < displayCount; i++) {
        const songIdx = (currentIndex + i) % total;
        const song = songsList[songIdx];
        const safeSong = song.replace(/'/g, "\\'");
        const icon = icons[i % icons.length];
        const iconBg = iconColors[i % iconColors.length];
        const rating = (4.7 + ((i * 0.05) % 0.3)).toFixed(1);
        const reviews = `${(10 + (i * 3.4)).toFixed(1)}k`;

        html += `
            <div class="store-card">
                <div>
                    <div class="card-top">
                        <div class="card-icon" style="background: ${iconBg}; color: #ffffff;">
                            ${icon}
                        </div>
                        <div class="card-meta">
                            <h3 class="card-title" title="${song}" onclick="playSong('${safeSong}', false)">
                                ${song}
                            </h3>
                            <div class="card-developer">
                                <span>Verified Audio Track</span>
                                <span class="verified-badge" title="Verified by Vibe Sync">✓</span>
                            </div>
                            <div class="card-rating">
                                <span class="stars">★★★★★</span>
                                <span class="rating-val">${rating}</span>
                                <span>(${reviews})</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card-bottom">
                    <span class="badge-category">${currentMood.toUpperCase()}</span>
                    <div class="card-action-group">
                        <button class="btn-add-chrome" onclick="playSong('${safeSong}', false)" title="Play directly in store">
                            <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
                                <path d="M8 5v14l11-7z"/>
                            </svg>
                            <span>Listen</span>
                        </button>
                        <a href="#" class="btn-icon-ext" title="Open in YouTube" onclick="playSong('${safeSong}', true); return false;">
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                <path d="M19 19H5V5h7V3H5c-1.11 0-2 .9-2 2v14c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2v-7h-2v7zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3h-7z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            </div>
        `;
    }

    grid.innerHTML = html;
}

function renderQuotesGrid(quotesList) {
    const grid = document.getElementById("quotesGrid");
    if (!grid) return;

    let html = "";
    quotesList.forEach((q, idx) => {
        const reviewer = reviewerNames[idx % reviewerNames.length];
        const daysAgo = ["Today", "Yesterday", "2 days ago", "4 days ago", "1 week ago"][idx % 5];

        html += `
            <div class="review-card">
                <div class="review-user-row">
                    <div class="user-review-avatar" style="background-color: ${reviewer.avatarColor};">
                        ${reviewer.initial}
                    </div>
                    <div class="review-user-meta">
                        <div class="review-username">${reviewer.name}</div>
                        <div class="review-subtext">Verified Mood Listener • Vibe Sync User</div>
                    </div>
                </div>

                <div class="review-stars-row">
                    <span class="review-stars">★★★★★</span>
                    <span class="review-date">${daysAgo}</span>
                </div>

                <p class="review-text">"${q}"</p>
            </div>
        `;
    });

    grid.innerHTML = html;
}

function showMood(mood) {
    currentMood = mood;
    currentIndex = 0;

    // Update active nav button in sidebar
    document.querySelectorAll(".nav-item").forEach(item => {
        item.classList.toggle("active", item.getAttribute("data-mood") === mood);
    });

    let moodSongs = music[mood] || [];
    let language = getSelectedLanguage();
    let filteredSongs = [];

    if (language && languageSongs[mood] && languageSongs[mood][language]) {
        filteredSongs = languageSongs[mood][language];
    } else if (language) {
        filteredSongs = moodSongs.filter(song => song.toLowerCase().includes(language));
        if (filteredSongs.length === 0) {
            filteredSongs = moodSongs;
        }
    } else {
        filteredSongs = moodSongs;
    }

    currentSongList = filteredSongs;

    updateHeroBanner(mood);
    renderSongsGrid(currentSongList);
    renderQuotesGrid(quotes[mood] || []);
}

function refreshSongs() {
    currentIndex += 6;
    if (currentIndex >= currentSongList.length) {
        currentIndex = 0;
    }
    renderSongsGrid(currentSongList);
}

function playCurrentFirstSong() {
    if (currentSongList && currentSongList.length > 0) {
        playSong(currentSongList[currentIndex % currentSongList.length], false);
    }
}

function playSong(song, isDirectOpen) {
    const language = getSelectedLanguage();
    let query = encodeURIComponent(song);
    let url = `/search_youtube?q=${query}`;
    if (language) {
        url += `&lang=${encodeURIComponent(language)}`;
    }

    fetch(url)
        .then(res => res.json())
        .then(data => {
            if (isDirectOpen) {
                window.open(data.url, "_blank");
                return;
            }

            if (data.videoId) {
                loadEmbeddedPlayer(data.videoId, data.title || song);
            } else if (data.url) {
                if (data.type === 'video' && data.url.includes("watch?v=")) {
                    const vid = data.url.split("watch?v=")[1].split("&")[0];
                    loadEmbeddedPlayer(vid, song);
                } else {
                    window.open(data.url, "_blank");
                }
            }
        })
        .catch(err => {
            console.error('Fetch error:', err);
            let fallbackUrl = "https://www.youtube.com/results?search_query=" + encodeURIComponent(song);
            if (language) {
                fallbackUrl += "+" + encodeURIComponent(language);
            }
            window.open(fallbackUrl, "_blank");
        });
}

function loadEmbeddedPlayer(videoId, songTitle) {
    const playerCard = document.getElementById("playerCard");
    const iframe = document.getElementById("videoIframe");
    const trackTitle = document.getElementById("playerTrackTitle");

    trackTitle.innerText = songTitle;
    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;

    playerCard.classList.remove("hidden");
    playerCard.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function closePlayer() {
    const playerCard = document.getElementById("playerCard");
    const iframe = document.getElementById("videoIframe");
    iframe.src = "";
    playerCard.classList.add("hidden");
}

function searchMood() {
    const input = document.getElementById("searchMood").value.toLowerCase().trim();
    if (!input) return;

    if (input.includes("happy") || input.includes("joy") || input.includes("cheer")) {
        showMood("happy");
    } else if (input.includes("sad") || input.includes("cry") || input.includes("depress")) {
        showMood("sad");
    } else if (input.includes("angry") || input.includes("mad") || input.includes("rage") || input.includes("furious")) {
        showMood("angry");
    } else if (input.includes("calm") || input.includes("peace") || input.includes("chill") || input.includes("relax")) {
        showMood("calm");
    } else if (input.includes("motivat") || input.includes("gym") || input.includes("workout") || input.includes("drive")) {
        showMood("motivated");
    } else if (input.includes("love") || input.includes("romance") || input.includes("crush")) {
        showMood("love");
    } else if (input.includes("stress") || input.includes("tense") || input.includes("anxious")) {
        showMood("stress");
    } else if (input.includes("excite") || input.includes("party") || input.includes("hype")) {
        showMood("excited");
    } else if (input.includes("lone") || input.includes("alone") || input.includes("solitude")) {
        showMood("lonely");
    } else {
        // Direct query song search
        playSong(input, false);
    }
}

function searchForVibe(vibeQuery) {
    const searchInput = document.getElementById("searchMood");
    searchInput.value = vibeQuery;
    playSong(vibeQuery, false);
}

function startVoice() {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    const voiceBtn = document.getElementById("voiceBtn");

    if (!SpeechRecognition) {
        alert("Voice recognition is not supported in this browser. Please try Google Chrome or Microsoft Edge.");
        return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = "en-US";
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = function() {
        voiceBtn.classList.add("listening");
    };

    recognition.onresult = function(event) {
        const speech = event.results[0][0].transcript;
        document.getElementById("searchMood").value = speech;
        voiceBtn.classList.remove("listening");
        searchMood();
    };

    recognition.onerror = function(event) {
        voiceBtn.classList.remove("listening");
        alert("Voice recognition error: " + event.error);
    };

    recognition.onend = function() {
        voiceBtn.classList.remove("listening");
    };

    recognition.start();
}

document.getElementById("searchMood").addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        searchMood();
    }
});

// Close dropdown if clicking outside
document.addEventListener("click", function(event) {
    const dropdown = document.getElementById("profileDropdown");
    const profileBtn = document.getElementById("userProfileBtn");
    if (dropdown && !dropdown.classList.contains("hidden")) {
        if (!dropdown.contains(event.target) && !profileBtn.contains(event.target)) {
            dropdown.classList.add("hidden");
        }
    }
});

// Close modal on Escape key
document.addEventListener("keydown", function(e) {
    if (e.key === "Escape") {
        closeLoginModal();
    }
});

// ========================================================
// AUTH & PROFILE MANAGEMENT
// ========================================================
function getCurrentUser() {
    try {
        const stored = localStorage.getItem("vibesync_user");
        return stored ? JSON.parse(stored) : null;
    } catch (e) {
        return null;
    }
}

function updateProfileUI() {
    const user = getCurrentUser();
    const avatarSpan = document.getElementById("userAvatarText");
    const dropdownAvatar = document.getElementById("dropdownAvatar");
    const dropdownName = document.getElementById("dropdownUserName");
    const dropdownEmail = document.getElementById("dropdownUserEmail");

    if (user && user.isLoggedIn) {
        const initial = (user.name || user.email || "U").charAt(0).toUpperCase();
        if (avatarSpan) avatarSpan.innerText = initial;
        if (dropdownAvatar) dropdownAvatar.innerText = initial;
        if (dropdownName) dropdownName.innerText = user.name || "Music Explorer";
        if (dropdownEmail) dropdownEmail.innerText = user.email || "user@vibesync.com";
    } else {
        if (avatarSpan) avatarSpan.innerText = "M";
        if (dropdownAvatar) dropdownAvatar.innerText = "M";
        if (dropdownName) dropdownName.innerText = "Guest Listener";
        if (dropdownEmail) dropdownEmail.innerText = "Not signed in";
    }
}

function openLoginModal() {
    const user = getCurrentUser();
    const dropdown = document.getElementById("profileDropdown");
    
    // If already logged in and dropdown exists, toggle the account dropdown!
    if (user && user.isLoggedIn && dropdown) {
        dropdown.classList.toggle("hidden");
        return;
    }

    // Otherwise show the login dialog
    const modal = document.getElementById("loginModal");
    if (modal) {
        modal.classList.remove("hidden");
    }
}

function closeLoginModal() {
    const modal = document.getElementById("loginModal");
    if (modal) {
        modal.classList.add("hidden");
    }
}

function handleBackdropClick(event) {
    if (event.target.id === "loginModal") {
        closeLoginModal();
    }
}

function handleLoginSubmit(event) {
    event.preventDefault();
    const nameInput = document.getElementById("loginName");
    const emailInput = document.getElementById("loginEmail");

    const email = emailInput ? emailInput.value.trim() : "user@vibesync.com";
    const name = nameInput && nameInput.value.trim() ? nameInput.value.trim() : email.split("@")[0];

    const userData = {
        name: name,
        email: email,
        isLoggedIn: true,
        loginType: "email",
        loginTime: new Date().toISOString()
    };

    localStorage.setItem("vibesync_user", JSON.stringify(userData));
    updateProfileUI();
    closeLoginModal();

    alert(`Welcome back to Vibe Sync, ${name}! Your mood sessions are now synced.`);
}

function mockGoogleSignIn() {
    const googleUsers = [
        { name: "Alex Mercer", email: "alex.mercer@gmail.com" },
        { name: "Samira Patel", email: "samira.patel@gmail.com" },
        { name: "Jordan Lee", email: "jordan.lee@gmail.com" }
    ];
    const user = googleUsers[Math.floor(Math.random() * googleUsers.length)];

    const userData = {
        name: user.name,
        email: user.email,
        isLoggedIn: true,
        loginType: "google",
        loginTime: new Date().toISOString()
    };

    localStorage.setItem("vibesync_user", JSON.stringify(userData));
    updateProfileUI();
    closeLoginModal();

    alert(`Successfully signed in with Google as ${user.name}!`);
}

function continueAsGuest() {
    closeLoginModal();
}

function mockCreateAccount() {
    const name = prompt("Enter your name to create a Vibe Sync account:", "Alex");
    if (!name) return;
    const email = prompt("Enter your email address:", "alex@vibesync.com");
    if (!email) return;

    const userData = {
        name: name,
        email: email,
        isLoggedIn: true,
        loginType: "new_account",
        loginTime: new Date().toISOString()
    };

    localStorage.setItem("vibesync_user", JSON.stringify(userData));
    updateProfileUI();
    closeLoginModal();

    alert(`Account created successfully! Welcome to Vibe Sync, ${name}!`);
}

function handleLogout() {
    localStorage.removeItem("vibesync_user");
    updateProfileUI();
    const dropdown = document.getElementById("profileDropdown");
    if (dropdown) dropdown.classList.add("hidden");
    alert("You have been signed out.");
}

// Initialize on page load
updateProfileUI();
showMood("happy");
