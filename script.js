// ============================================================
// HUSSON HUB — script.js
// IT 336 Final Capstone Project
// Developer: Valentin Kwizera
// Supervisor: Tharun Thiyagarajan
// Demonstrates: Variables, Functions, Loops, Conditionals,
// Arrays, Objects, String Methods, FileReader API,
// Regular Expressions, Math & Date, Event Listeners,
// DOM Manipulation, Template Literals, OOP (Class + Constructor)
// ============================================================

"use strict";

// ============================================================
// GLOBAL VARIABLES
// ============================================================
let loadedText   = "";  // Holds FileReader content
let currentSlide = 0;   // Current slideshow index
let slideInterval;       // setInterval reference

// ============================================================
// OOP: HussonProgram CLASS (required OOP — Class keyword)
// ============================================================
/**
 * HussonProgram — Represents a Husson degree program
 * Demonstrates JavaScript Class syntax with methods
 */
class HussonProgram {
  constructor(name, level, online, college) {
    this.name    = name;
    this.level   = level;
    this.online  = online;
    this.college = college;
  }

  // Returns formatted label using template literal
  getSummary() {
    return `${this.level} in ${this.name}`;
  }

  // Returns online availability label
  getOnlineBadge() {
    return this.online ? "Online Available" : "On Campus";
  }
}

// ============================================================
// OOP: ShoutoutPost CONSTRUCTOR FUNCTION (second OOP approach)
// ============================================================
/**
 * ShoutoutPost — Represents a student shoutout
 * Demonstrates Constructor Function (alternative OOP method)
 */
function ShoutoutPost(name, message, category) {
  this.name      = name;
  this.message   = message;
  this.category  = category;
  this.timestamp = new Date().toLocaleTimeString(); // Date object
}

// Prototype method
ShoutoutPost.prototype.getDisplay = function() {
  return `${this.name}: ${this.message}`;
};

// ============================================================
// PROGRAM DATA — Arrays of HussonProgram class instances
// ============================================================
const programData = {
  business: [
    new HussonProgram("Business Administration", "BS", true, "College of Business"),
    new HussonProgram("Accounting", "BS", false, "College of Business"),
    new HussonProgram("Sport Management", "BS", false, "College of Business"),
    new HussonProgram("Computer Information Systems", "BS", false, "College of Business"),
    new HussonProgram("Cybersecurity", "BS", false, "College of Business"),
    new HussonProgram("Business Administration", "MBA", true, "College of Business"),
    new HussonProgram("Strategic Leadership", "Certificate", true, "College of Business"),
  ],
  health: [
    new HussonProgram("Nursing", "BS", false, "College of Health & Education"),
    new HussonProgram("Physical Therapy", "DPT", false, "College of Health & Education"),
    new HussonProgram("Occupational Therapy", "MOT", false, "College of Health & Education"),
    new HussonProgram("Applied Health Sciences", "BS", true, "College of Health & Education"),
    new HussonProgram("Health and Fitness", "BS", true, "College of Health & Education"),
    new HussonProgram("Nutrition and Health", "BS", true, "College of Health & Education"),
    new HussonProgram("Education", "BS", false, "College of Health & Education"),
  ],
  science: [
    new HussonProgram("Biology", "BS", false, "School of Science & Humanities"),
    new HussonProgram("Health Sciences", "BS", false, "School of Science & Humanities"),
    new HussonProgram("Environmental Science", "BS", false, "School of Science & Humanities"),
    new HussonProgram("Applied Psychology", "MS", true, "School of Science & Humanities"),
    new HussonProgram("Applied Animal Behavior and Welfare", "MS", true, "School of Science & Humanities"),
  ],
  communications: [
    new HussonProgram("Mass Communication", "BS", false, "New England School of Communications"),
    new HussonProgram("Video/Film Production", "BS", false, "New England School of Communications"),
    new HussonProgram("Audio Engineering", "BS", false, "New England School of Communications"),
    new HussonProgram("Digital Media", "BS", false, "New England School of Communications"),
    new HussonProgram("Public Relations", "BS", false, "New England School of Communications"),
  ],
  law: [
    new HussonProgram("Juris Doctor", "JD", false, "School of Law"),
    new HussonProgram("Criminal Justice", "BS", true, "School of Law"),
    new HussonProgram("Legal Studies", "BS", true, "School of Law"),
    new HussonProgram("Forensic Technology", "BS", false, "School of Law"),
  ],
};

// ============================================================
// ATHLETICS DATA — Array of objects
// ============================================================
const sportsData = {
  baseball: {
    emoji: "⚾", name: "Baseball", venue: "Winkin Sports Complex", championships: 12,
    info: "The Husson Eagles baseball team competes at the Winkin Sports Complex, named after legendary coach John Winkin. The facility seats 3,000 fans and opened in 2004. Eagles baseball has a proud tradition of excellence in NCAA Division III competition."
  },
  basketball: {
    emoji: "🏀", name: "Basketball", venue: "Newman Gymnasium", championships: 18,
    info: "Husson Eagles basketball plays at the Newman Gymnasium. Both men's and women's teams compete fiercely in NCAA Division III. Eagles basketball is known for its fast-paced, competitive style and strong academic performance."
  },
  soccer: {
    emoji: "⚽", name: "Soccer", venue: "Husson Athletic Fields", championships: 22,
    info: "Husson soccer fields both men's and women's teams that have won multiple conference championships. Eagles soccer players develop elite technical skills while completing rigorous academic programs."
  },
  football: {
    emoji: "🏈", name: "Football", venue: "Winkin Sports Complex", championships: 8,
    info: "Husson Eagles football plays at the Winkin Sports Complex and competes in the Eastern Collegiate Football Conference. Eagles football emphasizes teamwork, discipline, and academic excellence."
  },
  swimming: {
    emoji: "🏊", name: "Swimming & Diving", venue: "Newman Gymnasium Pool", championships: 14,
    info: "Husson Eagles swimming and diving teams train year-round in the Newman Gymnasium pool. Both teams compete in NCAA Division III, with athletes regularly qualifying for national championships."
  },
  golf: {
    emoji: "⛳", name: "Golf", venue: "Local Maine Courses", championships: 9,
    info: "Husson Eagles golf takes advantage of Maine's beautiful course landscape. Student-golfers compete at courses throughout New England, developing their game while pursuing degrees."
  },
};

// ============================================================
// FACTS DATA — Objects organized by category
// ============================================================
const factsData = {
  history: [
    "Husson University was founded on November 1, 1898, as a branch of Shaw Business College in Bangor, Maine.",
    "For more than 125 years, Husson has been preparing future leaders for the challenges of tomorrow.",
    "Husson University is one of the most affordable private universities in New England according to U.S. News & World Report.",
    "Harold Alfond Hall, home of the College of Business and School of Law, opened in 2021.",
  ],
  campus: [
    "The Husson campus spans 200 acres in Bangor, Maine, featuring scenic walking trails through Maine forest.",
    "The Gracie Theatre in the Beardsley Meeting House seats 500 people and hosts nationally known performers.",
    "The Winkin Sports Complex, named after retired baseball coach John Winkin, seats 3,000 fans.",
    "Husson has four residence halls: Hart, Bell, Carlisle, and the LEED Silver Darling Living & Learning Center.",
  ],
  students: [
    "Husson University has approximately 2,762 undergraduate and over 636 graduate students enrolled.",
    "The student-to-faculty ratio is 15:1, ensuring personalized academic attention and support.",
    "76% of first-year students receive need-based financial aid at Husson University.",
    "Husson offers more than 500 student events, clubs, and organizations each academic year.",
  ],
  tech: [
    "Husson's Computer Information Systems program emphasizes experiential learning for IT and cybersecurity careers.",
    "In 2023, Husson launched the Institute for Strategic Leadership and Workforce Development.",
    "Husson offers a growing portfolio of online degree programs accessible to students worldwide.",
    "The iEX Center at Husson focuses on Extended Reality (XR), AR, VR, and immersive technology innovation.",
  ],
  health: [
    "In January 2025, Husson University and the University of New England announced a major healthcare education collaboration.",
    "Husson nursing students gain hands-on experience at Northern Light Eastern Maine Medical Center.",
    "Husson added five new health-related online degree programs in 2024, expanding access for working professionals.",
    "Husson University prepares students for careers in nursing, physical therapy, occupational therapy, and more.",
  ],
};

// ============================================================
// SLIDESHOW DATA — Array of objects with your real images
// ============================================================
const slides = [
  { url: "images/gracie_1.jpeg",  label: "The Gracie Theatre — Exterior" },
  { url: "images/gracie_2.jpeg",  label: "The Gracie — Performance Night" },
  { url: "images/gracie_3.jpeg",  label: "The Gracie — Main Stage" },
  { url: "images/gracie_4.jpeg",  label: "The Gracie — Interior Hall" },
  { url: "images/gracie_5.jpeg",  label: "The Gracie — Theatre Students" },
  { url: "images/gracie_6.jpeg",  label: "The Gracie — Recording Studio" },
  { url: "images/walkway_2.jpeg", label: "Campus Walkways" },
  { url: "images/alfond_1.jpeg",  label: "Harold Alfond Hall" },
];

// ============================================================
// GALLERY DATA — All real campus images with categories
// ============================================================
const galleryImages = [
  // Gracie Theatre
  { url: "images/gracie_1.jpeg",  caption: "The Gracie — Exterior",       cat: "gracie" },
  { url: "images/gracie_2.jpeg",  caption: "The Gracie — Audience",       cat: "gracie" },
  { url: "images/gracie_3.jpeg",  caption: "The Gracie — Recording",      cat: "gracie" },
  { url: "images/gracie_4.jpeg",  caption: "The Gracie — Cast Photo",     cat: "gracie" },
  { url: "images/gracie_5.jpeg",  caption: "The Gracie — Theatre",        cat: "gracie" },
  { url: "images/gracie_6.jpeg",  caption: "The Gracie — Main Stage",     cat: "gracie" },
  // Gym / Newman
  { url: "images/gym_1.webp",     caption: "Newman Gymnasium — Entrance", cat: "gym" },
  { url: "images/gym_2.webp",     caption: "Eagle Basketball",            cat: "gym" },
  { url: "images/gym_3.webp",     caption: "Athletic Training Room",      cat: "gym" },
  { url: "images/gym_4.webp",     caption: "Aquatic Center — Pool",       cat: "gym" },
  { url: "images/gym_5.webp",     caption: "Newman Basketball Court",     cat: "gym" },
  // Library
  { url: "images/library_3.jpg",  caption: "Sawyer Library — Books",      cat: "library" },
  { url: "images/library_4.jpg",  caption: "Sawyer Library — Study",      cat: "library" },
  { url: "images/library_3b.jpeg",caption: "Library Study Area",          cat: "library" },
  // Alfond Hall
  { url: "images/alfond_1.jpeg",  caption: "Harold Alfond Hall",          cat: "alfond" },
  { url: "images/alfond_2.jpeg",  caption: "Alfond Hall — Evening",       cat: "alfond" },
  { url: "images/alfond_3.jpeg",  caption: "Alfond Hall — Aerial View",   cat: "alfond" },
  { url: "images/alfond_4.jpeg",  caption: "Alfond Hall — Interior",      cat: "alfond" },
  { url: "images/alfond_5.jpeg",  caption: "Legal Studies Suite",         cat: "alfond" },
  { url: "images/alfond_6.jpeg",  caption: "Business Trading Floor",      cat: "alfond" },
  // Campus Walkways
  { url: "images/walkway_2.jpeg", caption: "Campus — Home of the Eagles", cat: "walkway" },
  { url: "images/walkway_3.jpeg", caption: "Campus Walkway — Spring",     cat: "walkway" },
  { url: "images/walkway_4.jpeg", caption: "Campus — Bell Tower",         cat: "walkway" },
  { url: "images/walkway_5.jpeg", caption: "Campus — Eagle Pride",        cat: "walkway" },
  { url: "images/walkway_6.jpeg", caption: "Campus — Green Paths",        cat: "walkway" },
  // Graduation
  { url: "images/grad_1.jpeg",    caption: "Graduation Ceremony",         cat: "graduation" },
  { url: "images/grad_2.jpeg",    caption: "Commencement Address",        cat: "graduation" },
  { url: "images/grad_3.webp",    caption: "Graduation Day",              cat: "graduation" },
  { url: "images/grad_4.jpeg",    caption: "Eagles — Caps & Gowns",       cat: "graduation" },
];

// Track current gallery filter
let currentFilter = "all";

// ============================================================
// CLOCK & DATE FUNCTIONS (Date + Math objects — Chapter 7)
// ============================================================

/**
 * updateClock — Updates the live header clock every second
 */
function updateClock() {
  const now     = new Date();
  const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit" });

  const days   = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const months = ["January","February","March","April","May","June",
                  "July","August","September","October","November","December"];
  const dateStr = `${days[now.getDay()]}, ${months[now.getMonth()]} ${now.getDate()}, ${now.getFullYear()}`;

  document.getElementById("liveClock").textContent = timeStr;
  document.getElementById("liveDate").textContent  = dateStr;
}

/**
 * updateCountdown — Days until end of semester using Math.ceil
 */
function updateCountdown() {
  const semesterEnd = new Date("2025-05-07");
  const today       = new Date();
  const diffMs      = semesterEnd - today;
  const diffDays    = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  document.getElementById("daysLeft").textContent = diffDays > 0 ? diffDays : "0";
}

/**
 * setFooterYear — Sets current year in footer
 */
function setFooterYear() {
  document.getElementById("footerYear").textContent = new Date().getFullYear();
}

// ============================================================
// SLIDESHOW FUNCTIONS (setInterval — Chapter 5)
// ============================================================

/**
 * initSlideshow — Builds dot indicators and starts auto-rotation
 */
function initSlideshow() {
  const dotsContainer = document.getElementById("slideDots");

  // Loop to create dots (for loop)
  for (let i = 0; i < slides.length; i++) {
    const dot = document.createElement("div");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.setAttribute("data-index", i);

    // Event listener on each dot (addEventListener — Chapter 5)
    dot.addEventListener("click", function() {
      currentSlide = parseInt(this.getAttribute("data-index"));
      showSlide(currentSlide);
      resetInterval();
    });
    dotsContainer.appendChild(dot);
  }

  showSlide(0);

  // Auto-rotate using setInterval (Chapter 5)
  slideInterval = setInterval(function() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 4000);
}

/**
 * showSlide — Displays a slide by index
 */
function showSlide(index) {
  const img   = document.getElementById("slideshowImg");
  const label = document.getElementById("slideLabel");
  const dots  = document.querySelectorAll(".dot");

  img.style.opacity = "0";
  setTimeout(function() {
    img.src = slides[index].url;
    img.alt = slides[index].label;
    label.textContent = slides[index].label;
    img.style.opacity = "1";
  }, 200);

  // forEach loop to update dots
  dots.forEach(function(dot, i) {
    dot.classList.toggle("active", i === index);
  });
}

/** nextSlide — Next button */
function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
  resetInterval();
}

/** prevSlide — Prev button */
function prevSlide() {
  currentSlide = (currentSlide - 1 + slides.length) % slides.length;
  showSlide(currentSlide);
  resetInterval();
}

/** resetInterval — Resets the auto-play timer */
function resetInterval() {
  clearInterval(slideInterval);
  slideInterval = setInterval(function() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
  }, 4000);
}

// ============================================================
// PROGRAM EXPLORER (OOP Class + DOM + Arrays — Chapter 5, 6, 7)
// ============================================================

/**
 * displayPrograms — Shows programs for the selected college
 */
function displayPrograms() {
  const key     = document.getElementById("collegeDropdown").value;
  const search  = document.getElementById("programSearch").value.toLowerCase().trim();
  const grid    = document.getElementById("programResults");
  const counter = document.getElementById("programCount");

  grid.innerHTML = "";
  if (!key) { counter.textContent = ""; return; }

  const programs = programData[key];

  // Filter by search term (string .includes method)
  let filtered = programs;
  if (search !== "") {
    filtered = programs.filter(function(prog) {
      return prog.name.toLowerCase().includes(search);
    });
  }

  // forEach loop — build program cards
  filtered.forEach(function(prog) {
    const card = document.createElement("div");
    card.className = "program-card";
    // Template literal to build inner HTML
    card.innerHTML = `
      <div class="program-card-title">${prog.getSummary()}</div>
      <div class="program-card-level">
        <span class="program-badge">${prog.level}</span>
        ${prog.getOnlineBadge()}
      </div>
    `;
    grid.appendChild(card);
  });

  counter.textContent = `Showing ${filtered.length} of ${programs.length} programs in ${programData[key][0].college}`;
}

/** filterPrograms — Triggered by search input */
function filterPrograms() {
  displayPrograms();
}

// ============================================================
// ATHLETICS (Radio Buttons + Objects — Chapter 6)
// ============================================================

/**
 * displaySport — Shows the selected sport's information
 */
function displaySport() {
  const checked   = document.querySelector("input[name='sport']:checked");
  const sportCard = document.getElementById("sportResult");

  if (!checked) { sportCard.classList.add("hidden"); return; }

  const sport = sportsData[checked.value];
  sportCard.classList.remove("hidden");
  // Template literal for card content
  sportCard.innerHTML = `
    <h3>${sport.emoji} ${sport.name}</h3>
    <p>${sport.info}</p>
    <p style="margin-top:12px;font-size:0.85rem;opacity:0.75;">
      🏟️ Venue: <strong>${sport.venue}</strong> &nbsp;|&nbsp;
      🏆 Championships: <strong>${sport.championships}</strong>
    </p>
  `;
}

// ============================================================
// FAST FACTS (Checkboxes + Arrays — Chapter 6)
// ============================================================

/**
 * showFacts — Displays facts for all checked categories
 */
function showFacts() {
  const checkboxes = document.querySelectorAll(".checkbox-group input[type='checkbox']:checked");
  const output     = document.getElementById("factsOutput");
  output.innerHTML = "";

  if (checkboxes.length === 0) {
    output.innerHTML = "<p style='color:#8a93aa;font-style:italic;'>Select one or more topics above to see Husson facts.</p>";
    return;
  }

  // Loop through checked checkboxes (forEach)
  checkboxes.forEach(function(cb) {
    const category = cb.value;
    const facts    = factsData[category];

    // Loop through each fact
    facts.forEach(function(fact) {
      const item = document.createElement("div");
      item.className = "fact-item";
      item.innerHTML = `<strong>${category.toUpperCase()}</strong>${fact}`;
      output.appendChild(item);
    });
  });
}

// ============================================================
// TEXT ANALYZER — FileReader API + String Methods + Regex (Chapter 7)
// ============================================================

/**
 * loadTextFile — Loads .txt file using FileReader API
 */
function loadTextFile() {
  const file = document.getElementById("fileInput").files[0];
  if (!file) return;

  const reader = new FileReader(); // FileReader API (Chapter 7)

  reader.onload = function() {
    loadedText = reader.result; // Store result

    const rawBox     = document.getElementById("rawTextBox");
    const rawContent = document.getElementById("rawTextContent");
    rawBox.classList.remove("hidden");
    // String method: .substring() to truncate preview
    rawContent.textContent = loadedText.substring(0, 600) + (loadedText.length > 600 ? "\n\n[... truncated ...]" : "");
  };

  reader.readAsText(file);
}

/**
 * analyzeText — Full text analysis using string methods, regex, arrays
 */
function analyzeText() {
  if (!loadedText) { alert("Please load a text file first!"); return; }

  // String method: .toLowerCase()
  const cleaned = loadedText.toLowerCase();

  // Regex: remove all non-alphabet characters
  const noSymbols = cleaned.replace(/[^a-z\s]/g, "");

  // String method: .split() with regex for multiple spaces
  const allWords = noSymbols.split(/\s+/).filter(function(w) { return w.length > 0; });

  const totalWords = allWords.length;

  // Count sentences using regex
  const sentences = loadedText.split(/[.!?]+/).filter(function(s) { return s.trim().length > 0; });
  const totalSentences = sentences.length;

  // Unique words using Set
  const uniqueSet   = new Set(allWords);
  const uniqueCount = uniqueSet.size;

  const charCount = loadedText.length;

  // Word frequency — stop words list
  const stopWords = new Set([
    "the","a","an","and","or","but","in","on","at","to","for","of","with",
    "its","is","are","was","were","has","have","been","be","as","by","from",
    "that","this","it","their","will","also","more","than","not","they","all",
    "can","new","both","which","who","into","through","about","these","each"
  ]);

  const freqMap = {};

  // for loop through all words
  for (let i = 0; i < allWords.length; i++) {
    const word = allWords[i];
    if (!stopWords.has(word) && word.length > 2) {
      freqMap[word] = (freqMap[word] || 0) + 1;
    }
  }

  // Sort by frequency (Array method: .sort())
  const top10 = Object.entries(freqMap).sort(function(a, b) { return b[1] - a[1]; }).slice(0, 10);

  // Update DOM stats
  document.getElementById("wordCount").textContent     = totalWords.toLocaleString();
  document.getElementById("sentenceCount").textContent = totalSentences.toLocaleString();
  document.getElementById("uniqueCount").textContent   = uniqueCount.toLocaleString();
  document.getElementById("charCount").textContent     = charCount.toLocaleString();

  // Build frequency bar chart
  const chartContainer = document.getElementById("wordFreqChart");
  chartContainer.innerHTML = "";
  const maxCount = top10[0][1];

  top10.forEach(function(pair) {
    const word  = pair[0];
    const count = pair[1];
    const pct   = Math.round((count / maxCount) * 100); // Math object

    const row = document.createElement("div");
    row.className = "freq-bar-row";
    // Template literal
    row.innerHTML = `
      <div class="freq-bar-label">${word}</div>
      <div class="freq-bar-track">
        <div class="freq-bar-fill" style="width:${pct}%"></div>
      </div>
      <div class="freq-bar-count">${count}x</div>
    `;
    chartContainer.appendChild(row);
  });

  document.getElementById("analyzerResults").classList.remove("hidden");
}

/**
 * searchKeyword — Uses regex to find keyword in loaded text
 */
function searchKeyword() {
  const input   = document.getElementById("regexInput").value.trim();
  const display = document.getElementById("regexResult");

  if (!input) { display.textContent = "Please enter a keyword to search."; return; }
  if (!loadedText) { display.textContent = "No text loaded. Please load a file first."; return; }

  // Build regex with 'gi' flags (global + case-insensitive) — Regex requirement
  const regex   = new RegExp(input, "gi");
  const matches = loadedText.match(regex);

  if (matches && matches.length > 0) {
    display.innerHTML = `✅ Found <strong style="color:var(--blue)">"${input}"</strong> <strong style="color:var(--gold);font-size:1.1rem">${matches.length}</strong> time(s) in the document.`;
  } else {
    display.innerHTML = `❌ The keyword <strong>"${input}"</strong> was not found in the document.`;
  }
}

/**
 * clearAnalyzer — Resets the analyzer section
 */
function clearAnalyzer() {
  loadedText = "";
  document.getElementById("fileInput").value = "";
  document.getElementById("rawTextBox").classList.add("hidden");
  document.getElementById("analyzerResults").classList.add("hidden");
  document.getElementById("regexInput").value = "";
  document.getElementById("regexResult").textContent = "";
}

// ============================================================
// SHOUTOUT BOARD (OOP Constructor + DOM — Chapter 5)
// ============================================================

const shoutoutPosts = []; // Array of ShoutoutPost objects

/**
 * postShoutout — Validates and posts a shoutout using OOP constructor
 */
function postShoutout() {
  const nameInput  = document.getElementById("shoutName");
  const msgInput   = document.getElementById("shoutMsg");
  const catSelect  = document.getElementById("shoutCategory");
  const errorDiv   = document.getElementById("shoutError");

  const name    = nameInput.value.trim();
  const message = msgInput.value.trim();
  const category = catSelect.value;

  // Regex validation
  const nameRegex = /^[a-zA-Z\s]{2,}$/;
  const msgRegex  = /^.{5,}$/;

  if (!nameRegex.test(name)) {
    errorDiv.textContent = "Please enter a valid name (letters only, at least 2 characters).";
    errorDiv.classList.remove("hidden");
    return;
  }
  if (!msgRegex.test(message)) {
    errorDiv.textContent = "Message must be at least 5 characters long.";
    errorDiv.classList.remove("hidden");
    return;
  }

  errorDiv.classList.add("hidden");

  // Create ShoutoutPost using constructor function (OOP)
  const post = new ShoutoutPost(name, message, category);
  shoutoutPosts.push(post);

  const board   = document.getElementById("shoutBoard");
  const postDiv = document.createElement("div");
  postDiv.className = "shout-post";

  // Template literal for post HTML
  postDiv.innerHTML = `
    <div class="shout-header">
      <span class="shout-name">🦅 ${post.name}</span>
      <span class="shout-cat">${post.category}</span>
      <span class="shout-time">${post.timestamp}</span>
    </div>
    <div class="shout-msg">${post.message}</div>
  `;

  // insertBefore to put new posts at top (Chapter 5)
  if (board.firstChild) {
    board.insertBefore(postDiv, board.firstChild);
  } else {
    board.appendChild(postDiv);
  }

  nameInput.value = "";
  msgInput.value  = "";
}

// ============================================================
// GALLERY — Real campus images with category filter
// ============================================================

/**
 * buildGallery — Builds the initial gallery (all images)
 */
function buildGallery() {
  renderGallery(galleryImages);
}

/**
 * renderGallery — Renders a filtered set of gallery images
 */
function renderGallery(images) {
  const grid = document.getElementById("galleryGrid");
  grid.innerHTML = "";

  // forEach loop — build gallery items
  images.forEach(function(item) {
    const div = document.createElement("div");
    div.className = "gallery-item";
    div.setAttribute("data-cat", item.cat);

    const img = document.createElement("img");
    img.src = item.url;
    img.alt = item.caption;
    img.loading = "lazy";

    const caption = document.createElement("div");
    caption.className = "gallery-caption";
    caption.textContent = item.caption;

    div.appendChild(img);
    div.appendChild(caption);
    grid.appendChild(div);
  });
}

/**
 * filterGallery — Filters gallery by category
 * @param {string} cat - Category key or 'all'
 * @param {HTMLElement} btn - The clicked button
 */
function filterGallery(cat, btn) {
  currentFilter = cat;

  // Update active button style
  const allBtns = document.querySelectorAll(".filter-btn");
  allBtns.forEach(function(b) { b.classList.remove("active"); });
  btn.classList.add("active");

  // Conditionally filter
  if (cat === "all") {
    renderGallery(galleryImages);
  } else {
    const filtered = galleryImages.filter(function(img) { return img.cat === cat; });
    renderGallery(filtered);
  }
}

// ============================================================
// PROFILE CV TOGGLE
// ============================================================

/**
 * toggleCV — Shows/hides a CV panel (DOM manipulation)
 */
function toggleCV(id) {
  const panel = document.getElementById(id);
  const isHidden = panel.classList.contains("hidden");
  // Close all panels first
  document.querySelectorAll(".cv-panel").forEach(function(p) { p.classList.add("hidden"); });
  // Open this one if it was closed
  if (isHidden) {
    panel.classList.remove("hidden");
  }
}

// ============================================================
// EVENT LISTENERS (Chapter 5)
// ============================================================

/**
 * addEventListeners — Centralized event listener registration
 */
function addEventListeners() {
  // Program search input listener
  document.getElementById("programSearch").addEventListener("input", filterPrograms);

  // College dropdown change listener
  document.getElementById("collegeDropdown").addEventListener("change", displayPrograms);

  // File input change listener
  document.getElementById("fileInput").addEventListener("change", loadTextFile);

  // Enter key on shoutout message
  document.getElementById("shoutMsg").addEventListener("keydown", function(e) {
    if (e.key === "Enter") { postShoutout(); }
  });

  // Enter key on regex search
  document.getElementById("regexInput").addEventListener("keydown", function(e) {
    if (e.key === "Enter") { searchKeyword(); }
  });
}

// ============================================================
// VIDEO LOADER — Only loads YouTube iframe when user clicks
// This keeps the console 100% clean on page load
// ============================================================

/**
 * loadVideo — Replaces the thumbnail with the YouTube iframe
 * YouTube's scripts only load when the user clicks — no console errors on load
 */
function loadVideo() {
  const thumb  = document.getElementById("videoThumb");
  const frame  = document.getElementById("hussonVideoFrame");

  // Set the src only NOW (so YouTube never loads until click)
  frame.src = "https://www.youtube.com/embed/dV4oMHXxMVk?autoplay=1";

  // Hide thumbnail, show iframe
  thumb.style.display  = "none";
  frame.style.display  = "block";
}

// ============================================================
// INITIALIZATION — Run on DOMContentLoaded (Chapter 5)
// ============================================================

/**
 * init — Main initialization function
 */
function init() {
  // Live clock with setInterval
  updateClock();
  setInterval(updateClock, 1000);

  // Countdown and footer year
  updateCountdown();
  setFooterYear();

  // Initialize slideshow
  initSlideshow();

  // Build gallery
  buildGallery();

  // Register event listeners
  addEventListeners();

  // Seed one starter shoutout
  document.getElementById("shoutName").value = "Valentin K.";
  document.getElementById("shoutMsg").value  = "Proud to be a Husson Eagle! Go Eagles!";
  postShoutout();

  console.log("Husson Hub v2.0 initialized! Eagles Rise. 🦅");
}

// Wait for DOM before initializing
document.addEventListener("DOMContentLoaded", init);
