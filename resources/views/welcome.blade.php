<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Our Fantasy World · BSTM 3A Group E-Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/portfolio.css">
</head>
<body>
  <canvas id="fx" aria-hidden="true"></canvas>

  <header class="top">
    <div class="bar">
      <button class="brand" type="button" data-go="home" aria-label="Go to home">
        <svg viewBox="0 0 40 40" fill="none" stroke="#4de3ff" stroke-width="1.6">
          <circle cx="20" cy="20" r="17"/>
          <polygon points="20,6 30,10 34,20 30,30 20,34 10,30 6,20 10,10" stroke="#9b6bff"/>
          <path d="M13 24c0-5 3-9 7-9s7 4 7 9z" fill="rgba(77,227,255,.35)"/>
        </svg>
        <span>OUR FANTASY WORLD</span>
      </button>

      <nav class="links" id="navlinks" aria-label="Main">
        <a href="#home" data-go="home">Home</a>
        <a href="#members" data-go="members">Members</a>
        <a href="#about" data-go="about">About</a>
        <a href="#gallery" data-go="gallery">Gallery</a>
        <a href="#contact" data-go="contact">Contact</a>
      </nav>

      <button class="icon-btn burger" type="button" id="burger" aria-label="Open menu" aria-expanded="false">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
          <path d="M4 7h16M4 12h16M4 17h16"/>
        </svg>
      </button>
    </div>
  </header>

  <main class="wrap">
    <div id="siteView">
      <section class="hero" id="home">
        <div class="hero-in">
          <div>
            <div class="eyebrow">Guild of Eight &middot; BSTM 3A E-Portfolio</div>
            <h1>Our Fantasy World <em>Group E-Portfolio</em></h1>
            <p class="lede">
              Eight BSTM 3A students—Andrie, Makie, CJ, Roi, MJ, Patricia, Caii, and Carl—sharing their stories, communication styles, hobbies, training, and goals.
            </p>
            <div class="hero-cta">
              <button class="btn" type="button" data-go="members">Enter Our World</button>
              <button class="btn ghost" type="button" data-go="about">About Our Guild</button>
            </div>
            <p class="welcome">
              Welcome, traveler. Pick any member in the orbital ring or roster to open their full status window.
            </p>
          </div>
          <div class="orbit" id="orbit" aria-label="The eight members of the guild"></div>
        </div>
      </section>

      <section class="block" id="members">
        <div class="sec-head">
          <h2>Choose an Adventurer</h2>
          <p>Eight equal members of one guild. Tap a card to inspect a full profile.</p>
        </div>
        <div class="cards" id="cards"></div>
      </section>

      <section class="block" id="about">
        <div class="sec-head">
          <h2>About Our Group</h2>
          <p>A shared look at who we are, how we connect, and how we prepare for tourism and hospitality.</p>
        </div>
        <div class="stats" id="stats"></div>
        <div class="about-grid">
          <div class="panel feat"><h3>Identity</h3><p>Full names, preferred names, hometowns, and mottos we live by.</p></div>
          <div class="panel feat"><h3>Communication</h3><p>How each member connects face-to-face and across social platforms.</p></div>
          <div class="panel feat"><h3>Hobbies &amp; Talents</h3><p>Sports, gaming, anime, music, art, cooking, and outdoor adventures.</p></div>
          <div class="panel feat"><h3>Goals &amp; Growth</h3><p>Seminars, trainings, career dreams, and life philosophies.</p></div>
        </div>
      </section>

      <section class="block" id="gallery">
        <div class="sec-head">
          <h2>Guild Gallery</h2>
          <p>Every photo and profile capture from the group is displayed here. Filter by member or click any item to view larger.</p>
        </div>
        <div class="chips" id="gchips"></div>
        <div class="masonry" id="ggrid"></div>
      </section>

      <section class="block" id="contact">
        <div class="sec-head">
          <h2>Contact the Guild</h2>
          <p>Copy an email address or jump straight to a member's Facebook, Instagram, or TikTok profile.</p>
        </div>
        <div class="panel clist" id="clist"></div>
      </section>
    </div>

    <div id="profileView" hidden></div>
  </main>

  <footer class="site">
    <div>Our Fantasy World &middot; BSTM 3A Group E-Portfolio</div>
    <div class="muted small">Pure HTML, CSS &amp; JavaScript · Hardcoded Guild Roster</div>
  </footer>

  <div id="overlay"></div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script src="js/portfolio.js"></script>
</body>
</html>