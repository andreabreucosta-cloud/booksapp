import { useState, useEffect, useCallback } from "react";

const CATEGORIES = [
  { id: "all", label: "All", icon: "◆" },
  { id: "favorites", label: "Favorites", icon: "★" },
  { id: "politics", label: "Politics", icon: "⚖" },
  { id: "geopolitics", label: "Geopolitics", icon: "⊕" },
  { id: "finance", label: "Finance", icon: "₿" },
  { id: "ai", label: "AI & Economy", icon: "◈" },
  { id: "health", label: "Health", icon: "♡" },
  { id: "hot", label: "Trending", icon: "↑" },
];

const INITIAL_BOOKS = [
  // === POLITICS ===
  { id: 1, title: "Abundance", author: "Ezra Klein & Derek Thompson", category: "politics", year: 2025, hot: true, recommenders: ["John Waldron (President, Goldman Sachs)", "Bloomberg Top 3 of 2025"], why: "Examines how consumer abundance has distracted from scarcity in housing, energy, and infrastructure. A production-over-consumption manifesto that resonated with Wall Street and Washington alike.", amazon: "https://www.amazon.com/s?k=Abundance+Ezra+Klein+Derek+Thompson", spotify: "https://open.spotify.com/search/Abundance%20Ezra%20Klein%20audiobook" },
  { id: 2, title: "Careless People", author: "Sarah Wynn-Williams", category: "politics", year: 2025, hot: true, recommenders: ["NPR Best of 2025", "KQED Best Nonfiction"], why: "Inside Facebook/Meta's rise to geopolitical power — and the leaders who failed to understand what they'd built. A devastating tech-power exposé.", amazon: "https://www.amazon.com/s?k=Careless+People+Sarah+Wynn-Williams", spotify: "https://open.spotify.com/search/Careless%20People%20Wynn-Williams%20audiobook" },
  { id: 3, title: "Lawless Republic", author: "Josiah Osgood", category: "politics", year: 2025, hot: true, recommenders: ["Bloomberg 2025 Best Books"], why: "Cicero's role in the collapse of Rome's Republic — with eerie parallels to modern demagoguery, institutional erosion, and political polarization.", amazon: "https://www.amazon.com/s?k=Lawless+Republic+Josiah+Osgood", spotify: "https://open.spotify.com/search/Lawless%20Republic%20Osgood%20audiobook" },
  { id: 4, title: "The Unaccountability Machine", author: "Dan Davies", category: "politics", year: 2024, hot: false, recommenders: ["FT Business Book of the Year Longlist 2024"], why: "Exposing catastrophic management failures in modern capitalism and how institutional dysfunction becomes self-reinforcing.", amazon: "https://www.amazon.com/s?k=The+Unaccountability+Machine+Dan+Davies", spotify: "https://open.spotify.com/search/Unaccountability%20Machine%20Davies%20audiobook" },

  // === GEOPOLITICS ===
  { id: 5, title: "War in Ukraine: Conflict, Strategy, and the Return of a Fractured World", author: "Hal Brands (ed.)", category: "geopolitics", year: 2024, hot: true, recommenders: ["Anne Applebaum (contributor)", "Stephen Kotkin (contributor)", "Foreign Affairs"], why: "The definitive analytical anthology on the Ukraine war — essays by 20+ top analysts covering origins, sanctions, nuclear risk, China's role, and implications for global order.", amazon: "https://www.amazon.com/s?k=War+in+Ukraine+Hal+Brands", spotify: "https://open.spotify.com/search/War%20in%20Ukraine%20Hal%20Brands%20audiobook" },
  { id: 6, title: "The Russo-Ukrainian War: The Return of History", author: "Serhii Plokhy", category: "geopolitics", year: 2023, hot: true, recommenders: ["Financial Times", "The Economist", "Simon Sebag Montefiore"], why: "Harvard's foremost Ukraine historian delivers the authoritative account — tracing the conflict from 19th-century imperial roots to the 2022 invasion and beyond.", amazon: "https://www.amazon.com/s?k=Russo-Ukrainian+War+Serhii+Plokhy", spotify: "https://open.spotify.com/search/Russo-Ukrainian%20War%20Plokhy%20audiobook" },
  { id: 7, title: "Autocracy, Inc.", author: "Anne Applebaum", category: "geopolitics", year: 2024, hot: true, recommenders: ["Encyclopedia Geopolitica 2025 List", "Foreign Affairs Best of 2024"], why: "Chronicles how authoritarian regimes — Russia, China, Iran — support each other diplomatically, economically, and militarily while exploiting Western financial systems.", amazon: "https://www.amazon.com/s?k=Autocracy+Inc+Anne+Applebaum", spotify: "https://open.spotify.com/search/Autocracy%20Inc%20Applebaum%20audiobook" },
  { id: 8, title: "The Art of War and Peace", author: "David Kilcullen & Greg Mills", category: "geopolitics", year: 2025, hot: true, recommenders: ["Encyclopedia Geopolitica 2026 Reading List"], why: "Why battlefield supremacy no longer guarantees durable peace. Draws on Ukraine frontlines and Ethiopian highlands to diagnose why states fail to convert military wins into political stability.", amazon: "https://www.amazon.com/s?k=Art+of+War+and+Peace+Kilcullen+Mills", spotify: "https://open.spotify.com/search/Art%20of%20War%20Peace%20Kilcullen%20audiobook" },
  { id: 9, title: "Chokepoints", author: "Edward Fishman", category: "geopolitics", year: 2024, hot: true, recommenders: ["Geopolitics analysts", "Sanctions & economic warfare community"], why: "How sanctions became the weapon of choice in modern geopolitics — from Iran nuclear talks to Russia's invasion. Introduces the 'geo-economic impossible trinity' framework.", amazon: "https://www.amazon.com/s?k=Chokepoints+Edward+Fishman", spotify: "https://open.spotify.com/search/Chokepoints%20Fishman%20audiobook" },
  { id: 10, title: "Prisoners of Geography", author: "Tim Marshall", category: "geopolitics", year: 2015, hot: false, recommenders: ["WEF Leaders", "Military & intelligence community"], why: "How physical geography shapes geopolitics — why Russia needs Ukraine, why the Middle East is destined for conflict, and why Greenland and the Arctic matter more than ever.", amazon: "https://www.amazon.com/s?k=Prisoners+of+Geography+Tim+Marshall", spotify: "https://open.spotify.com/search/Prisoners%20of%20Geography%20Marshall%20audiobook" },
  { id: 31, title: "The Gates of Europe: A History of Ukraine", author: "Serhii Plokhy", category: "geopolitics", year: 2015, hot: false, recommenders: ["Harvard Ukrainian Research Institute", "Foreign Affairs"], why: "Essential historical context for the current war. Shows how Ukraine, situated between Central Europe, Russia, and the Middle East, was shaped by empires that used it as a strategic gateway.", amazon: "https://www.amazon.com/s?k=Gates+of+Europe+Plokhy", spotify: "https://open.spotify.com/search/Gates%20of%20Europe%20Plokhy%20audiobook" },

  // === FINANCE ===
  { id: 11, title: "1929", author: "Andrew Ross Sorkin", category: "finance", year: 2025, hot: true, recommenders: ["Matt Brown (CEO, CAIS)", "Bloomberg Top 3 of 2025"], why: "A powerful reminder that markets are made of people — their decisions, incentives and blind spots. Shows how unchecked optimism destabilized an entire system.", amazon: "https://www.amazon.com/s?k=1929+Andrew+Ross+Sorkin", spotify: "https://open.spotify.com/search/1929%20Sorkin%20audiobook" },
  { id: 12, title: "Making Sense of Chaos", author: "J. Doyne Farmer", category: "finance", year: 2025, hot: true, recommenders: ["Bloomberg Best Books 2025"], why: "Things that appear random and unpredictable actually follow hidden rules. Retrains you to focus on dynamic strategies that adapt as the environment changes.", amazon: "https://www.amazon.com/s?k=Making+Sense+of+Chaos+Doyne+Farmer", spotify: "https://open.spotify.com/search/Making%20Sense%20Chaos%20Farmer%20audiobook" },
  { id: 13, title: "The 5 Types of Wealth", author: "Sahil Bloom", category: "finance", year: 2025, hot: true, recommenders: ["Kirk Tanner (CEO, Hershey)", "Bloomberg Top 3 of 2025"], why: "Redefines wealth beyond money. Evaluates what truly matters for a rich and meaningful life — a direct counter to pure financial optimization.", amazon: "https://www.amazon.com/s?k=5+Types+of+Wealth+Sahil+Bloom", spotify: "https://open.spotify.com/search/5%20Types%20Wealth%20Sahil%20Bloom%20audiobook" },
  { id: 14, title: "The Art of Spending Money", author: "Morgan Housel", category: "finance", year: 2025, hot: true, recommenders: ["Amazon #1 Bestseller", "Follow-up to Psychology of Money"], why: "From the author of Psychology of Money — how to use money intentionally, maximize happiness, and create financial freedom.", amazon: "https://www.amazon.com/s?k=Art+of+Spending+Money+Morgan+Housel", spotify: "https://open.spotify.com/search/Art%20Spending%20Money%20Housel%20audiobook" },
  { id: 15, title: "Growth", author: "Daniel Susskind", category: "finance", year: 2024, hot: false, recommenders: ["FT Business Book of the Year Shortlist 2024", "New Yorker Best Books"], why: "Examines how policymakers' obsession with GDP has led to morally questionable decisions. A fundamental rethinking of what economic progress should mean.", amazon: "https://www.amazon.com/s?k=Growth+Daniel+Susskind", spotify: "https://open.spotify.com/search/Growth%20Daniel%20Susskind%20audiobook" },
  { id: 16, title: "Principles", author: "Ray Dalio", category: "finance", year: 2017, hot: false, recommenders: ["Michael Bloomberg", "Tony Robbins", "Reed Hastings", "Jack Dorsey"], why: "The Bridgewater founder's operating system for life and investing. Creating and living by clearly articulated principles that drive results.", amazon: "https://www.amazon.com/s?k=Principles+Ray+Dalio", spotify: "https://open.spotify.com/search/Principles%20Ray%20Dalio%20audiobook" },
  { id: 17, title: "Higher Ground", author: "Alison Taylor", category: "finance", year: 2024, hot: false, recommenders: ["NYU Stern Faculty Pick", "IE Business School 2026 List"], why: "An NYU ethics professor demands more transparent business practices. Essential for anyone in PE, banking, or corporate leadership.", amazon: "https://www.amazon.com/s?k=Higher+Ground+Alison+Taylor", spotify: "https://open.spotify.com/search/Higher%20Ground%20Alison%20Taylor%20audiobook" },

  // === AI & ECONOMY ===
  { id: 18, title: "Supremacy: AI, ChatGPT, and the Race That Will Change the World", author: "Parmy Olson", category: "ai", year: 2024, hot: true, recommenders: ["FT Business Book of the Year 2024 Winner", "McKinsey reading list"], why: "The definitive account of the AI arms race between OpenAI, DeepMind, and Anthropic. Won the Financial Times Business Book of the Year.", amazon: "https://www.amazon.com/s?k=Supremacy+Parmy+Olson", spotify: "https://open.spotify.com/search/Supremacy%20Parmy%20Olson%20audiobook" },
  { id: 19, title: "Nexus: A Brief History of Information Networks", author: "Yuval Noah Harari", category: "ai", year: 2024, hot: true, recommenders: ["Five Books Best AI 2025", "Global thought leaders"], why: "Traces information networks from the Stone Age to AI, contextualizing current technological upheaval within the broader sweep of human history.", amazon: "https://www.amazon.com/s?k=Nexus+Yuval+Noah+Harari", spotify: "https://open.spotify.com/search/Nexus%20Harari%20audiobook" },
  { id: 20, title: "Co-Intelligence: Living and Working with AI", author: "Ethan Mollick", category: "ai", year: 2024, hot: true, recommenders: ["Wharton faculty", "Best-selling AI book for non-technical leaders"], why: "A Wharton professor makes AI approachable for everyone. His core insight: today's AI is the worst it will ever be — like the dial-up days of the internet.", amazon: "https://www.amazon.com/s?k=Co-Intelligence+Ethan+Mollick", spotify: "https://open.spotify.com/search/Co-Intelligence%20Mollick%20audiobook" },
  { id: 21, title: "The Thinking Machine: Jensen Huang, Nvidia, and the World's Most Coveted Microchip", author: "Stephen Witt", category: "ai", year: 2025, hot: true, recommenders: ["Tech industry leaders", "AI investment community"], why: "The story behind Nvidia's rise to become the most valuable company in the world — and how one chip architecture became the foundation of the entire AI revolution.", amazon: "https://www.amazon.com/s?k=Thinking+Machine+Jensen+Huang+Nvidia+Stephen+Witt", spotify: "https://open.spotify.com/search/Thinking%20Machine%20Jensen%20Huang%20audiobook" },
  { id: 22, title: "The Singularity Is Nearer", author: "Ray Kurzweil", category: "ai", year: 2024, hot: true, recommenders: ["Tech leaders", "AI research community"], why: "How rapid advances in AI and biotechnology are accelerating the merge of humans and machines. Prescient given the current pace of AI development.", amazon: "https://www.amazon.com/s?k=Singularity+Is+Nearer+Ray+Kurzweil", spotify: "https://open.spotify.com/search/Singularity%20Nearer%20Kurzweil%20audiobook" },
  { id: 23, title: "Genesis: AI, Hope, and the Human Spirit", author: "Henry Kissinger & Eric Schmidt", category: "ai", year: 2024, hot: false, recommenders: ["Foreign policy establishment", "Tech-policy intersection"], why: "Kissinger's final work (co-authored with ex-Google CEO Eric Schmidt) on how AI will reshape geopolitics, warfare, and the human condition.", amazon: "https://www.amazon.com/s?k=Genesis+Kissinger+Eric+Schmidt+AI", spotify: "https://open.spotify.com/search/Genesis%20Kissinger%20Schmidt%20audiobook" },
  { id: 24, title: "AI Valley", author: "Gary Rivlin", category: "ai", year: 2025, hot: true, recommenders: ["Next Big Idea Club 2025", "Pulitzer Prize-winning journalist"], why: "A Pulitzer Prize-winning journalist shadows top AI thinkers, tracking the trillion-dollar race between Microsoft, Google, and others to cash in on artificial intelligence.", amazon: "https://www.amazon.com/s?k=AI+Valley+Gary+Rivlin", spotify: "https://open.spotify.com/search/AI%20Valley%20Rivlin%20audiobook" },

  // === HEALTH & LONGEVITY ===
  { id: 25, title: "Outlive: The Science and Art of Longevity", author: "Peter Attia, MD", category: "health", year: 2023, hot: false, recommenders: ["Andrew Huberman", "Hugh Jackman", "Siddhartha Mukherjee"], why: "The definitive longevity playbook. Covers the 'Four Horsemen' of aging — heart disease, cancer, neurodegeneration, and diabetes — with a proactive Medicine 3.0 framework.", amazon: "https://www.amazon.com/s?k=Outlive+Peter+Attia", spotify: "https://open.spotify.com/search/Outlive%20Peter%20Attia%20audiobook" },
  { id: 26, title: "Lifespan: Why We Age — and Why We Don't Have To", author: "David Sinclair, PhD", category: "health", year: 2019, hot: false, recommenders: ["Harvard Medical School", "Longevity research community"], why: "Leading Harvard geneticist explains aging at the cellular level and the molecules that can reverse it. Foundational science for understanding the longevity revolution.", amazon: "https://www.amazon.com/s?k=Lifespan+David+Sinclair", spotify: "https://open.spotify.com/search/Lifespan%20David%20Sinclair%20audiobook" },
  { id: 27, title: "The Individualized Revolution", author: "Eric Topol, MD", category: "health", year: 2025, hot: true, recommenders: ["Next Big Idea Club 2025", "Scientific American"], why: "One of the most respected medical researchers alive describes the AI-driven revolution transforming human longevity through individualized medicine.", amazon: "https://www.amazon.com/s?k=Individualized+Revolution+Eric+Topol", spotify: "https://open.spotify.com/search/Individualized%20Revolution%20Topol%20audiobook" },
  { id: 28, title: "Why We Sleep", author: "Matthew Walker", category: "health", year: 2017, hot: false, recommenders: ["Peter Attia", "Andrew Huberman", "Bill Gates"], why: "The science of sleep's crucial role in health, brain function, and longevity. Foundational for any health optimization protocol.", amazon: "https://www.amazon.com/s?k=Why+We+Sleep+Matthew+Walker", spotify: "https://open.spotify.com/search/Why%20We%20Sleep%20Walker%20audiobook" },
  { id: 29, title: "The Blue Zones Secrets for Living Longer", author: "Dan Buettner", category: "health", year: 2023, hot: false, recommenders: ["National Geographic", "Netflix documentary series"], why: "Updated edition studying the world's longest-lived populations. The qualitative, real-world counterpoint to Attia's clinical approach.", amazon: "https://www.amazon.com/s?k=Blue+Zones+Secrets+Living+Longer+Buettner", spotify: "https://open.spotify.com/search/Blue%20Zones%20Buettner%20audiobook" },
  { id: 30, title: "Ageless: The New Science of Getting Older Without Getting Old", author: "Andrew Steele", category: "health", year: 2021, hot: false, recommenders: ["INNOCOS Longevity Summit", "Longevity researchers"], why: "Meticulous scientific detail on aging mechanisms. Even if you've read Attia and Sinclair, Steele fills important gaps.", amazon: "https://www.amazon.com/s?k=Ageless+Andrew+Steele", spotify: "https://open.spotify.com/search/Ageless%20Andrew%20Steele%20audiobook" },
];

function makeAmazonLink(book) {
  if (book.amazon) return book.amazon;
  return `https://www.amazon.com/s?k=${encodeURIComponent(book.title + " " + book.author)}`;
}
function makeSpotifyLink(book) {
  if (book.spotify) return book.spotify;
  return `https://open.spotify.com/search/${encodeURIComponent(book.title + " " + book.author + " audiobook")}`;
}

// --- Determine category from Google Books subject ---
function guessCategory(categories) {
  if (!categories) return "hot";
  const s = categories.join(" ").toLowerCase();
  if (s.includes("politic") || s.includes("government") || s.includes("democracy")) return "politics";
  if (s.includes("war") || s.includes("military") || s.includes("geopolit") || s.includes("international relations") || s.includes("foreign")) return "geopolitics";
  if (s.includes("artificial intelligence") || s.includes("machine learning") || s.includes("computer") || s.includes("technology") || s.includes("automation")) return "ai";
  if (s.includes("health") || s.includes("medical") || s.includes("longevity") || s.includes("aging") || s.includes("nutrition") || s.includes("wellness")) return "health";
  if (s.includes("econom") || s.includes("financ") || s.includes("business") || s.includes("invest") || s.includes("money") || s.includes("market")) return "finance";
  return "hot";
}

function BookCard({ book, index, isFavorite, onToggleFavorite }) {
  const [expanded, setExpanded] = useState(false);
  const catColor = { politics: "#9B2C2C", geopolitics: "#6B3A8A", finance: "#1A6B42", ai: "#0C5C8A", health: "#B45B1F", hot: "#D4820E" };
  const color = catColor[book.category] || "#666";

  return (
    <div style={{
      background: "#FAFAF7", border: "1px solid #E2DFD7", borderLeft: `3px solid ${color}`,
      padding: "18px 20px", transition: "all 0.25s ease",
      animationDelay: `${index * 50}ms`, animation: "fadeSlideUp 0.4s ease forwards",
      opacity: 0, transform: "translateY(10px)",
    }}>
      <div onClick={() => setExpanded(!expanded)}
        style={{ cursor: "pointer", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: 10 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6, marginBottom: 4, flexWrap: "wrap" }}>
            {book.hot && (
              <span style={{ fontSize: 8, fontFamily: "monospace", letterSpacing: "0.1em", textTransform: "uppercase", color: "#D4820E", background: "rgba(212,130,14,0.07)", padding: "2px 6px", borderRadius: 2 }}>Trending</span>
            )}
            <span style={{ fontSize: 8, fontFamily: "monospace", letterSpacing: "0.1em", textTransform: "uppercase", color }}>
              {CATEGORIES.find(c => c.id === book.category)?.label || book.category}
            </span>
          </div>
          <h3 style={{ fontFamily: "Georgia, serif", fontSize: 17, fontWeight: 500, color: "#1A1A18", margin: "5px 0 3px", lineHeight: 1.25 }}>{book.title}</h3>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: 12.5, color: "#8A8577", margin: 0 }}>{book.author} · {book.year}</p>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, flexShrink: 0, marginTop: 6 }}>
          <button onClick={(e) => { e.stopPropagation(); onToggleFavorite(book.id); }}
            style={{ background: "none", border: "none", cursor: "pointer", fontSize: 18, padding: 0, color: isFavorite ? "#D4820E" : "#DAD7CE", transition: "color 0.2s", filter: isFavorite ? "drop-shadow(0 0 4px rgba(212,130,14,0.3))" : "none" }}
            title={isFavorite ? "Remove from favorites" : "Add to favorites"}>★</button>
          <span style={{ fontFamily: "monospace", fontSize: 16, color: "#C0BDB4", transform: expanded ? "rotate(45deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>+</span>
        </div>
      </div>

      {expanded && (
        <div style={{ marginTop: 14, paddingTop: 14, borderTop: "1px solid #EBE8E0", animation: "fadeIn 0.25s ease" }}>
          {book.why && (
            <p style={{ fontFamily: "Georgia, serif", fontSize: 14.5, color: "#3D3B35", lineHeight: 1.65, margin: "0 0 12px", fontStyle: "italic" }}>{book.why}</p>
          )}
          {book.recommenders && book.recommenders.length > 0 && (
            <div style={{ marginBottom: 14 }}>
              <span style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase", color: "#A09D94", display: "block", marginBottom: 5 }}>Recommended by</span>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 5 }}>
                {book.recommenders.map((r, i) => (
                  <span key={i} style={{ fontFamily: "system-ui, sans-serif", fontSize: 11.5, color: "#5C5A53", background: "#EFEDE6", padding: "3px 8px", borderRadius: 2 }}>{r}</span>
                ))}
              </div>
            </div>
          )}
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            <a href={makeAmazonLink(book)} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
              style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.04em", textTransform: "uppercase", padding: "7px 14px", background: "#1A1A18", color: "#FAFAF7", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
              📦 Buy on Amazon
            </a>
            <a href={makeSpotifyLink(book)} target="_blank" rel="noopener noreferrer" onClick={e => e.stopPropagation()}
              style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.04em", textTransform: "uppercase", padding: "7px 14px", background: "#1DB954", color: "#FFF", textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 6 }}>
              🎧 Audiobook
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

function BookSearch({ onResults }) {
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async () => {
    if (!query.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const searchQuery = encodeURIComponent(query + " nonfiction");
      const res = await fetch(`https://www.googleapis.com/books/v1/volumes?q=${searchQuery}&maxResults=8&orderBy=relevance&printType=books&langRestrict=en`);
      const data = await res.json();
      if (!data.items || data.items.length === 0) {
        setError("No books found. Try different keywords.");
        setLoading(false);
        return;
      }
      const results = data.items
        .filter(item => {
          const info = item.volumeInfo;
          // Filter out fiction
          const cats = (info.categories || []).join(" ").toLowerCase();
          if (cats.includes("fiction") && !cats.includes("nonfiction") && !cats.includes("non-fiction")) return false;
          return info.title && info.authors;
        })
        .map((item, i) => {
          const info = item.volumeInfo;
          const year = info.publishedDate ? parseInt(info.publishedDate.substring(0, 4)) : 0;
          return {
            id: Date.now() + i,
            title: info.title,
            author: (info.authors || []).join(", "),
            category: guessCategory(info.categories),
            year: year,
            hot: year >= 2024,
            recommenders: [],
            why: info.description ? (info.description.length > 200 ? info.description.substring(0, 200) + "..." : info.description) : "",
            amazon: `https://www.amazon.com/s?k=${encodeURIComponent(info.title + " " + (info.authors || []).join(" "))}`,
            spotify: `https://open.spotify.com/search/${encodeURIComponent(info.title + " " + (info.authors || [])[0] + " audiobook")}`,
          };
        });
      if (results.length === 0) {
        setError("No non-fiction books found. Try different keywords.");
      } else {
        onResults(results);
      }
    } catch (err) {
      setError("Search failed. Check your connection and try again.");
      console.error(err);
    }
    setLoading(false);
  };

  return (
    <div style={{ background: "#F5F4F0", border: "1px solid #E2DFD7", padding: "16px 18px", marginBottom: 20 }}>
      <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: "0.12em", textTransform: "uppercase", color: "#A09D94", marginBottom: 8 }}>
        Search Books — find non-fiction on any topic
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        <input type="text" value={query} onChange={e => setQuery(e.target.value)}
          onKeyDown={e => e.key === "Enter" && handleSearch()}
          placeholder="e.g. Greenland Arctic, GLP-1, sanctions, semiconductor war..."
          style={{ flex: 1, fontFamily: "system-ui, sans-serif", fontSize: 14, padding: "10px 12px", border: "1px solid #D8D5CC", background: "#FAFAF7", color: "#1A1A18", outline: "none", borderRadius: 0 }} />
        <button onClick={handleSearch} disabled={loading}
          style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: "0.06em", textTransform: "uppercase", padding: "10px 18px", background: loading ? "#A09D94" : "#1A1A18", color: "#FAFAF7", border: "none", cursor: loading ? "default" : "pointer" }}>
          {loading ? "..." : "Search"}
        </button>
      </div>
      {error && <p style={{ fontFamily: "system-ui, sans-serif", fontSize: 12, color: "#9B2C2C", margin: "8px 0 0" }}>{error}</p>}
    </div>
  );
}

export default function App() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [books] = useState(INITIAL_BOOKS);
  const [searchResults, setSearchResults] = useState([]);
  const [showSearch, setShowSearch] = useState(false);
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("briefing_favorites");
      if (saved) setFavorites(JSON.parse(saved));
    } catch {}
  }, []);

  const toggleFavorite = useCallback((id) => {
    setFavorites(prev => {
      const next = prev.includes(id) ? prev.filter(f => f !== id) : [...prev, id];
      try { localStorage.setItem("briefing_favorites", JSON.stringify(next)); } catch {}
      return next;
    });
  }, []);

  const allBooks = searchResults.length > 0 ? [...searchResults, ...books] : books;
  const filtered = activeCategory === "favorites" ? allBooks.filter(b => favorites.includes(b.id))
    : activeCategory === "all" ? allBooks
    : activeCategory === "hot" ? allBooks.filter(b => b.hot)
    : allBooks.filter(b => b.category === activeCategory);

  const categoryCount = (catId) => {
    if (catId === "favorites") return favorites.length;
    if (catId === "all") return allBooks.length;
    if (catId === "hot") return allBooks.filter(b => b.hot).length;
    return allBooks.filter(b => b.category === catId).length;
  };

  return (
    <div style={{ minHeight: "100vh", background: "#EDEAE3", fontFamily: "system-ui, -apple-system, sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        @keyframes fadeSlideUp { to { opacity: 1; transform: translateY(0); } }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        ::-webkit-scrollbar { width: 5px; height: 5px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: #D0CEC6; border-radius: 3px; }
        a:hover { opacity: 0.85; }
      `}</style>

      {/* Header */}
      <div style={{ background: "#1A1A18", padding: "40px 20px 28px", position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0, opacity: 0.04, background: "repeating-linear-gradient(0deg, transparent, transparent 30px, #fff 30px, #fff 31px), repeating-linear-gradient(90deg, transparent, transparent 30px, #fff 30px, #fff 31px)" }} />
        <div style={{ position: "relative", maxWidth: 680, margin: "0 auto" }}>
          <div style={{ fontFamily: "monospace", fontSize: 8, letterSpacing: "0.25em", textTransform: "uppercase", color: "#5C5A53", marginBottom: 10 }}>
            Curated Non-Fiction · What Influential People Read
          </div>
          <h1 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: 34, fontWeight: 500, color: "#FAFAF7", lineHeight: 1.15, marginBottom: 6 }}>
            Books Brains by Costa<span style={{ color: "#D4820E" }}>.</span>
          </h1>
          <p style={{ fontFamily: "system-ui, sans-serif", fontSize: 13, color: "#7A7770", lineHeight: 1.5, maxWidth: 500 }}>
            Politics, geopolitics & war, finance, AI, health & longevity — books that CEOs, investors, analysts, and thought leaders are actually reading.
          </p>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 16, flexWrap: "wrap" }}>
            <span style={{ fontFamily: "monospace", fontSize: 9, color: "#5C5A53", letterSpacing: "0.06em" }}>{allBooks.length} titles</span>
            <div style={{ width: 1, height: 10, background: "#3D3B35" }} />
            <span style={{ fontFamily: "monospace", fontSize: 9, color: "#5C5A53", letterSpacing: "0.06em" }}>May 2026</span>
            <div style={{ width: 1, height: 10, background: "#3D3B35" }} />
            <span style={{ fontFamily: "monospace", fontSize: 9, color: "#D4820E", letterSpacing: "0.06em" }}>★ {favorites.length} saved</span>
            <div style={{ flex: 1 }} />
            <button onClick={() => setShowSearch(!showSearch)} style={{
              fontFamily: "monospace", fontSize: 9, letterSpacing: "0.08em", textTransform: "uppercase",
              color: showSearch ? "#D4820E" : "#7A7770", background: "rgba(250,250,247,0.05)",
              border: "1px solid rgba(250,250,247,0.1)", padding: "5px 12px", cursor: "pointer",
            }}>{showSearch ? "✕ Close" : "🔍 Search"}</button>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div style={{ background: "#FAFAF7", borderBottom: "1px solid #E2DFD7", position: "sticky", top: 0, zIndex: 10 }}>
        <div style={{ maxWidth: 680, margin: "0 auto", display: "flex", overflowX: "auto", padding: "0 12px", WebkitOverflowScrolling: "touch" }}>
          {CATEGORIES.map(cat => (
            <button key={cat.id} onClick={() => { setActiveCategory(cat.id); if (cat.id !== "favorites") setSearchResults([]); }}
              style={{
                fontFamily: "monospace", fontSize: 10, letterSpacing: "0.03em",
                padding: "12px 10px", border: "none", background: "none", cursor: "pointer",
                color: activeCategory === cat.id ? "#1A1A18" : "#A09D94",
                borderBottom: activeCategory === cat.id ? "2px solid #1A1A18" : "2px solid transparent",
                whiteSpace: "nowrap", flexShrink: 0, display: "flex", alignItems: "center", gap: 3,
              }}>
              <span style={{ fontSize: 11 }}>{cat.icon}</span>{cat.label}
              <span style={{ fontSize: 9, color: activeCategory === cat.id ? "#8A8577" : "#C0BDB4", marginLeft: 1 }}>{categoryCount(cat.id)}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 680, margin: "0 auto", padding: "18px 20px 80px" }}>
        {showSearch && <BookSearch onResults={(r) => { setSearchResults(r); setActiveCategory("all"); }} />}
        {searchResults.length > 0 && (
          <div style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: "0.1em", textTransform: "uppercase", color: "#D4820E", marginBottom: 10, display: "flex", justifyContent: "space-between" }}>
            <span>🔍 {searchResults.length} search results</span>
            <button onClick={() => setSearchResults([])} style={{ fontFamily: "monospace", fontSize: 9, color: "#A09D94", background: "none", border: "none", cursor: "pointer", textDecoration: "underline" }}>Clear</button>
          </div>
        )}
        <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
          {filtered.map((book, i) => (
            <BookCard key={book.id} book={book} index={i} isFavorite={favorites.includes(book.id)} onToggleFavorite={toggleFavorite} />
          ))}
        </div>
        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "50px 20px", color: "#A09D94", fontFamily: "monospace", fontSize: 12 }}>
            {activeCategory === "favorites" ? "No favorites yet. Tap ★ on any book to save it here." : "No books in this category. Try Search to discover more."}
          </div>
        )}
        <div style={{ marginTop: 40, paddingTop: 16, borderTop: "1px solid #E2DFD7", textAlign: "center" }}>
          <p style={{ fontFamily: "monospace", fontSize: 8, letterSpacing: "0.12em", textTransform: "uppercase", color: "#C0BDB4", lineHeight: 2 }}>
            Sourced from Bloomberg · Foreign Affairs · Financial Times · World Economic Forum
            <br />Encyclopedia Geopolitica · McKinsey · Recommendations by CEOs, investors & thought leaders
          </p>
        </div>
      </div>
    </div>
  );
}
