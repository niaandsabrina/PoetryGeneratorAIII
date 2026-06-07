function generatePoem() {

    let theme = document.getElementById("theme").value;

    let poems = {
        love: [
`Love blooms in silent hearts,
Whispers soft in midnight skies,
Holding warmth within the dark,
Where every lonely feeling dies.`,

`Love is a gentle falling rain,
Softly healing every pain,
It lingers where the heart belongs,
In quiet whispers, tender songs.`
        ],

        friendship: [
`Friends are stars in darkest night,
Guiding us with gentle light,
Through every storm, through every fight,
They make the world feel warm and right.`,

`Friendship walks on endless roads,
Sharing every heavy load,
In laughter, tears, and memories,
It grows like timeless melodies.`
        ],

        nature: [
`Nature sings in quiet tones,
Through the rustling of the stones,
Trees that dance with winds so free,
Write the poems of the sea.`,

`Golden sunlight paints the land,
Mountains rise like gentle hands,
Every leaf and river stream,
Holds the world inside a dream.`
        ]
    };

    // pick random poem (AI simulation)
    let selected = poems[theme];
    let poem = selected[Math.floor(Math.random() * selected.length)];

    // NLP SIMPLE ANALYSIS
    let words = poem.split(/\s+/).length;

    let keywordCount = (poem.toLowerCase().match(new RegExp(theme, "g")) || []).length;

    document.getElementById("output").innerHTML = 
        "📜 Your Poem:\n\n" + poem +
        "\n\n---\n" +
        "🧠 Word Count: " + words +
        "\n🔍 Theme Frequency: " + keywordCount;
}