const verses = [
    "Isaiah 40:31 — They that wait upon the Lord shall renew their strength.",
    "Psalm 127:1 — Except the Lord build the house, they labour in vain.",
    "Proverbs 3:5–6 — Trust in the Lord with all thine heart.",
    "Matthew 5:14 — Ye are the light of the world.",
    "2 Corinthians 5:7 — For we walk by faith, not by sight.",
    "Romans 8:31 — If God be for us, who can be against us?",
    "Joshua 1:9 — Be strong and of a good courage; the Lord thy God is with thee."
];

let verseIndex = 0;
const verseElement = document.getElementById("bible-verse");

function changeVerse() {
    verseElement.style.opacity = 0;

    setTimeout(() => {
        verseElement.textContent = verses[verseIndex];
        verseElement.style.opacity = 1;
        verseIndex = (verseIndex + 1) % verses.length;
    }, 600);
}

verseElement.style.transition = "opacity 0.6s ease";
changeVerse();
setInterval(changeVerse, 6000);

// CREATE FOLLOW US SECTION
const followUsSection = document.createElement('section');
followUsSection.id = 'follow-us';
followUsSection.className = 'section';
followUsSection.innerHTML = `
    <h2>Follow Us on Facebook</h2>
    <p>
        Stay updated! Follow us for news, events, and updates. <br>
        <a href="https://www.facebook.com/share/1A1hsTR75g/?mibextid=wwXIfr" 
           target="_blank" 
           style="color:#0b5d1e; font-weight:bold; text-decoration:underline;">
           Follow on Facebook
        </a>
    </p>
`;

// INSERT ABOVE CONTACT SECTION
const contactSection = document.getElementById('contact');
contactSection.parentNode.insertBefore(followUsSection, contactSection);
