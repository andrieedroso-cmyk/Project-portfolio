"use strict";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (v) =>
  String(v ?? "").replace(/[&<>"']/g, (c) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[c]));

function makeAvatar(name, hue) {
  const initials = name
    .replace(/[^A-Za-z\s]/g, "")
    .trim()
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase() || "G8";

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
    <defs>
      <radialGradient id="g" cx="50%" cy="35%" r="80%">
        <stop offset="0%" stop-color="hsl(${hue} 75% 38%)"/>
        <stop offset="100%" stop-color="hsl(${(hue + 35) % 360} 70% 10%)"/>
      </radialGradient>
    </defs>
    <rect width="200" height="200" fill="url(#g)"/>
    <circle cx="100" cy="100" r="78" fill="none" stroke="hsl(${hue} 100% 75%)" stroke-opacity="0.45" stroke-width="2"/>
    <text x="100" y="116" text-anchor="middle" font-family="Cinzel, serif" font-size="54" font-weight="700" fill="#fff">${esc(initials)}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

function makeScene(label, hue) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="hsl(${(hue + 220) % 360} 65% 10%)"/>
        <stop offset="65%" stop-color="hsl(${hue} 70% 28%)"/>
        <stop offset="100%" stop-color="hsl(${(hue + 30) % 360} 85% 50%)"/>
      </linearGradient>
    </defs>
    <rect width="800" height="600" fill="url(#sky)"/>
    <circle cx="620" cy="140" r="46" fill="hsl(${hue} 100% 90%)" opacity="0.85"/>
    <polygon points="0,600 180,320 360,460 560,270 800,450 800,600" fill="hsl(${hue} 55% 16%)"/>
    <text x="36" y="555" font-family="Outfit, sans-serif" font-size="22" fill="rgba(255,255,255,0.88)">${esc(label)}</text>
  </svg>`;
  return "data:image/svg+xml;utf8," + encodeURIComponent(svg);
}

/*
  Set each member's chosen `avatar` path (e.g. "./images/avatars/andrie.jpg"),
  each hobby/experience `photo`, and each member's `profDevPhotos` when ready.
*/
const RAW_MEMBERS = [
  {
    name: "John Andrie M. Edroso",
    nick: "Andrie",
    age: null,
    hometown: "Santa Lucia, Nabua, Camarines Sur",
    course: "BS in Tourism Management (BSTM) · 3rd Year, Section A",
    title: "Wayfarer of Santa Lucia",
    rank: "A-Rank Explorer",
    hue: 198,
    avatar: "images/members/andrie/andrie.jpg",
    motto: "Progress is better than perfection. Every experience is an opportunity to learn, grow, and become better.",
    bio: "I'm John Andrie M. Edroso, but most people call me Andrie. I'm from Santa Lucia, Nabua, Camarines Sur, and I'm currently a student working toward my goals in life. I am a college student who is still learning, growing, and discovering my strengths. I consider myself someone who is willing to learn new things, improve my skills, and adapt to different situations. I may not be perfect at everything, but I try my best to complete my responsibilities and learn from my experiences. I value spending time with my friends and family, and I enjoy activities that allow me to relax, have fun, and express myself.",
    email: "andrieedroso.gmail.com",
    phone: "09197262660",
    socials: [
      { label: "Facebook", url: "https://www.facebook.com/share/1K81TS21Pr/" },
      { label: "Instagram (@dr3y)", url: "https://www.instagram.com/dr3y" },
    ],
    personality: "Willing to learn new things, improve skills, adapt to different situations, and try my best on responsibilities while valuing friends and family.",
    strengths: ["Adaptability", "Willingness to Learn", "Responsibility", "Team Chat & Voice"],
    skills: [
      { n: "COD Mobile", l: 86 },
      { n: "Communication", l: 80 },
      { n: "Guest Service", l: 78 },
    ],
    interests: ["Call of Duty: Mobile", "Anime", "Social Media", "Friends & Family"],
    future: "Graduate from college, build a career in tourism and hospitality, and make family proud.",
    dailyComm: "Most of my daily communication happens online through messaging applications and social media. I usually communicate with my friends, classmates, and family through Messenger, where we share updates, discuss school activities, exchange ideas, and have casual conversations. I also use social media to stay connected with other people, explore different content, and express myself. When playing online games, I communicate and interact with other players through chats and voice communication. I believe online communication makes it easier to stay connected with others, but I also try to be respectful, responsible, and mindful of what I say and share online.",
    commPhotos: [
      { src: "images/members/andrie/3.jpg", caption: "Andrie — Facebook Profile" },
      { src: "images/members/andrie/4.jpg", caption: "Andrie — Messenger Chats" },
    ],
    profDev: "As a Tourism Management student, I want to develop my communication skills, confidence, teamwork, customer service, and ability to handle different situations. Through school activities, group projects, presentations, and research, I am gaining experiences that help prepare me for the tourism and hospitality industry. I also want to improve my language skills and learn more about professional behavior, cultural awareness, and providing quality service to future guests and customers.",
    profDevPhotos: [
      { src: "images/members/andrie/1.jpg", caption: "Andrie — BSTM 3A uniform & hospitality readiness" },
      { src: "images/members/andrie/2.jpg", caption: "Andrie — Professional development activity" },
    ],
    goals: {
      ambitions: "My goal is to graduate from college, build a successful career in the tourism and hospitality industry, and become someone my family can be proud of. I want to explore different opportunities, gain meaningful experiences, and continue improving myself both personally and professionally."
    },
    hobbiesParagraph: "My hobbies include playing mobile games, especially Call of Duty: Mobile, watching anime, browsing social media, and spending time with friends. I enjoy gaming because it allows me to relax, challenge myself, and connect with other people. I am also interested in exploring new things, improving my skills, and learning through different experiences.",
    hobbies: [
      {
        name: "Mobile Gaming (COD: Mobile)",
        desc: "Playing Call of Duty: Mobile to relax, challenge himself, and connect with players via chat and voice.",
        caption: "Battle Royale #1/31",
        photo: "images/members/andrie/hobby 1.jpg",
      },  
      {
        name: "Mobile Gaming (COD: Mobile)",
        caption: "Player Profile",
        photo: "images/members/andrie/hobby 2.jpg",
      },
      {
        name: "Anime & Social Media",
        desc: "Watching anime, browsing social media, and spending time with friends.",
        caption: "Anime & group squad moments",
        photo: "images/members/andrie/hobby 3.jpg",
      },
    ],
    exps: [
      {
        cat: "School Activity",
        title: "BSTM 3A Group & Class Work",
        date: "2025–2026",
        desc: "Collaborating on school activities, group projects, presentations, and research.",
        photo: "images/members/andrie/1.jpg",
        photoCaption: "BSTM 3A group photo",
      },
    ],
    gallery: [
      { caption: "Andrie — Character Portrait", src: "images/members/andrie/andrie.jpg" },
      { caption: "Facebook Profile — John Andrie Edroso", src: "images/members/andrie/3.jpg" },
      { caption: "Messenger Chats", src: "images/members/andrie/4.jpg" },
      { caption: "COD Mobile Player Profile (CC xDrey ACe)", src: "images/members/andrie/hobby 2.jpg" },
      { caption: "COD Mobile Battle Royale #1/31 Squad", src: "images/members/andrie/hobby 1.jpg" },
      { caption: "Anime Scene Capture", src: "images/members/andrie/hobby 3.jpg" },
      { caption: "Formal Group Photo", src: "images/members/andrie/2.jpg" },
      { caption: "Uniform & Vest Group Photo", src: "images/members/andrie/1.jpg" },
    ],
  },
  {
    name: "Filio Mark Christian T.",
    nick: "Makie",
    age: 21,
    hometown: "Camarines Sur",
    course: "BS in Tourism Management (BSTM) · 3rd Year, Section A",
    title: "Crimson Moon Artificer",
    rank: "A-Rank Creator",
    hue: 350,
    avatar: "images/members/Mark Christian/avatar.jpg",
    motto: "Continuously learn, improve yourself, and work hard for the future you want.",
    bio: "I am 21 years old, and my preferred name is Makie. I am someone who likes learning new things and trying different experiences. I consider myself a creative person, and I also care about my classmates and the people around me. I can be shy at first, especially when I am around people I do not know very well, but I become more comfortable once I get to know them. I also admit that sometimes I do silly or stupid things, but I see them as part of being myself and learning from my experiences. One of the things I really want to improve is my communication skills, especially when expressing myself to other people.",
    email: "mafilio@my.cspc.edu.ph",
    phone: "09955148968",
    socials: [
      { label: "Facebook", url: "https://www.facebook.com/share/1AEZsqVrqE/" },
      { label: "Instagram (@mc_makie)", url: "https://www.instagram.com/mc_makie?hvrq=ZWg0N2RqczB3eGd5" },
    ],
    personality: "Creative, caring, and shy at first with strangers, but comfortable and expressive once familiar with people.",
    strengths: ["Creativity", "Drawing", "Sports & Teamwork", "Care for Classmates"],
    skills: [
      { n: "Drawing & Art", l: 84 },
      { n: "Sports", l: 85 },
      { n: "Public Speaking", l: 65 },
    ],
    interests: ["Basketball", "Volleyball", "Boxing", "Anime", "Gaming", "Drawing"],
    future: "Graduate, build a stable career, learn about the marine industry toward becoming a seaman, and travel the world.",
    dailyComm: "I usually communicate with my cousins, family, and classmates through face-to-face conversations. When we are not together, I use my phone to communicate through text messages, calls, and social media. I use these platforms to stay connected, share updates, talk about schoolwork, and simply catch up with the people important to me. I try my best to communicate respectfully and understand other people before responding.",
    commPhotos: [
      { src: "images/members/Mark Christian/1.jpg", caption: "Makie — Facebook and Instagram" },
      { src: "images/members/Mark Christian/2.jpg", caption: "Makie — Staying connected" },
    ],
    profDev: "One of the main skills I want to improve is my communication, especially when speaking in front of other people. I sometimes feel nervous when I have to speak in front of a group, so I want to become more confident and comfortable when presenting or talking to an audience. I also want to learn more about the marine industry because I am interested in becoming a seaman in the future. I believe that improving my communication skills and gaining more knowledge will help me prepare for my future career.",
    profDevPhotos: [
      { src: "images/members/Mark Christian/6.jpg" },
      { src: "images/members/Mark Christian/7.jpg"},
    ],
    profDevPhotoCaption: "Makie — Presentation & future career readiness",
    goals: {
      ambitions: "My main goals are to graduate from college, find a good and stable job, and build a good future for myself. I also hope to have my own family someday, with a loving wife and a happy home. Another dream of mine is to travel around the world and experience different countries, cultures, and places. I believe that life is about continuously learning, improving yourself, and working hard for the future you want.",
    },
    hobbiesParagraph: "I enjoy different kinds of sports, especially basketball, volleyball, and boxing. Sports are a big part of my hobbies because I enjoy being active and having fun with other people. Aside from sports, I also like watching anime, playing games, and drawing. Drawing allows me to express my creativity, while playing games and watching anime are some of the ways I relax during my free time.",
    hobbies: [
      {
        name: "Sports (Basketball, Volleyball & Boxing)",
        desc: "Staying active, having fun with others, and playing team and combat sports.",
        caption: "Basketball court & team moments",
        photo: "images/members/Mark Christian/4.jpg",
      },
      {
        name: "Sports (Basketball, Volleyball & Boxing)",
        desc: "Staying active, having fun with others, and playing team and combat sports.",
        caption: "Basketball court & team moments",
        photo: "images/members/Mark Christian/5.jpg",
      },
      {
        name: "Drawing, Anime & Gaming",
        desc: "Expressing creativity through drawing and relaxing with anime and games.",
        caption: "Cat artwork",
        photo: "images/members/Mark Christian/3.jpg",
      },
    ],
    gallery: [
      { caption: "Makie — Crimson Moon Portrait", src: "images/members/Mark Christian/avatar.jpg" },
      { caption: "Facebook & Instagram (@mc_makie)", src: "images/members/Mark Christian/1.jpg" },
      { caption: "Cat Artwork", src: "images/members/Mark Christian/3.jpg" },
      { caption: "Team Trophy & Certificates", src: "images/members/Mark Christian/5.jpg" },
      { caption: "Basketball Court Huddle", src: "images/members/Mark Christian/4.jpg" },
      { caption: "Classroom Formal Selfie", src: "images/members/Mark Christian/7.jpg" },
      { caption: "Group Yard Selfie", src: "images/members/Mark Christian/6.jpg" },
    ],
  },
  {
    name: "Christian Juville A. Emperador",
    nick: "CJ",
    age: 20,
    hometown: "Laganac, Balatan, Camarines Sur",
    course: "BS in Tourism Management (BSTM) · 3rd Year, Section A",
    title: "Jack-of-All-Trades Chef",
    rank: "S-Rank Versatilist",
    hue: 26,
    avatar: "images/members/Christian Juville/avatar.jpg",
    motto: "Don't just swing - make every punch count.",
    bio: "I am Christian Juville A. Emperador, and people call me CJ. I am a 20-year-old student currently pursuing a Bachelor of Science in Tourism Management, I live in Laganac, Balatan, Camarines Sur. While it might not be immediately apparent to others, I am capable of handling a wide variety of tasks even those that are quite challenging. \nI have some knowledge of agriculture, various sports, general repairs, Construction, electrical work, mechanics, and music; above all, I have a passion for cooking. You could say I am a jack of all trades. \nI am the type of person who is easy to approach and talk to I am certainly not an introvert. I am quite talkative, which actually serves as one of my strengths as a tourism student.",
    email: "Emperadorcj30@gmail.com",
    phone: "09924499162",
    socials: [
      { label: "Facebook", url: "https://web.facebook.com/christian.juville.emperador.2025" },
      { label: "Instagram (@ur_sejii)", url: "https://www.instagram.com/ur_sejii?dmpr=MWZrdjZqejNkbWJ3eA==" },
      { label: "TikTok (@urssejii)", url: "https://www.tiktok.com/@urssejii?_r=1&_t=ZS-9Bpp7fDiQPC" },
    ],
    personality: "Approachable, talkative, energetic, and adaptable across practical and social tasks.",
    strengths: ["Cooking", "Music (Piano, Guitar, Singing)", "Practical Skills", "Approachability"],
    skills: [
      { n: "Cooking", l: 90 },
      { n: "Music & Instruments", l: 84 },
      { n: "General Repairs", l: 78 },
    ],
    interests: "Everyone possesses unique talents and interests that help shape who they are. For me, these include music, cooking, and exploring new places. I also enjoy playing the piano and the guitar. I find pleasure in cooking, riding my motorcycle, and traveling. These hobbies allow me to express my creativity and live a joyful life.\nSinging comes naturally to me; it is my way of keeping myself entertained, especially when I am at home with nothing to do.\nTo improve my singing, I play the piano and the guitar. These instruments help me understand rhythm, melody, and harmony. When I play them while singing, the music becomes richer and more complete.\nBeyond music, I also love to cook it is one of my favorite things to do at home. When I want to relax and clear my mind, I go for a ride on my motorcycle. The open road gives me a sense of freedom and focus, along with an exciting rush of adrenaline. Traveling by motorcycle opens my eyes to new cultures, new landscapes, and new experiences."["Cooking", "Motorcycle Riding", "Piano & Guitar", "Singing", "Travel"],
    future: "Become a successful tourism professional, explore new places, and create meaningful travel experiences.",
    dailyComm: `In my daily communications, I use a combination of gadgets and face-to-face interaction. I use my mobile phone and apps like Messenger, Instagram, and TikTok which includes features like "streaks" to stay in touch with friends, family, and classmates. My use of gadgets for communication has become essential, as I can only reach my parents through Messenger.`,
    commPhotos: [
      { src: "images/members/Christian Juville/1.jpg", caption: "CJ — Social media connection" },
      { src: "images/members/Christian Juville/2.jpg", caption: "CJ — Messenger and video calls" },
    ],
    profDev: "As a tourism student, classroom lessons form my foundation. The numerous seminars I have attended focused on various industry events have truly served as a catalyst for my growth as a tourism professional. Each conference whether centered on tourism, hospitality trends, or crisis management has bridged the gap between concepts found in textbooks and the realities of the actual industry. \nEvery seminar I attend represents far more than just a certificate; it reflects my dedication to professional growth and my adaptability within the tourism sector. These experiences have prepared me to transition from a classroom learner into a dynamic, proactive tourism professional capable of delivering exceptional experiences to guests.",
    
     profDevPhotos: [
      { src: "images/members/Christian Juville/4.jpg" },
      { src: "images/members/Christian Juville/5.jpg"},
    ],
    profDevPhotoCaption: "ReFTEx Certificate of Attendance (Legazpi City)",
    goals: {
      ambitions: `Life Goals:
              My goal is to become a successful professional in the tourism industry, explore various places, meet new people, and create meaningful experiences for others through travel and hospitality.
      Life Philosophy:
              I believe that life is a journey filled with opportunities and lessons. Much like traveling, every experience helps me grow, learn, and discover new things. I believe in working hard, maintaining a positive outlook, and making every journey worthwhile.`,
    },
    hobbiesParagraph: "Everyone possesses unique talents and interests that help shape who they are. For me, these include music, cooking, and exploring new places. I also enjoy playing the piano and the guitar. I find pleasure in cooking, riding my motorcycle, and traveling. These hobbies allow me to express my creativity and live a joyful life. \nSinging comes naturally to me; it is my way of keeping myself entertained, especially when I am at home with nothing to do. \nTo improve my singing, I play the piano and the guitar. These instruments help me understand rhythm, melody, and harmony. When I play them while singing, the music becomes richer and more complete.\nBeyond music, I also love to cook it is one of my favorite things to do at home. When I want to relax and clear my mind, I go for a ride on my motorcycle. The open road gives me a sense of freedom and focus, along with an exciting rush of adrenaline. Traveling by motorcycle opens my eyes to new cultures, new landscapes, and new experiences.",
    hobbies: [
      {
        name: "Motorcycle Rides & Travel",
        desc: "Riding on the open road and traveling to experience new landscapes and cultures.",
        caption: "Motorcycle ride with volcano view",
        photo: "images/members/Christian Juville/3.jpg",
      },
      {
        name: "Cooking & Music",
        desc: "Cooking at home and playing piano and guitar while singing to unwind.",
        caption: "Formal & creative showcase",
        photo: "  images/members/Christian Juville/6.png",
      },
    ],
    exps: [
      {
        cat: "Event",
        title: "6th Regional Food and Travel Expo (ReFTEx)",
        date: "Oct 2026",
        desc: "Attended Sustainable Food for Tourism lecture and demo at Albay Astrodome, Legazpi City.",
        photo: "./images/exp/cj-reftex.jpg",
        photoCaption: "ReFTEx Certificate of Attendance",
      },
    ],
    gallery: [
      { caption: "CJ — Character Portrait", src: "images/members/Christian Juville/avatar.jpg" },
      { caption: "CJ — Social Media & Messenger", src: "images/members/Christian Juville/1.jpg" },
      { caption: "CJ — Formal & Creative Showcase", src: "images/members/Christian Juville/2.jpg" },
      { caption: "CJ — Motorcycle Ride Overlook", src: "images/members/Christian Juville/3.jpg" },
      { caption: "CJ — Professional Development", src: "images/members/Christian Juville/4.jpg" },
      { caption: "CJ — ReFTEx Certificate", src: "images/members/Christian Juville/5.jpg" },
      { caption: "CJ — Music & Presentation", src: "images/members/Christian Juville/6.png" },
    ],
  },
  {
    name: "Jerick Roi Follosco Belen",
    nick: "Roi",
    age: 20,
    hometown: "San Miguel, Nabua, Camarines Sur",
    course: "BS in Tourism Management (BSTM) · 3rd Year, Section A",
    title: "Scout of the Open Horizon",
    rank: "S-Rank Wayfinder",
    hue: 145,
    avatar: "images/members/Jerick Roi/avatar.jpg",
    motto: "Every dream is possible when you are willing to work for it, make sacrifices, and keep moving forward.",
    bio: "Konnichiwa! I'm Jerick Roi F. Belen, and you can call me Roi. I am 20 years old, born on August 10, 2006. I live in San Miguel, Nabua, Camarines Sur. I am currently enrolled in the third year of the Tourism program at Camarines Sur Polytechnic College. I can say that I am a friendly, hardworking, and determined person who always tries to approach life with a positive mindset. I value respect, honesty, and kindness, and I enjoy building good relationships with the people around me. As a college student, I have learned to be responsible, adaptable, and open to new experiences, especially when facing challenges or unfamiliar situations. I enjoy learning and improving myself, while staying committed to the things I set my mind to. I am proud of the person I am becoming and continue to work toward my goals with patience, perseverance, and a positive outlook.",
    email: "jerbelen@my.cspc.edu.ph",
    phone: "09670337968",
    socials: [
      { label: "Facebook", url: "https://www.facebook.com/share/19mAvKR5ff/?mibextid=wwXIfr" },
      { label: "Instagram (@roifollosco.k)", url: "https://www.instagram.com/roifollosco.k?evlk=aXNxNzJrOWFsaHk3&utm_source=qr" },
    ],
    personality: "Friendly, hardworking, determined, respectful, and patient when facing new challenges.",
    strengths: ["Perseverance", "Teamwork", "Hospitality Service", "Strategy & Discipline"],
    skills: [
      { n: "F&B Service", l: 84 },
      { n: "Mobile Games & Strategy", l: 86 },
      { n: "Sports & Fitness", l: 82 },
    ],
    interests: ["Mobile Legends", "COD Mobile", "Clash of Clans", "Basketball", "Gym"],
    future: "Succeed in tourism and hospitality, provide for family, and work toward serving aboard a cruise ship.",
    dailyComm: "Digital platforms, particularly Facebook and Messenger, have become an important part of my everyday communication. They allow me to stay connected with my family, friends, and classmates through real-time conversations. I mainly use Messenger to share updates, make plans, and express my thoughts and reactions through messages, calls, and different forms of media.\nFacebook, meanwhile, gives me a wider space to interact and stay informed. I use it to read news, follow current trends, join discussions, and share or respond to posts and comments. I also use facebook to watch some reels and other trending videos. Through these platforms, I am able to keep in touch with people beyond my immediate circle and stay updated on what is happening around me.",
    commPhotos: [
      { src: "images/members/Jerick Roi/1.jpg", caption: "Roi — Messenger and calls" },
      { src: "images/members/Jerick Roi/2.jpg", caption: "Roi — Social media updates" },
    ],
    profDev: "As a tourism student, I continuously seek opportunities that help me improve my knowledge, skills, and confidence in preparation for my future career in the tourism and hospitality industry. Participating in seminars and events such as ReFTEX and Mayon Global has allowed me to gain insights into current industry practices, trends, and career opportunities. These experiences also gave me the chance to learn from professionals and understand the importance of good communication, professionalism, adaptability, and quality service in the tourism and hospitality field. Another valuable experience was participating in the Water Search and Rescue (WASAR) training conducted by the Philippine Coast Guard, which helped me appreciate the importance of safety, teamwork, discipline, and proper response during emergency situations.\nCurrently, I am also undergoing training for Food and Beverage Services NC II, where I am developing practical skills related to proper food and beverage service, customer interaction, and workplace practices. This training allows me to strengthen my abilities and gain knowledge that can be applied in hotels, restaurants, and other hospitality establishments. Through these seminars, training programs, and hands-on learning experiences, I continue to build a broader set of skills that can support my future career. These opportunities have taught me that professional growth goes beyond classroom learning and that every experience can help me become more prepared, confident, and capable as a future tourism and hospitality professional.",
    profDevPhotos: [
      { src: "images/members/Jerick Roi/7.jpg", caption: "Roi — Hospitality service training" },
      { src: "images/members/Jerick Roi/8.jpg", caption: "Roi — Seminar and professional development" },
    ],
    profDevPhotoCaption: "Seminars & training certificates (ReFTEx, Mayon Global & hospitality)",
    goals: {
      ambitions: " My goal in life is to become a successful person who can build a stable and meaningful future, not only for myself but also for my family, especially my parents. Before pursuing tourism, I dreamed of becoming a seaman or seafarer because I wanted to work at sea and build a good career. However, entering PMMA was difficult for me, while studying through USANT would require tuition that I knew could be a financial burden for my parents. Because of this, I decided to take a different path and pursue Tourism, knowing that it offers broad career opportunities and can still bring me closer to my dream of working and providing service aboard a cruise ship. I believe that changing my path does not mean giving up on my dreams; sometimes, it means finding another way to reach them.\nMy philosophy in life is “Every dream is possible when you are willing to work for it, make sacrifices, and keep moving forward.” I believe that success is not only about achieving personal goals but also about becoming someone who can give back to the people who supported me. My experiences have taught me to accept challenges, make practical decisions, and remain determined even when things do not go according to plan. I want to continue learning, improving myself, and taking every opportunity that can bring me closer to my goals. Someday, I hope to look back and know that all the sacrifices, struggles, and decisions I made were worth it because they helped me become successful and gave me the opportunity to provide a better life for my family.",
      career: "Build a strong career in tourism and hospitality, aiming toward cruise ship service.",
      dreams: "Provide a stable, better life for family and give back to parents for their sacrifices.",
    },
    hobbiesParagraph: "I have several talents and hobbies that allow me to express myself. One of my favorite hobbies is playing mobile games, particularly Mobile Legends, Call of Duty Mobile, and Clash of Clans. I enjoy playing these games during my free time because they allow me to relax, have fun, and sometimes connect with friends. In Mobile Legends and Call of Duty Mobile, I enjoy the challenge of improving my skills, developing strategies, and working together with other players to achieve victory. Meanwhile, Clash of Clans interests me because of its focus on building, planning, and managing my own village. Playing these games has also helped me develop patience, teamwork, decision-making, and strategic thinking. Aside from playing mobile games, I also enjoy playing basketball and going to the gym during my free time. Basketball allows me to stay active while enjoying time with friends and improving my coordination, teamwork, and confidence. I like the competitive side of the sport because it motivates me to challenge myself and continuously improve my skills. Going to the gym is another hobby that I enjoy because it helps me stay physically active and work toward becoming healthier and stronger. It also teaches me discipline and consistency, especially when it comes to following a workout routine. These activities are not only enjoyable for me but also help me maintain a balanced lifestyle and become more motivated in my daily life.",
    hobbies: [
      {
        name: "Mobile Legends, CODM & Clash of Clans",
        desc: "Playing team and strategy games to relax, plan base layouts, and build teamwork.",
        caption: "CODM Victory, Clash of Clans & MLBB",
        photo: "images/members/Jerick Roi/3.jpg",
      },
        {
        name: "Mobile Legends, CODM & Clash of Clans",
        desc: "Playing team and strategy games to relax, plan base layouts, and build teamwork.",
        caption: "CODM Victory, Clash of Clans & MLBB",
        photo: "images/members/Jerick Roi/4.jpg",
      },
      {
        name: "Basketball & Gym",
        desc: "Playing basketball with friends and following gym workouts for strength and discipline.",
        caption: "5th District Highway Grill court group",
        photo: "images/members/Jerick Roi/5.jpg",
      },
    ],
    exps: [
      {
        cat: "Achievement",
        title: "ReFTEx, Mayon Global, WASAR & FBS NC II",
        date: "2025–2026",
        desc: "Participated in ReFTEx and Mayon Global, PCG WASAR training, and Food and Beverage Services NC II.",
        photo: "./images/exp/roi-service.jpg",
        photoCaption: "Table service & hospitality training",
      },
    ],
    gallery: [
      { caption: "Roi — Scout Portrait", src: "images/members/Jerick Roi/avatar.jpg" },
      { caption: "Roi — Facebook & Messenger", src: "images/members/Jerick Roi/1.jpg" },
      { caption: "Roi — Social Media", src: "images/members/Jerick Roi/2.jpg" },
      { caption: "Roi — Mobile Games", src: "images/members/Jerick Roi/3.jpg" },
      { caption: "Roi — Team Games", src: "images/members/Jerick Roi/4.jpg" },
      { caption: "Roi — Basketball Group Photo", src: "images/members/Jerick Roi/5.jpg" },
      { caption: "Roi — Table Service Practice", src: "images/members/Jerick Roi/6.jpg" },
      { caption: "Roi — Training Records", src: "images/members/Jerick Roi/7.jpg" },
      { caption: "Roi — Seminar Highlights", src: "images/members/Jerick Roi/8.jpg" },
      { caption: "Roi — Group Activity", src: "images/members/Jerick Roi/9.jpg" },
    ],
  },
  {
    name: "Mark John T. Labid",
    nick: "MJ",
    age: null,
    hometown: "Camarines Sur",
    course: "BS in Tourism Management (BSTM) · 3rd Year, Section A · CSPC",
    title: "Vanguard of the Naval Reserve",
    rank: "S-Rank Sentinel",
    hue: 215,
    avatar: "images/members/Mark John/avatar.jpg",
    motto: "Walk by faith, not by sight.",
    bio: "I am a disciplined, high energy person who thrives on adrenaline pumping activities, outdoor adventures, and physical training. Alongside my studies as a Tourism student at CSPC, I proudly serve as part of the Naval Reserve Command Southern Luzon under the Philippine Navy. My background balances customer focused hospitality with military structure and accountability. Outside of school and training, heavy metal music is a huge part of my identity, as it fuels my focus, resilience, and drive every day.",
    email: "malabid@my.cspc.edu.ph",
    phone: "09935629352",
    socials: [
      { label: "Facebook", url: "https://www.facebook.com/share/1EPNaQd36Q/?mibextid=wwXIfr" },
      { label: "Instagram (@vore_495)", url: "https://www.instagram.com/vore_495" },
    ],
    personality: "Disciplined, high-energy, straightforward, respectful, and accountable.",
    strengths: ["Leadership & Discipline", "Combat & Physical Fitness", "Acoustic & Electric Guitar", "Coordination"],
    skills: [
      { n: "Physical & Combat Training", l: 92 },
      { n: "Leadership & Coordination", l: 86 },
      { n: "Guitar (Acoustic & Electric)", l: 80 },
    ],
    interests: ["Boxing", "Running", "Working Out", "Outdoor Adventures", "Heavy Metal Music"],
    future: "Build a career in global tourism and hospitality while serving with honor in the Philippine Navy Reserve.",
    dailyComm: "In person, I am approachable, straightforward, and respectful, adapting my tone depending on whether I am hanging out with friends, spending time with family, or coordinating with classmates. Online, I rely on messaging apps and social media to stay connected, share updates, and communicate clearly and promptly, especially when relaying official announcements or unit coordination for my naval reserve duties.",
    commPhotos: [
      { src: "images/members/Mark John/1.jpg", caption: "MJ — Team and unit coordination" },
      { src: "images/members/Mark John/2.jpg", caption: "MJ — Messaging and updates" },
    ],
    profDev: "Through my coursework in Tourism Management and my role in the Naval Reserve, I have developed strong skills in leadership, administrative coordination, public affairs communication, and hospitality operations. I have also gained hands on exposure to industry trends through tourism conferences and on site hospitality assessments. Moving forward, I want to further develop my cross cultural communication skills, such as improving my conversational Japanese, and earn additional certifications in hospitality management and emergency preparedness",
    profDevPhotos: [
      { src: "images/members/Mark John/6.jpg", caption: "MJ — Naval Reserve training" },
      { src: "images/members/Mark John/7.jpg", caption: "MJ — Professional readiness and discipline" },
    ],
    profDevPhotoCaption: "Naval Reserve & physical readiness training",
    goals: {
      ambitions: "My goal is to build a successful career in the global tourism and hospitality industry while continuing to serve with honor in the Philippine Navy Reserve. Personally, I also aim to keep pushing my physical and mental limits, such as completing long distance endurance runs.",
      career: "Succeed in global tourism and hospitality while serving in the Philippine Navy Reserve.",
      dreams: "Build cross-cultural communication skills and keep growing in service and endurance.",
    },
    hobbiesParagraph: "My hobbies include training in combat sports, specifically boxing, as well as running, working out, and going on outdoor physical adventures. For my talents, I play musical instruments, particularly acoustic and electric guitar.",
    hobbies: [
      {
        name: "Boxing, Running & Outdoor Adventures",
        desc: "Training in boxing, running, working out, and exploring rugged outdoor spots.",
        caption: "River rocks adventure",
        photo: "images/members/Mark John/3.jpg",
      },
      {
        name: "Combat & Gym Conditioning",
        desc: "Training with teammates in the gym and boxing ring.",
        caption: "Gym training session",
        photo: "images/members/Mark John/4.jpg",
      },
    ],
    exps: [
      {
        cat: "Achievement",
        title: "Naval Reserve & Athletics",
        date: "2025–2026",
        desc: "Active in Naval Reserve Command Southern Luzon duties, boxing, and track endurance training.",
        photo: "./images/exp/mj-track.jpg",
        photoCaption: "Track endurance run",
      },
    ],
    gallery: [
      { caption: "MJ — Armor Portrait", src: "images/members/Mark John/avatar.jpg" },
      { caption: "MJ — Social Media", src: "images/members/Mark John/1.jpg" },
      { caption: "MJ — Unit Coordination", src: "images/members/Mark John/2.jpg" },
      { caption: "MJ — River Adventure", src: "images/members/Mark John/3.jpg" },
      { caption: "MJ — Gym & Boxing Training", src: "images/members/Mark John/4.jpg" },
      { caption: "MJ — Boxing Ring Moment", src: "images/members/Mark John/5.jpg" },
      { caption: "MJ — Naval Reserve Gear", src: "images/members/Mark John/6.jpg" },
      { caption: "MJ — Track Run", src: "images/members/Mark John/7.jpg" },
    ],
  },
  {
    name: "Patricia Ann D. Bermal",
    nick: "Patricia",
    age: null,
    hometown: "Nabua, Camarines Sur",
    course: "BS in Tourism Management (BSTM) · 3rd Year, Section A",
    title: "Grace of the Crimson Blossom",
    rank: "A-Rank Diplomat",
    hue: 332,
    avatar: "images/members/Patricia Ann/avatar.jpg",
    motto: "Always be kind, keep learning, and never give up on your dreams.",
    bio: "I am Patricia Ann D. Bermal, a 3rd-year Tourism Management student. I am a friendly, approachable, and hardworking person who values respect and good communication. \nI grew up learning the importance of being responsible, disciplined, and kind to others. As a person, I am shy at first, but I become more open and cheerful once I get comfortable with people. My strengths are being patient, organized, and willing to learn new things, especially when it comes to working with different kinds of people.",
    email: "patbermal@my.cspc.edu.ph",
    phone: "09514284393",
    socials: [
      { label: "Facebook", url: "https://www.facebook.com/share/1E4LFGVQx2/?mibextid=wwXIfr" },
      { label: "Instagram (@patbrml)", url: "https://www.instagram.com/patbrml?avpt=MXJrN2NyOTlidmYxcA%3D%3D&utm_source=qr" },
    ],
    personality: "Friendly, approachable, patient, organized, and shy at first before opening up cheerfully.",
    strengths: ["Dancing", "People Communication", "Organization & Time Management", "MS Office & Canva"],
    skills: [
      { n: "Dancing & Expression", l: 86 },
      { n: "Customer Service", l: 84 },
      { n: "Organization & Canva", l: 82 },
    ],
    interests: ["Listening to Music", "Online Games", "Exploring New Places", "Trying New Foods", "Dancing"],
    future: "Graduate in Tourism Management and build a career helping people experience new places and cultures.",
    dailyComm: "I communicate differently depending on who I am talking to:\nWith Friends: I usually communicate through chats, calls, and memes. I enjoy keeping conversations light, fun, and honest.\nWith Family: I am respectful and open. I make sure to update them and listen to their advice.\nWith Classmates: I communicate clearly and politely, especially during group work and class activities. I make sure everyone understands the task.\nOnline: I am careful wi th my words and I try to be polite and responsible in every post, comment, and message.\n",
    commPhotos: [
      { src: "images/members/Patricia Ann/1.jpg", caption: "Patricia — Chats with friends" },
      { src: "images/members/Patricia Ann/2.jpg", caption: "Patricia — Group communication" },
    ],
    profDev: "As a Tourism Management student, I am continuously developing my skills in: Communication and Customer Service, Teamwork and Leadership, Time Management and Organization, Basic Computer Skills (MS Word, PowerPoint, Canva). \nI am eager to learn more about hotel and airline operations, tour guiding, event management, and marketing. I also aim to gain more experience through school activities, seminars, and on-the-job training to prepare myself for the tourism industry.",
    profDevPhotos: [
      { src: "images/members/Patricia Ann/6.jpg", caption: "Patricia — Studio and presentation readiness" },
      { src: "images/members/Patricia Ann/8.jpg", caption: "Patricia — Tourism group activity" },
    ],
    profDevPhotoCaption: "Patricia — Studio & tourism presentation readiness",
    goals: {
      ambitions: "To graduate with a degree in Tourism Management and build a successful career in the tourism and hospitality industry, where I can help people experience the beauty of different places and cultures.",
      career: "Graduate with a BSTM degree and build a career in tourism and hospitality.",
      dreams: "Help travelers experience different places and cultures while staying kind and persistent.",
    },
    hobbiesParagraph: "I enjoy exploring new places, listening to music, playing games, trying food, dancing, and meeting people. These hobbies help me express myself, connect with others, and gain confidence.",
    hobbies: [
      {
        name: "Exploring Places & Travel",
        desc: "Listening to music, playing online games, trying new foods, and exploring places.",
        caption: "DFA Legazpi City visit",
        photo: "images/members/Patricia Ann/3.jpg",
      },
      {
        name: "Dancing & Connecting",
        desc: "Expressing herself through dancing and enjoying conversations with people.",
        caption: "BSTM uniform group moment",
        photo: "images/members/Patricia Ann/4.jpg",
      },
      {
        name: "Playing Games",
        desc: "playing online games",
        caption: "Playing online games",
        photo: "images/members/Patricia Ann/5.jpg",
      },
    ],
    exps: [
      {
        cat: "Travel",
        title: "DFA Legazpi & BSTM Activities",
        date: "2025–2026",
        desc: "Passport/DFA Legazpi visit, studio session, and BSTM 3A group activities.",
        photo: "./images/exp/patricia-studio.jpg",
        photoCaption: "Studio session (Bermal P · Section 3A)",
      },
    ],
    gallery: [
      { caption: "Patricia — Blossom Portrait", src: "images/members/Patricia Ann/avatar.jpg" },
      { caption: "Patricia — Facebook & Instagram", src: "images/members/Patricia Ann/1.jpg" },
      { caption: "Patricia — Group Communication", src: "images/members/Patricia Ann/2.jpg" },
      { caption: "Patricia — DFA Legazpi City Visit", src: "images/members/Patricia Ann/3.jpg" },
      { caption: "Patricia — Studio Session", src: "images/members/Patricia Ann/4.jpg" },
      { caption: "Patricia — Playing Games", src: "images/members/Patricia Ann/5.jpg" },
      { caption: "Patricia — Presentation Ready", src: "images/members/Patricia Ann/6.jpg" },
      { caption: "Patricia — BSTM Activity", src: "images/members/Patricia Ann/7.jpg" },
      { caption: "Patricia — Tourism Group Photo", src: "images/members/Patricia Ann/8.jpg" },
    ],
  },
  {
    name: "Erica Mae Obero Rabije",
    nick: "Caii",
    age: 20,
    hometown: "Barangay Dolorosa, Nabua, Camarines Sur",
    course: "BS in Tourism Management (BSTM) · 3rd Year, Section A",
    title: "Voyager of the Azure Tide",
    rank: "A-Rank Navigator",
    hue: 172,
    avatar: "images/members/Erica Mae/avatar.jpg",
    motto: "Enjoy the journey, embrace every opportunity, and never stop growing because every experience has something valuable to teach.",
    bio: "I currently live in Barangay Dolorosa, Nabua, Camarines Sur. I would describe myself as a simple, friendly, and adventurous person. I am cheerful, funny, and talkative when I am with my close friends, but I can also be quiet and reserved around people I am not yet comfortable with. I enjoy exploring new places, trying different experiences, and learning new things. I consider myself adaptable, open-minded, and willing to face challenges that help me become a better version of myself. I believe that everyone has a unique personality and story, and my experiences help me understand myself better, appreciate the people around me, and become more confident in facing life's challenges.",
    email: "cae2554@gmail.com",
    phone: "09910187283",
    socials: [
      { label: "Facebook", url: "https://www.facebook.com/erica.mae.obero.rabije.2024" },
      { label: "Instagram (@k3r1caa)", url: "https://www.instagram.com/k3r1caa?cnvx=MXBxbmtydmQ0Z3F2" },
    ],
    personality: "Simple, friendly, adventurous, cheerful and funny with close friends, and quiet/reserved at first with strangers.",
    strengths: ["Adaptability", "Dancing & Cooking", "Open-Mindedness", "Thoughtful Communication"],
    skills: [
      { n: "Hospitality & Service", l: 84 },
      { n: "Dancing & Creativity", l: 82 },
      { n: "Cooking & Travel", l: 80 },
    ],
    interests: ["Videos & Movies", "Dancing", "Cooking", "Traveling"],
    future: "Graduate and become a cabin crew member on a cruise ship while providing a better future for family.",
    dailyComm: "In my daily life, I communicate with different people depending on the situation. With my close friends, I am cheerful, expressive, and comfortable sharing stories and jokes. With my family, I practice respect, honesty, and openness. Meanwhile, with my classmates, I try to be approachable, cooperative, and responsible. I also use messaging applications and social media to stay connected with others and share updates. Communication plays an important role in building strong relationships because it teaches me to listen, express my thoughts clearly, respect different opinions, and maintain meaningful connections with other people. The main technology I use for daily communication is my cellphone, which allows me to communicate with my family, friends, and classmates through messaging applications and social media. It also helps me stay connected, share information, and keep updated on important things. My cellphone makes communication easier and faster, but I always remind myself to use it wisely and responsibly.",
    commPhotos: [
      { src: "images/members/Erica Mae/1.jpg", caption: "Caii — Social conversations" },
      { src: "images/members/Erica Mae/2.jpg", caption: "Caii — Staying in touch" },
    ],
    profDev: "As a Tourism Management student, I am committed to continuously improving my communication, leadership, teamwork, and customer service skills. I also want to become more confident in public speaking and handling different situations, especially when interacting with people. I am interested in learning more about travel management, hospitality operations, and the cruise industry. I believe that education, experience, and determination will help me prepare for my future career. Personal and professional development is a continuous journey, and every lesson, experience, and challenge helps me improve my abilities and prepares me for future opportunities and responsibilities.",
    profDevPhotos: [
      { src: "images/members/Erica Mae/6.jpg", caption: "Caii — Hospitality and service practice" },
      { src: "images/members/Erica Mae/7.jpg", caption: "Caii — Tourism group development" },
    ],
    profDevPhotoCaption: "Caii — Hospitality & table service practice",
    goals: {
      ambitions: "Build confidence in public speaking and grow through every class, challenge, and experience.",
      career: "Graduate and work as a cabin crew member on a cruise ship.",
      dreams: "Travel across countries, discover cultures, and provide a better life for family.",
    },
    hobbiesParagraph: "My hobbies include watching videos and movies, dancing, cooking, and traveling. I enjoy watching different kinds of videos because they entertain me and help me relax during my free time. Dancing allows me to express myself, improve my confidence, and enjoy music. Cooking gives me the opportunity to explore different dishes, learn new recipes, and develop my creativity. I also love traveling because it allows me to explore new places, discover different cultures, meet new people, and experience exciting adventures. My hobbies allow me to express myself, discover new interests, and create meaningful experiences while helping me become more creative, confident, and open to new adventures.",
    hobbies: [
      {
        name: "Cooking & Videos",
        desc: "Watching videos and movies to relax and exploring dishes and recipes.",
        caption: "Cooking show & relaxing moments",
        photo: "images/members/Erica Mae/4.jpg",
      },
      {
        name: "Dancing & Traveling",
        desc: "Dancing to express herself and traveling with friends to explore new places.",
        caption: "Outdoor group walk",
        photo: "images/members/Erica Mae/5.jpg",
      },
    ],
    exps: [
      {
        cat: "School Activity",
        title: "BSTM Hospitality & Group Activities",
        date: "2025–2026",
        desc: "Participated in BSTM activities, napkin folding/service practice, and group outings.",
        photo: "./images/exp/caii-service.jpg",
        photoCaption: "Napkin folding & service practice",
      },
    ],
    gallery: [
      { caption: "Caii — Character Portrait", src: "images/members/Erica Mae/avatar.jpg" },
      { caption: "Caii — Facebook & Instagram", src: "images/members/Erica Mae/1.jpg" },
      { caption: "Caii — Staying Connected", src: "images/members/Erica Mae/2.jpg" },
      { caption: "Caii — Browsing & Relaxing", src: "images/members/Erica Mae/3.jpg" },
      { caption: "Caii — Cooking Show", src: "images/members/Erica Mae/4.jpg" },
      { caption: "Caii — Outdoor Group Walk", src: "images/members/Erica Mae/5.jpg" },
      { caption: "Caii — Hospitality Practice", src: "images/members/Erica Mae/6.jpg" },
      { caption: "Caii — Service Practice", src: "images/members/Erica Mae/7.jpg" },
    ],
  },
  {
    name: "Carl Justine R. Soliman",
    nick: "Carl / Tatin",
    age: null,
    hometown: "Bula, Camarines Sur",
    course: "BS in Tourism Management (BSTM) · 3rd Year, Section 3A · CSPC",
    title: "Envoy of Cultural Heritage",
    rank: "A-Rank Steward",
    hue: 245,
    avatar: "images/members/Carl Justine/avatar.jpg",
    motto: "Keep learning, keep growing, and never stop becoming a better version of yourself.",
    bio: "I am a Tourism Management student who considers myself responsible, approachable, hardworking, and willing to learn new things. I may be quiet at first, but I can communicate and work well with different people once I become comfortable. I value respect, teamwork, and personal growth. I also consider myself adaptable and determined, especially when facing challenges and responsibilities.",
    email: "casoliman@my.cspc.edu.ph",
    phone: "09603806418",
    socials: [
      { label: "Facebook", url: "https://www.facebook.com/share/1Lp3VxdqDC/" },
      { label: "Instagram (@its_cjslmn)", url: "https://www.instagram.com/its_cjslmn" },
    ],
    personality: "Responsible, approachable, hardworking, adaptable, determined, and considerate in communication.",
    strengths: ["Leadership & Representation", "Cultural Performances", "Customer Service", "Adaptability"],
    skills: [
      { n: "Event & Org Coordination", l: 86 },
      { n: "Customer Service", l: 84 },
      { n: "Cultural & Gastro Showcase", l: 85 },
    ],
    interests: ["Exploring Places & Cultures", "School & Org Events", "Communication", "Creativity"],
    future: "Become a successful tourism and hospitality professional while strengthening public speaking, tour guiding, and languages.",
    dailyComm: "I communicate with my friends, family, and classmates through face-to-face conversations and online platforms. I try to be respectful, understanding, and open when expressing my thoughts and opinions. When communicating online, I make sure to use appropriate words, consider other people's feelings, and avoid misunderstandings. I believe that good communication requires not only speaking but also listening and understanding others",
    commPhotos: [
      { src: "images/members/Carl Justine/1.jpg", caption: "Carl — Face-to-face communication" },
      { src: "images/members/Carl Justine/2.jpg", caption: "Carl — Online communication" },
    ],
    profDev: "As a Tourism Management student, I continuously work on improving my communication, leadership, teamwork, and customer service skills. Being an ATS 3rd Year Representative has helped me develop my sense of responsibility, coordination, and confidence in dealing with different people. I also have experience in work immersion at McDonald's Pili and participated in Sabre Training and tourism industry activities.",
    profDevPhotos: [
      { src: "images/members/Carl Justine/7.jpg", caption: "Carl — Tour and professional development" },
      { src: "images/members/Carl Justine/8.jpg", caption: "Carl — Cultural tourism showcase" },
    ],
    profDevPhotoCaption: "Gastro Tourism booth & cultural showcase",
    goals: {
      ambitions: ` My goal is to become a successful professional in the tourism and hospitality industry. I want to gain more knowledge, improve my abilities, explore opportunities, and build a career where I can apply everything I have learned. I believe that success does not happen overnight. It takes patience, hard work, consistency, and the courage to step outside your comfort zone.`,
      career: "Succeed as a tourism and hospitality professional applying training and leadership.",
      dreams: "Keep learning, step outside his comfort zone, and grow into a better version of himself",
    },
    hobbiesParagraph: "I enjoy learning new things, exploring different places, discovering different cultures, and spending time with the people important to me. I am also interested in activities that allow me to develop my communication, creativity, and interpersonal skills. I enjoy participating in school activities and organizational events where I can gain new experiences.",
    hobbies: [
      {
        name: "Cultural Events & Exploring",
        desc: "Joining school activities, cultural presentations, Gastro Tourism booths, and exploring new places.",
        caption: "Traditional cultural performance",
        photo: "images/members/Carl Justine/4.jpg",
      },
      {
        name: "Gastro Tourism Showcase",
        desc: "Presenting regional food and tourism displays with classmates.",
        caption: "Gastro Tourism booth",
        photo: "images/members/Carl Justine/5.jpg",
      },
    ],
    exps: [
      {
        cat: "School Activity",
        title: "ATS 3rd Year Rep, Sabre & McDonald's Pili Immersion",
        date: "2025–2026",
        desc: "ATS 3rd Year Representative, McDonald's Pili work immersion, Sabre Training, and Gastro Tourism showcase.",
        photo: "./images/exp/carl-tour.jpg",
        photoCaption: "Classmates & tour group",
      },
    ],
    gallery: [
      { caption: "Carl / Tatin — Portrait", src: "images/members/Carl Justine/avatar.jpg" },
      { caption: "Carl — Facebook & Instagram", src: "images/members/Carl Justine/1.jpg" },
      { caption: "Carl — Online Communication", src: "images/members/Carl Justine/2.jpg" },
      { caption: "Carl — Cultural Activity", src: "images/members/Carl Justine/3.jpg" },
      { caption: "Carl — Traditional Dance", src: "images/members/Carl Justine/4.jpg" },
      { caption: "Carl — Gastro Tourism Booth", src: "images/members/Carl Justine/5.jpg" },
      { caption: "Carl — Gymnasium Group Photo", src: "images/members/Carl Justine/6.jpg" },
      { caption: "Carl — Tour Group Photo", src: "images/members/Carl Justine/7.jpg" },
      { caption: "Carl — Cultural Showcase", src: "images/members/Carl Justine/8.jpg" },
    ],
  },
];

const MEMBERS = RAW_MEMBERS.map((m, idx) => {
  const fallbackAvatar = makeAvatar(m.name, m.hue);
  const avatarFolder = m.avatar
    ? m.avatar.replace(/\/[^/]+$/, "")
    : `images/members/${m.nick}`;
  return {
    ...m,
    idx,
    avatar: m.avatar || fallbackAvatar,
    fallbackAvatar,
    profDevPhoto: m.profDevPhoto || makeScene(`${m.nick} — Professional Development`, m.hue),
    profDevPhotos: (m.profDevPhotos && m.profDevPhotos.length
      ? m.profDevPhotos
      : [
          { src: m.profDevPhoto || `${avatarFolder}/1.jpg`, caption: m.profDevPhotoCaption || `${m.nick} — Professional Development` },
          { src: `${avatarFolder}/2.jpg`, caption: `${m.nick} — Professional Development activity` },
        ]
    ).map((photo, k) => ({
      ...photo,
      src: photo.src || makeScene(`${m.nick} — Professional Development ${k + 1}`, (m.hue + k * 28) % 360),
    })),
    commPhotos: (m.commPhotos && m.commPhotos.length
      ? m.commPhotos
      : [
          { src: `${avatarFolder}/1.jpg`, caption: `${m.nick} — Daily Communication` },
          { src: `${avatarFolder}/2.jpg`, caption: `${m.nick} — Staying in touch` },
        ]
    ).map((photo, k) => ({
      ...photo,
      src: photo.src || makeScene(`${m.nick} — Daily Communication ${k + 1}`, (m.hue + 70 + k * 28) % 360),
    })),
    hobbiesParagraph: m.hobbiesParagraph || (m.hobbies || [])
      .map((h) => h.desc)
      .filter(Boolean)
      .join(" "),
    hobbies: (m.hobbies || []).map((h, k) => ({
      ...h,
      photo: h.photo || makeScene(`${m.nick} — ${h.name}`, (m.hue + k * 28) % 360),
    })),
    exps: [],
    gallery: (m.gallery || []).map((g, k) => ({
      ...g,
      src: g.src || makeScene(`${m.nick} — ${g.caption}`, (m.hue + k * 24) % 360),
    })),
  };
});

let currentMember = 0;
let currentTab = "status";
let galleryFilter = "all";
let toastTimer = null;

function toast(msg) {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}

function renderOrbit() {
  $("#orbit").innerHTML = `<div class="ring">${MEMBERS.map((m, i) => `
    <a href="#member-${i + 1}" data-go="member-${i + 1}" style="--i:${i};--h:${m.hue}" aria-label="Open ${esc(m.name)}">
      <img src="${esc(m.avatar)}" alt="${esc(m.name)}" data-fallback="${esc(m.fallbackAvatar)}">
      <span>${esc(m.nick)}</span>
    </a>`).join("")}</div>`;
}

function renderCards() {
  $("#cards").innerHTML = MEMBERS.map((m, i) => `
    <article class="mcard" style="--h:${m.hue}">
      <span class="rank">${esc(m.rank)}</span>
      <div class="avatar"><img src="${esc(m.avatar)}" alt="Avatar of ${esc(m.name)}" data-fallback="${esc(m.fallbackAvatar)}"></div>
      <h3>${esc(m.name)}</h3>
      <div class="nick">“${esc(m.nick)}”</div>
      <div class="course">${esc(m.course)}</div>
      <div class="ftitle">${esc(m.title)}</div>
      <p class="intro">${esc(m.bio)}</p>
      <div class="mini">
        <div><b>${m.hobbies.length}</b>Hobbies</div>
        <div><b>${m.gallery.length}</b>Gallery</div>
      </div>
      <button class="btn" type="button" data-go="member-${i + 1}">Explore Profile</button>
    </article>`).join("");
}

function renderStats() {
  const hobbiesCount = MEMBERS.reduce((acc, m) => acc + m.hobbies.length, 0);
  const galleryCount = MEMBERS.reduce((acc, m) => acc + m.gallery.length, 0);
  $("#stats").innerHTML = [
    [MEMBERS.length, "Members"],
    [hobbiesCount, "Hobbies"],
    [galleryCount, "Gallery Items"],
  ].map(([n, label]) => `<div><b>${n}</b><span>${label}</span></div>`).join("");
}

function allGalleryItems() {
  const out = [];
  MEMBERS.forEach((m, mi) => {
    m.gallery.forEach((item, gi) => out.push({ ...item, gi, by: m.name, nick: m.nick, mi }));
  });
  return out;
}

function renderGallery() {
  $("#gchips").innerHTML =
    `<button class="chip${galleryFilter === "all" ? " on" : ""}" type="button" data-act="gfilter" data-f="all">All members</button>` +
    MEMBERS.map((m, i) => `
      <button class="chip${galleryFilter === String(i) ? " on" : ""}" type="button" data-act="gfilter" data-f="${i}">${esc(m.nick)}</button>`).join("");

  const items = allGalleryItems().filter((x) => galleryFilter === "all" || String(x.mi) === galleryFilter);
  $("#ggrid").innerHTML = items.map((item, idx) => `
    <button class="tile" type="button" data-act="gopen" data-k="${idx}">
      <img loading="eager" src="${esc(item.src)}" alt="${esc(item.caption)}">
      <span class="cap">${esc(item.caption)}<small>${esc(item.nick)}</small></span>
    </button>`).join("");
}

function renderContacts() {
  $("#clist").innerHTML = MEMBERS.map((m, i) => `
    <div class="crow" style="--h:${m.hue}">
      <img src="${esc(m.avatar)}" alt="${esc(m.name)}" data-fallback="${esc(m.fallbackAvatar)}">
      <div class="t">
        <b>${esc(m.name)} (${esc(m.nick)})</b>
        <span>${esc(m.email)}${m.phone ? " &middot; " + esc(m.phone) : ""}</span>
        <div class="social-links">
          ${(m.socials || []).map((s) => `
            <a class="chip" href="${esc(s.url)}" target="_blank" rel="noopener noreferrer">${esc(s.label)} &nearr;</a>`).join("")}
        </div>
      </div>
      <button class="icon-btn" type="button" data-act="copy" data-t="${esc(m.email)}" aria-label="Copy email">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>
        </svg>
      </button>
      <button class="btn sm" type="button" data-go="member-${i + 1}">Profile</button>
    </div>`).join("");
}

const TABS = [
  ["status", "Status Window"],
  ["about", "About Me"],
  ["hobbies", "Hobbies & Talents"],
  ["communication", "Daily Communication"],
  ["goals", "Goals & Philosophy"],
  ["profdev", "Professional Development"],
];

function openProfile(index) {
  currentMember = index;
  currentTab = "status";
  $("#siteView").hidden = true;
  $("#profileView").hidden = false;

  const m = MEMBERS[index];
  const prevIdx = (index + MEMBERS.length - 1) % MEMBERS.length;
  const nextIdx = (index + 1) % MEMBERS.length;

  $("#profileView").innerHTML = `
    <div class="pf" style="--h:${m.hue}">
      <div class="pf-nav">
        <div class="grp"><button class="btn ghost sm" type="button" data-go="members">&larr; All Members</button></div>
        <div class="grp">
          <button class="btn ghost sm" type="button" data-go="member-${prevIdx + 1}">&lsaquo; ${esc(MEMBERS[prevIdx].nick)}</button>
          <button class="btn ghost sm" type="button" data-go="member-${nextIdx + 1}">${esc(MEMBERS[nextIdx].nick)} &rsaquo;</button>
        </div>
      </div>

      <div class="panel pf-hero">
        <div class="avatar"><img src="${esc(m.avatar)}" alt="${esc(m.name)}" data-fallback="${esc(m.fallbackAvatar)}"></div>
        <div>
          <div class="tags">
            <span class="tag gold">${esc(m.title)}</span>
            <span class="tag">${esc(m.rank)}</span>
          </div>
          <h1>${esc(m.name)}</h1>
          <div class="muted">“${esc(m.nick)}” &middot; ${esc(m.course)}${m.age ? " &middot; Age " + esc(m.age) : ""}</div>
          <p class="motto">${esc(m.motto)}</p>
        </div>
      </div>

      <div class="tabs" role="tablist">
        ${TABS.map(([key, label]) => `
          <button class="tab${currentTab === key ? " on" : ""}" type="button" role="tab" data-act="tab" data-t="${key}">${label}</button>`).join("")}
      </div>

      <div id="tabBody"></div>
    </div>`;

  renderProfileTab();
  window.scrollTo({ top: 0, behavior: "instant" });
}

function renderProfileTab() {
  const m = MEMBERS[currentMember];
  $$(".tab", $("#profileView")).forEach((b) => b.classList.toggle("on", b.dataset.t === currentTab));

  const bar = (name, level) => `
    <div class="bar-row">
      <span>${esc(name)}</span>
      <div class="meter"><i style="width:${level}%"></i></div>
      <b>${level}</b>
    </div>`;

  const pills = (arr) => `<div class="pill-list">${(arr || []).map((x) => `<span class="pill">${esc(x)}</span>`).join("")}</div>`;

  const photoCard = (src, caption, byName) => `
    <button class="tab-photo-btn" type="button" data-act="plightbox" data-src="${esc(src)}" data-cap="${esc(caption)}" data-by="${esc(byName)}">
      <img src="${esc(src)}" alt="${esc(caption)}">
      <span class="tab-photo-cap">${esc(caption)}</span>
    </button>`;

  const views = {
    status: `
      <div class="grid2">
        <div class="win">
          <h3>Character Info</h3>
          <dl class="kv">
            <dt>Full Name</dt><dd>${esc(m.name)}</dd>
            <dt>Preferred</dt><dd>${esc(m.nick)}</dd>
            <dt>Hometown</dt><dd>${esc(m.hometown)}</dd>
            <dt>Course &amp; Year</dt><dd>${esc(m.course)}</dd>
            <dt>Email</dt><dd>${esc(m.email)}</dd>
            <dt>Contact No.</dt><dd>${esc(m.phone || "-")}</dd>
          </dl>
        </div>
        <div class="win">
          <h3>Core Skills</h3>
          ${(m.skills || []).map((s) => bar(s.n, s.l)).join("")}
        </div>
      </div>
      <div class="win" style="margin-top:1.1rem">
        <h3>Biography</h3>
        <p>${esc(m.bio)}</p>
      </div>`,
    about: `
      <div class="grid2">
        <div class="win"><h3>Personality</h3><p>${esc(m.personality)}</p></div>
        <div class="win"><h3>Strengths</h3>${pills(m.strengths)}</div>
        <div class="win"><h3>Interests</h3>${pills(m.interests)}</div>
        <div class="win" style="grid-column: 1 / -1"><h3>Future Direction</h3><p>${esc(m.future)}</p></div>
      </div>`,
    hobbies: `
      <div class="win hobbies-introduction" style="margin-bottom:1.1rem">
        <h3>Hobbies &amp; Talents</h3>
        <p>${esc(m.hobbiesParagraph)}</p>
      </div>
      <div class="grid2">
        ${(m.hobbies || []).map((h) => `
          <div class="win">
            <h3>${esc(h.name)}</h3>
            <p>${esc(h.desc)}</p>
            ${photoCard(h.photo, h.caption || h.name, m.name)}
          </div>`).join("")}
      </div>`,
    communication: `
      <div class="grid2">
        <div class="win">
          <h3>Daily Communication</h3>
          <p>${esc(m.dailyComm)}</p>
        </div>
        <div class="win">
          <h3>Communication Photos</h3>
          <div class="profdev-photo-grid">
            ${(m.commPhotos || []).map((photo) =>
              photoCard(photo.src, photo.caption || `${m.nick} — Daily Communication`, m.name)
            ).join("")}
          </div>
        </div>
      </div>`,
    goals: `
      <div class="grid2">
        <div class="win"><h3>Personal Ambitions</h3><p>${esc(m.goals?.ambitions)}</p></div>
      </div>`,
    profdev: `
      <div class="grid2">
        <div class="win">
          <h3>Professional Development</h3>
          <p>${esc(m.profDev)}</p>
        </div>
        <div class="win">
          <h3>Professional Development Photos</h3>
          <div class="profdev-photo-grid">
            ${(m.profDevPhotos || []).map((photo) =>
              photoCard(photo.src, photo.caption || `${m.nick} — Professional Development`, m.name)
            ).join("")}
          </div>
        </div>
      </div>`,
  };

  $("#tabBody").innerHTML = views[currentTab] || views.status;
}

function openLightbox(item) {
  const el = document.createElement("div");
  el.className = "lb";
  el.innerHTML = `
    <div class="lb-top">
      <span>${esc(item.by)}</span>
      <button class="icon-btn" type="button" id="lbClose" aria-label="Close">&times;</button>
    </div>
    <div class="lb-stage"><img src="${esc(item.src)}" alt="${esc(item.caption)}"></div>
    <div class="lb-foot">${esc(item.caption)}</div>`;
  el.addEventListener("click", (e) => {
    if (e.target === el || e.target.closest("#lbClose")) el.remove();
  });
  $("#overlay").appendChild(el);
}

function go(target) {
  $("#navlinks").classList.remove("open");
  $("#burger").setAttribute("aria-expanded", "false");
  if (location.hash === "#" + target) route();
  else location.hash = target;
}

function route() {
  const hash = location.hash.slice(1) || "home";
  const match = /^member-([1-8])$/.exec(hash);
  if (match) return openProfile(+match[1] - 1);

  $("#profileView").hidden = true;
  $("#siteView").hidden = false;
  const sectionId = ["home", "members", "about", "gallery", "contact"].includes(hash) ? hash : "home";
  $$("#navlinks a").forEach((a) => a.classList.toggle("on", a.dataset.go === sectionId));
  const el = document.getElementById(sectionId);
  if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.addEventListener("error", (e) => {
  const img = e.target;
  if (img.tagName === "IMG" && img.dataset.fallback && img.src !== img.dataset.fallback) {
    img.src = img.dataset.fallback;
  }
}, true);

document.addEventListener("click", async (e) => {
  const goBtn = e.target.closest("[data-go]");
  if (goBtn) {
    e.preventDefault();
    return go(goBtn.dataset.go);
  }
  const actBtn = e.target.closest("[data-act]");
  if (!actBtn) return;

  const act = actBtn.dataset.act;
  if (act === "tab") {
    currentTab = actBtn.dataset.t;
    renderProfileTab();
  } else if (act === "gfilter") {
    galleryFilter = actBtn.dataset.f;
    renderGallery();
  } else if (act === "gopen") {
    const items = allGalleryItems().filter((x) => galleryFilter === "all" || String(x.mi) === galleryFilter);
    const chosen = items[+actBtn.dataset.k];
    if (chosen) openLightbox(chosen);
  } else if (act === "plightbox") {
    openLightbox({
      src: actBtn.dataset.src,
      caption: actBtn.dataset.cap,
      by: actBtn.dataset.by,
    });
  } else if (act === "copy") {
    try {
      await navigator.clipboard.writeText(actBtn.dataset.t);
      toast("Copied: " + actBtn.dataset.t);
    } catch {
      toast(actBtn.dataset.t);
    }
  }
});

$("#burger").addEventListener("click", () => {
  const open = $("#navlinks").classList.toggle("open");
  $("#burger").setAttribute("aria-expanded", String(open));
});

window.addEventListener("hashchange", route);

(() => {
  const canvas = $("#fx");
  const ctx = canvas.getContext("2d");
  let stars = [];
  const resize = () => {
    canvas.width = innerWidth;
    canvas.height = innerHeight;
    stars = Array.from({ length: Math.min(70, Math.floor(innerWidth / 18)) }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.6 + 0.5,
      v: Math.random() * 0.25 + 0.08,
    }));
  };
  const tick = () => {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.fillStyle = "rgba(160, 225, 255, 0.55)";
    for (const s of stars) {
      s.y -= s.v;
      if (s.y < 0) s.y = canvas.height;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    }
    requestAnimationFrame(tick);
  };
  resize();
  addEventListener("resize", resize);
  tick();
})();

renderOrbit();
renderCards();
renderStats();
renderGallery();
renderContacts();
route();