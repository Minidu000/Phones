// Phone history data
const phoneData = [
    {
        year: 1973,
        name: "Motorola DynaTAC 8000X",
        description: "The world's first handheld mobile phone. Weighed 1.1 kg (2.4 lbs) and cost $3,995. Could store 30 numbers and had 1 hour talk time. Nicknamed 'The Brick Phone.'",
        specs: ["2G", "No Display", "Weight: 1.1kg"],
        emoji: "📞"
    },
    {
        year: 1992,
        name: "IBM Simon",
        description: "The first smartphone! Featured a touchscreen display, email capability, fax machine, calendar, and stylus. Weighed 500g and had a 2-hour battery life.",
        specs: ["Touchscreen", "Email Support", "Stylus"],
        emoji: "💻"
    },
    {
        year: 1996,
        name: "Nokia 9000 Communicator",
        description: "Early smartphone with a flip design. Included email, calculator, calendar, and web browsing. Keyboard made it popular for business users.",
        specs: ["Flip Design", "Keyboard", "Web Browser"],
        emoji: "📱"
    },
    {
        year: 1999,
        name: "BlackBerry 850",
        description: "Introduced wireless email to mobile phones. Featured a physical keyboard and became the smartphone of choice for business professionals.",
        specs: ["Wireless Email", "Physical Keyboard", "Enterprise Device"],
        emoji: "⌨️"
    },
    {
        year: 2000,
        name: "Nokia 3310",
        description: "Legendary phone known for durability and battery life (up to 260 hours standby). Over 126 million units sold. Symbol of early 2000s.",
        specs: ["SMS", "Snake Game", "Long Battery"],
        emoji: "🎮"
    },
    {
        year: 2002,
        name: "Sony Ericsson T68i",
        description: "First phone with built-in digital camera (0.3MP). Compact design and was hugely popular among early adopters of mobile photography.",
        specs: ["0.3MP Camera", "Compact", "First Camera Phone"],
        emoji: "📷"
    },
    {
        year: 2007,
        name: "Apple iPhone",
        description: "Revolutionary device that changed mobile forever. Multi-touch touchscreen, iOS operating system, App Store. Original price: $599.",
        specs: ["iOS", "App Store", "Multi-touch", "2MP Camera"],
        emoji: "🍎"
    },
    {
        year: 2008,
        name: "HTC Dream (T-Mobile G1)",
        description: "First commercial Android phone. Featured slide-out QWERTY keyboard, touchscreen, and access to Google services. Marked the beginning of Android's dominance.",
        specs: ["Android OS", "QWERTY Keyboard", "Google Services"],
        emoji: "🤖"
    },
    {
        year: 2010,
        name: "Apple iPhone 4",
        description: "Introduced Retina Display with 326 PPI. Sleek design with steel band edges. 5MP camera with LED flash. Set new standards for smartphone design.",
        specs: ["Retina Display", "5MP Camera", "LED Flash"],
        emoji: "✨"
    },
    {
        year: 2011,
        name: "Samsung Galaxy S2",
        description: "4.3 inch Super AMOLED display, 1.2GHz dual-core processor. Thin and light design. Became flagship Android phone and huge rival to iPhone.",
        specs: ["Super AMOLED", "Dual-core", "8MP Camera"],
        emoji: "📲"
    },
    {
        year: 2014,
        name: "Apple iPhone 6 Plus",
        description: "First large-screen iPhone with 5.5 inch display. 64-bit A8 processor. Extremely popular - larger screen size changed market expectations.",
        specs: ["5.5 inch Screen", "64-bit CPU", "8MP Camera"],
        emoji: "🖥️"
    },
    {
        year: 2015,
        name: "Samsung Galaxy S6 Edge",
        description: "Curved edge display on both sides. Premium glass and metal design. 64-bit processor, 16MP camera with f/1.9 aperture. Major design innovation.",
        specs: ["Curved Display", "Premium Design", "16MP Camera"],
        emoji: "💎"
    },
    {
        year: 2016,
        name: "Apple iPhone 7 & iPhone 7 Plus",
        description: "Removed 3.5mm headphone jack (controversial!). Introduced dual camera on Plus model. IP67 water resistance. A10 Fusion chip.",
        specs: ["No Headphone Jack", "Dual Camera (Plus)", "Water Resistant"],
        emoji: "🔊"
    },
    {
        year: 2017,
        name: "Apple iPhone X",
        description: "Notch display design (started the notch trend). OLED screen, Face ID facial recognition, wireless charging, dual 12MP cameras, A11 processor.",
        specs: ["OLED Display", "Face ID", "Notch Design", "Wireless Charging"],
        emoji: "😊"
    },
    {
        year: 2019,
        name: "Samsung Galaxy Fold",
        description: "First foldable smartphone! 7.3 inch inner display + 4.6 inch cover display. Opened new category of phones. Price: $1,980.",
        specs: ["Foldable", "7.3 inch Display", "Multi-Display"],
        emoji: "📖"
    },
    {
        year: 2020,
        name: "Apple iPhone 12 Pro Max",
        description: "5G connectivity, 6.7 inch display, LiDAR scanner for AR, Ceramic Shield screen, 12MP ultra-wide camera, A14 Bionic processor.",
        specs: ["5G", "LiDAR", "Ceramic Shield"],
        emoji: "🚀"
    },
    {
        year: 2021,
        name: "Xiaomi Mi 11 Ultra",
        description: "120W fast charging, 6.81 inch QHD display, Snapdragon 888, 50MP main camera with 1/1.3 inch sensor. Innovative dual display rear design.",
        specs: ["120W Fast Charge", "Snapdragon 888", "50MP Camera"],
        emoji: "⚡"
    },
    {
        year: 2022,
        name: "Apple iPhone 14 Pro & Pro Max",
        description: "Dynamic Island replaces notch. 48MP main camera with advanced computational photography. Always-On display, A16 Bionic, 6.7 inch display.",
        specs: ["Dynamic Island", "48MP Camera", "Always-On Display"],
        emoji: "🎬"
    },
    {
        year: 2023,
        name: "Samsung Galaxy S23 Ultra & iPhone 15 Pro Max",
        description: "Galaxy S23 Ultra: 200MP camera, S Pen, 6.8 inch display. iPhone 15 Pro Max: USB-C, A17 Pro chip, 5x periscope zoom. Both flagships lead market.",
        specs: ["200MP Camera (S23)", "USB-C (iPhone)", "AI Features"],
        emoji: "🤖"
    },
    {
        year: 2024,
        name: "iPhone 16 Pro, Galaxy S24 Ultra & Foldables",
        description: "Advanced AI integration (Apple Intelligence, Google Gemini). 5G Ultra, improved foldable designs, 200MP+ cameras standard.",
        specs: ["On-Device AI", "5G Ultra", "Ultra-Zoom Cameras"],
        emoji: "🌟"
    }
];

const galleryData = [
    { year: 1973, title: "Motorola DynaTAC", desc: "The first brick phone that started it all. Heavy but revolutionary.", emoji: "📞" },
    { year: 1992, title: "IBM Simon", desc: "First smartphone with touchscreen technology.", emoji: "💻" },
    { year: 2000, title: "Nokia 3310", desc: "Iconic phone with legendary durability and battery life.", emoji: "📱" },
    { year: 2002, title: "Sony Ericsson T68i", desc: "First phone camera changed mobile photography forever.", emoji: "📷" },
    { year: 2007, title: "Apple iPhone", desc: "Revolutionary device that defined modern smartphones.", emoji: "🍎" },
    { year: 2008, title: "HTC Dream (G1)", desc: "First Android phone that challenged Apple's dominance.", emoji: "🤖" },
    { year: 2017, title: "iPhone X", desc: "Started the notch era and Face ID recognition.", emoji: "✨" },
    { year: 2019, title: "Samsung Galaxy Fold", desc: "First foldable phone opened a new category.", emoji: "📖" },
    { year: 2024, title: "AI Era Phones", desc: "AI integration defines the next generation of smartphones.", emoji: "🚀" }
];

const statsData = [
    { number: "51 years", label: "From first brick phone (1973) to AI phones (2024)" },
    { number: "7+ billion", label: "Active mobile phone users worldwide" },
    { number: "1.1kg → 200g", label: "From DynaTAC to modern smartphones" },
    { number: "0MP → 200MP", label: "Camera evolution in 50 years" }
];

// Function to render timeline items
function renderTimeline() {
    const timelineContainer = document.getElementById('timeline');
    timelineContainer.innerHTML = '';

    phoneData.forEach(phone => {
        const timelineItem = document.createElement('div');
        timelineItem.className = 'timeline-item';
        timelineItem.innerHTML = `
            <div class="timeline-dot"></div>
            <div class="content">
                <div class="year">${phone.year}</div>
                <div class="phone-name">${phone.name}</div>
                <div class="phone-details">${phone.description}</div>
                <div>
                    ${phone.specs.map(spec => `<span class="spec">${spec}</span>`).join('')}
                </div>
            </div>
        `;
        timelineContainer.appendChild(timelineItem);
    });
}

// Function to render gallery
function renderGallery() {
    const galleryContainer = document.getElementById('gallery');
    galleryContainer.innerHTML = '';

    galleryData.forEach(item => {
        const galleryItem = document.createElement('div');
        galleryItem.className = 'gallery-item';
        galleryItem.innerHTML = `
            <div class="gallery-image">${item.emoji}</div>
            <div class="gallery-info">
                <div class="gallery-year">${item.year}</div>
                <div class="gallery-title">${item.title}</div>
                <div class="gallery-desc">${item.desc}</div>
            </div>
        `;
        galleryContainer.appendChild(galleryItem);

        // Add hover effect with animation
        galleryItem.addEventListener('mouseenter', function () {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        galleryItem.addEventListener('mouseleave', function () {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Function to render statistics
function renderStats() {
    const statsContainer = document.getElementById('stats');
    statsContainer.innerHTML = '';

    statsData.forEach(stat => {
        const statItem = document.createElement('div');
        statItem.className = 'stat-item';
        statItem.innerHTML = `
            <div class="stat-number">${stat.number}</div>
            <div class="stat-label">${stat.label}</div>
        `;
        statsContainer.appendChild(statItem);
    });
}

// Function to filter phones by year range
function filterPhonesByYearRange(startYear, endYear) {
    return phoneData.filter(phone => phone.year >= startYear && phone.year <= endYear);
}

// Function to search phones by name
function searchPhoneByName(searchTerm) {
    return phoneData.filter(phone => phone.name.toLowerCase().includes(searchTerm.toLowerCase()));
}

// Function to get phones with specific feature
function getPhonesWithFeature(feature) {
    return phoneData.filter(phone =>
        phone.specs.some(spec => spec.toLowerCase().includes(feature.toLowerCase()))
    );
}

// Function to sort phones by year
function sortPhonesByYear(ascending = true) {
    const sorted = [...phoneData];
    if (ascending) {
        sorted.sort((a, b) => a.year - b.year);
    } else {
        sorted.sort((a, b) => b.year - a.year);
    }
    return sorted;
}

// Function to get phone statistics
function getPhoneStats() {
    return {
        totalPhones: phoneData.length,
        yearSpan: phoneData[phoneData.length - 1].year - phoneData[0].year,
        firstPhone: phoneData[0],
        latestPhone: phoneData[phoneData.length - 1],
        averageYearBetweenReleases: Math.round((phoneData[phoneData.length - 1].year - phoneData[0].year) / (phoneData.length - 1))
    };
}

// Function to get random phone
function getRandomPhone() {
    return phoneData[Math.floor(Math.random() * phoneData.length)];
}

// Function to add animation on scroll
function addScrollAnimation() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    });

    document.querySelectorAll('.gallery-item, .timeline-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
}

// Initialize the page
document.addEventListener('DOMContentLoaded', function () {
    renderTimeline();
    renderGallery();
    renderStats();
    addScrollAnimation();

    // Log some statistics to console
    console.log('Phone History Statistics:', getPhoneStats());
    console.log('All phones sorted by year:', sortPhonesByYear());
});

// Export functions for external use if needed
window.phoneHistory = {
    filterPhonesByYearRange,
    searchPhoneByName,
    getPhonesWithFeature,
    sortPhonesByYear,
    getPhoneStats,
    getRandomPhone
};
