<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Our Fantasy World · Group E-Portfolio</title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700;900&family=Outfit:wght@300;400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="{{ asset('css/portfolio.css') }}">
</head>
<body>
  <canvas id="fx" aria-hidden="true"></canvas>

  @php
    $totalHobbies = collect($members)->sum(fn($m) => count($m['hobbies'] ?? []));
    $totalGallery = collect($members)->sum(fn($m) => count($m['gallery'] ?? []));
    $totalExps    = collect($members)->sum(fn($m) => count($m['exps'] ?? []));
  @endphp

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
      {{-- HERO --}}
      <section class="hero" id="home">
        <div class="hero-in">
          <div>
            <div class="eyebrow">Guild of {{ count($members) }} &middot; Class E-Portfolio</div>
            <h1>Our Fantasy World <em>Group E-Portfolio</em></h1>
            <p class="lede">
              Meet our guild members and explore their skills, experiences, hobbies, goals, and favorites.
            </p>
            <div class="hero-cta">
              <button class="btn" type="button" data-go="members">Enter Our World</button>
              <button class="btn ghost" type="button" data-go="about">About Our Guild</button>
            </div>
            <p class="welcome">
              Welcome, traveler. Select any member in the orbital ring or roster below to open their status window.
            </p>
          </div>

          <div class="orbit" aria-label="The members of the guild">
            <div class="ring" style="--count: {{ max(1, count($members)) }}">
              @foreach ($members as $i => $m)
                <a href="#member-{{ $i + 1 }}"
                   data-go="member-{{ $i + 1 }}"
                   style="--i: {{ $i }}; --h: {{ $m['hue'] ?? 200 }};"
                   aria-label="Open {{ $m['name'] }}">
                  <img data-avatar="{{ $i }}" src="{{ asset($m['avatar'] ?? '') }}" alt="{{ $m['name'] }}">
                  <span>{{ $m['nick'] }}</span>
                </a>
              @endforeach
            </div>
          </div>
        </div>
      </section>

      {{-- MEMBERS ROSTER --}}
      <section class="block" id="members">
        <div class="sec-head">
          <h2>Choose an Adventurer</h2>
          <p>Tap a card to inspect a full character profile.</p>
        </div>

        <div class="cards">
          @foreach ($members as $i => $m)
            <article class="mcard" style="--h: {{ $m['hue'] ?? 200 }}">
              <span class="rank">{{ $m['rank'] }}</span>
              <div class="avatar">
                <img data-avatar="{{ $i }}" src="{{ asset($m['avatar'] ?? '') }}" alt="Avatar of {{ $m['name'] }}">
              </div>
              <h3>{{ $m['name'] }}</h3>
              <div class="nick">“{{ $m['nick'] }}”</div>
              <div class="course">{{ $m['course'] }}</div>
              <div class="ftitle">{{ $m['title'] }}</div>
              <p class="intro">{{ $m['bio'] }}</p>
              <div class="mini">
                <div><b>{{ count($m['hobbies'] ?? []) }}</b>Hobbies</div>
                <div><b>{{ count($m['gallery'] ?? []) }}</b>Gallery</div>
                <div><b>{{ count($m['exps'] ?? []) }}</b>Quests</div>
              </div>
              <button class="btn" type="button" data-go="member-{{ $i + 1 }}">Explore Profile</button>
            </article>
          @endforeach
        </div>
      </section>

      {{-- ABOUT --}}
      <section class="block" id="about">
        <div class="sec-head">
          <h2>About Our Group</h2>
          <p>A shared space highlighting who we are beyond grades and résumé bullet points.</p>
        </div>

        <div class="stats">
          <div><b>{{ count($members) }}</b><span>Members</span></div>
          <div><b>{{ $totalHobbies }}</b><span>Hobbies</span></div>
          <div><b>{{ $totalGallery }}</b><span>Gallery Items</span></div>
          <div><b>{{ $totalExps }}</b><span>Experiences</span></div>
        </div>

        <div class="about-grid">
          <div class="panel feat"><h3>Identity</h3><p>Who we are, our roles, and the mottos we live by.</p></div>
          <div class="panel feat"><h3>Experiences</h3><p>Campus events, projects, trips, and milestones.</p></div>
          <div class="panel feat"><h3>Skills &amp; Growth</h3><p>Technical and creative skills we are levelling up.</p></div>
          <div class="panel feat"><h3>Dreams</h3><p>Career paths and goals we are working toward.</p></div>
        </div>
      </section>

      {{-- GALLERY --}}
      <section class="block" id="gallery">
        <div class="sec-head">
          <h2>Guild Gallery</h2>
          <p>Filter highlights by member and click any card to enlarge.</p>
        </div>

        <div class="chips" id="gchips">
          <button class="chip on" type="button" data-act="gfilter" data-f="all">All members</button>
          @foreach ($members as $i => $m)
            <button class="chip" type="button" data-act="gfilter" data-f="{{ $i }}">{{ $m['nick'] }}</button>
          @endforeach
        </div>

        <div class="masonry" id="ggrid">
          @foreach ($members as $mi => $m)
            @foreach ($m['gallery'] ?? [] as $gi => $item)
              <button class="tile"
                      type="button"
                      data-act="gopen"
                      data-mi="{{ $mi }}"
                      data-gi="{{ $gi }}">
                <img loading="lazy"
                     data-scene="{{ $mi }}-{{ $gi }}"
                     src="{{ asset($item['src'] ?? '') }}"
                     alt="{{ $item['caption'] }}">
                <span class="cap">{{ $item['caption'] }}<small>{{ $m['nick'] }}</small></span>
              </button>
            @endforeach
          @endforeach
        </div>
      </section>

      {{-- CONTACT --}}
      <section class="block" id="contact">
        <div class="sec-head">
          <h2>Contact the Guild</h2>
          <p>Reach out to any member directly.</p>
        </div>

        <div class="panel clist">
          @foreach ($members as $i => $m)
            <div class="crow" style="--h: {{ $m['hue'] ?? 200 }}">
              <img data-avatar="{{ $i }}" src="{{ asset($m['avatar'] ?? '') }}" alt="{{ $m['name'] }}">
              <div class="t">
                <b>{{ $m['name'] }}</b>
                <span>{{ $m['email'] }} &middot; {{ $m['social'] }}</span>
              </div>
              <button class="icon-btn" type="button" data-act="copy" data-t="{{ $m['email'] }}" aria-label="Copy email">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>
                </svg>
              </button>
              <button class="btn sm" type="button" data-go="member-{{ $i + 1 }}">Profile</button>
            </div>
          @endforeach
        </div>
      </section>
    </div>

    <div id="profileView" hidden></div>
  </main>

  <footer class="site">
    <div>Our Fantasy World &middot; Group E-Portfolio</div>
    <div class="muted small">Built with Laravel, HTML, CSS &amp; JavaScript</div>
  </footer>

  <div id="overlay"></div>
  <div class="toast" id="toast" role="status" aria-live="polite"></div>

  <script>
    window.GUILD_MEMBERS = @json($members);
    window.ASSET_BASE = "{{ asset('') }}";
  </script>
  <script src="{{ asset('js/portfolio.js') }}"></script>
</body>
</html>