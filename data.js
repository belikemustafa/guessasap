/* ==========================================================================
   GuessASAP — Curated Dataset (52 Famous People × 10 Progressive Clues)
   Order of clues:
   1. Gender  2. Age  3. Height  4. Profession  5. Origin
   6. Active Era  7. Major Milestone  8. Signature Work
   9. Distinctive Fact  10. Final Clue
   ========================================================================== */

window.GUESSASAP_DATA = {
  CLUE_LABELS: [
    'Gender',
    'Age',
    'Height',
    'Profession',
    'Origin',
    'Active Era',
    'Major Milestone',
    'Signature Work',
    'Distinctive Fact',
    'Final Clue'
  ],

  CATEGORIES: [
    { id: 'all', label: 'All Categories' },
    { id: 'Actor', label: 'Actors' },
    { id: 'Footballer', label: 'Footballers' },
    { id: 'Billionaire', label: 'Billionaires' },
    { id: 'History', label: 'History' },
    { id: 'Celebrity', label: 'Celebrities' }
  ],

  PEOPLE: [
    // --- ACTORS ---
    {
      name: 'Leonardo DiCaprio',
      category: 'Actor',
      aliases: ['leonardo dicaprio', 'dicaprio', 'leo dicaprio', 'leonardo di caprio'],
      summary: 'Academy Award-winning American actor and environmentalist celebrated for iconic roles across four decades.',
      clues: [
        'Male',
        '52 years old',
        '1.83 m (6\'0")',
        'Actor & Film Producer',
        'American (Los Angeles, California)',
        '1989 – Present',
        'Won the Academy Award for Best Actor for The Revenant',
        'Starred in Titanic, Inception, and The Wolf of Wall Street',
        'Frequent Martin Scorsese collaborator and prominent climate activist',
        'Played Jack Dawson and Jordan Belfort (Initials: L. D.)'
      ]
    },
    {
      name: 'Meryl Streep',
      category: 'Actor',
      aliases: ['meryl streep', 'streep'],
      summary: 'Three-time Oscar winner holding the all-time record for the most Academy Award acting nominations.',
      clues: [
        'Female',
        '77 years old',
        '1.68 m (5\'6")',
        'Actress',
        'American (Summit, New Jersey)',
        '1971 – Present',
        'Holds the record for the most Oscar acting nominations (21), with 3 wins',
        'Starred in Sophie\'s Choice, The Devil Wears Prada, and The Iron Lady',
        'Renowned for mastering dozens of accents and dialects across her roles',
        'Portrayed Miranda Priestly and Margaret Thatcher (Initials: M. S.)'
      ]
    },
    {
      name: 'Tom Hanks',
      category: 'Actor',
      aliases: ['tom hanks', 'thomas hanks', 'hanks'],
      summary: 'Beloved two-time Oscar-winning American actor and filmmaker.',
      clues: [
        'Male',
        '70 years old',
        '1.83 m (6\'0")',
        'Actor & Filmmaker',
        'American (Concord, California)',
        '1977 – Present',
        'Won back-to-back Best Actor Academy Awards in 1994 and 1995',
        'Starred in Forrest Gump, Saving Private Ryan, and Cast Away',
        'Voiced Sheriff Woody in Toy Story and collects vintage typewriters',
        'Delivered the famous line "Life is like a box of chocolates" (Initials: T. H.)'
      ]
    },
    {
      name: 'Scarlett Johansson',
      category: 'Actor',
      aliases: ['scarlett johansson', 'scarlet johansson', 'johansson', 'scarjo'],
      summary: 'One of the highest-grossing box office actors in film history.',
      clues: [
        'Female',
        '42 years old',
        '1.60 m (5\'3")',
        'Actress & Singer',
        'American (New York City)',
        '1994 – Present',
        'One of the highest-grossing box office stars in cinema history',
        'Starred in Lost in Translation, Marriage Story, and the Avengers series',
        'Earned two Academy Award nominations in the very same year (2020)',
        'Played Natasha Romanoff / Black Widow in the MCU (Initials: S. J.)'
      ]
    },
    {
      name: 'Shah Rukh Khan',
      category: 'Actor',
      aliases: ['shah rukh khan', 'shahrukh khan', 'srk'],
      summary: 'Global Indian cinema icon widely known as the "King of Bollywood."',
      clues: [
        'Male',
        '61 years old',
        '1.73 m (5\'8")',
        'Actor & Film Producer',
        'Indian (New Delhi)',
        '1988 – Present',
        'Appeared in over 100 films and won 14 Filmfare Awards',
        'Starred in Dilwale Dulhania Le Jayenge, My Name Is Khan, and Jawan',
        'Co-owns the IPL cricket team Kolkata Knight Riders and Red Chillies Entertainment',
        'Known worldwide as the "King of Bollywood" or "SRK" (Initials: S. R. K.)'
      ]
    },
    {
      name: 'Keanu Reeves',
      category: 'Actor',
      aliases: ['keanu reeves', 'keanu', 'reeves'],
      summary: 'Canadian actor behind two of modern cinema\'s most iconic action franchises.',
      clues: [
        'Male',
        '62 years old',
        '1.86 m (6\'1")',
        'Actor & Musician',
        'Canadian (Born in Beirut, Lebanon)',
        '1984 – Present',
        'Anchored two iconic multi-billion-dollar action film franchises',
        'Starred in The Matrix trilogy, Speed, and the John Wick series',
        'Co-founded ARCH Motorcycle and plays bass guitar in the band Dogstar',
        'Played Neo and a retired hitman avenging his puppy (Initials: K. R.)'
      ]
    },
    {
      name: 'Robert Downey Jr.',
      category: 'Actor',
      aliases: ['robert downey jr', 'robert downey', 'robert downey junior', 'rdj'],
      summary: 'Oscar-winning actor who launched the Marvel Cinematic Universe as Tony Stark.',
      clues: [
        'Male',
        '61 years old',
        '1.74 m (5\'8.5")',
        'Actor & Producer',
        'American (New York City)',
        '1970 – Present',
        'Won the Academy Award for Best Supporting Actor for Oppenheimer',
        'Starred in Chaplin, Sherlock Holmes, and Iron Man',
        'Launched the Marvel Cinematic Universe in 2008 in a historic career comeback',
        'Famous for playing billionaire genius Tony Stark (Initials: R. D. J.)'
      ]
    },
    {
      name: 'Cillian Murphy',
      category: 'Actor',
      aliases: ['cillian murphy', 'murphy'],
      summary: 'Irish Academy Award-winning actor known for Oppenheimer and Peaky Blinders.',
      clues: [
        'Male',
        '50 years old',
        '1.72 m (5\'7.5")',
        'Actor',
        'Irish (County Cork, Ireland)',
        '1996 – Present',
        'First Irish-born performer to win the Academy Award for Best Actor',
        'Starred in 28 Days Later, Peaky Blinders, and Oppenheimer',
        'Appeared in six feature films directed by Christopher Nolan',
        'Portrayed gangster Tommy Shelby and J. Robert Oppenheimer (Initials: C. M.)'
      ]
    },
    {
      name: 'Zendaya',
      category: 'Actor',
      aliases: ['zendaya', 'zendaya coleman'],
      summary: 'Two-time Emmy-winning actress, singer, and global fashion figure.',
      clues: [
        'Female',
        '30 years old',
        '1.78 m (5\'10")',
        'Actress & Singer',
        'American (Oakland, California)',
        '2009 – Present',
        'Youngest two-time Primetime Emmy winner for Lead Actress in a Drama',
        'Starred in Euphoria, Dune, Challengers, and the Spider-Man trilogy',
        'Began on Disney Channel\'s Shake It Up before becoming a red-carpet icon',
        'Known professionally by her single first name; plays Chani and MJ (Initial: Z.)'
      ]
    },
    {
      name: 'Morgan Freeman',
      category: 'Actor',
      aliases: ['morgan freeman', 'freeman'],
      summary: 'Acclaimed American actor and narrator with one of cinema\'s most recognizable voices.',
      clues: [
        'Male',
        '89 years old',
        '1.88 m (6\'2")',
        'Actor, Director & Narrator',
        'American (Memphis, Tennessee)',
        '1964 – Present',
        'Won the Academy Award for Best Supporting Actor for Million Dollar Baby',
        'Starred in The Shawshank Redemption, Se7en, and The Dark Knight trilogy',
        'Celebrated for one of the most distinctive, resonant voices in film history',
        'Played Red in Shawshank and Lucius Fox alongside Batman (Initials: M. F.)'
      ]
    },

    // --- FOOTBALLERS ---
    {
      name: 'Lionel Messi',
      category: 'Footballer',
      aliases: ['lionel messi', 'messi', 'leo messi', 'lionel andres messi'],
      summary: 'Argentine football icon, 2022 World Cup champion, and record 8-time Ballon d\'Or winner.',
      clues: [
        'Male',
        '39 years old',
        '1.70 m (5\'7")',
        'Professional Footballer',
        'Argentine (Rosario, Argentina)',
        '2004 – Present',
        'Record 8-time Ballon d\'Or winner and 2022 FIFA World Cup champion',
        'Spent 21 years at FC Barcelona before playing for PSG and Inter Miami',
        'All-time top scorer in La Liga history, famed for left-footed dribbling',
        'Iconic No. 10 nicknamed "La Pulga" (The Flea) (Initials: L. M.)'
      ]
    },
    {
      name: 'Cristiano Ronaldo',
      category: 'Footballer',
      aliases: ['cristiano ronaldo', 'ronaldo', 'cr7', 'cristiano'],
      summary: 'Portuguese superstar, 5-time Ballon d\'Or winner, and men\'s football\'s all-time top scorer.',
      clues: [
        'Male',
        '41 years old',
        '1.87 m (6\'1.5")',
        'Professional Footballer',
        'Portuguese (Funchal, Madeira)',
        '2002 – Present',
        '5-time Ballon d\'Or winner and all-time men\'s top goalscorer in football',
        'Starred for Manchester United, Real Madrid, Juventus, and Al-Nassr',
        'Most-followed person on Instagram and 5-time UEFA Champions League winner',
        'Iconic No. 7 known as "CR7" and for his "Siuuu" celebration (Initials: C. R.)'
      ]
    },
    {
      name: 'Pelé',
      category: 'Footballer',
      aliases: ['pele', 'edson arantes do nascimento'],
      summary: 'Brazilian legend and the only footballer in history to win three FIFA World Cups.',
      clues: [
        'Male',
        'Lived 82 years (1940 – 2022)',
        '1.73 m (5\'8")',
        'Professional Footballer',
        'Brazilian (Minas Gerais, Brazil)',
        '1956 – 1977',
        'The only player in history to win three FIFA World Cups (1958, 1962, 1970)',
        'Spent most of his career at Santos FC before joining the New York Cosmos',
        'Born Edson Arantes do Nascimento; popularized "The Beautiful Game"',
        'Known globally by one name and titled "O Rei" (The King) (Initial: P.)'
      ]
    },
    {
      name: 'Diego Maradona',
      category: 'Footballer',
      aliases: ['diego maradona', 'maradona', 'diego armando maradona'],
      summary: 'Argentine midfield genius who led Argentina to glory at the 1986 World Cup.',
      clues: [
        'Male',
        'Lived 60 years (1960 – 2020)',
        '1.65 m (5\'5")',
        'Footballer & Manager',
        'Argentine (Buenos Aires, Argentina)',
        '1976 – 1997',
        'Captained Argentina to victory at the 1986 FIFA World Cup',
        'Became a club legend at Napoli, winning their first two Serie A titles',
        'Scored both the "Hand of God" and "Goal of the Century" in one match',
        'Legendary Argentine No. 10 nicknamed "El Pibe de Oro" (Initials: D. M.)'
      ]
    },
    {
      name: 'Kylian Mbappé',
      category: 'Footballer',
      aliases: ['kylian mbappe', 'mbappe', 'kylian'],
      summary: 'Blistering French forward, 2018 World Cup winner, and Real Madrid star.',
      clues: [
        'Male',
        '27 years old',
        '1.78 m (5\'10")',
        'Professional Footballer',
        'French (Paris / Bondy, France)',
        '2015 – Present',
        'Won the 2018 World Cup at age 19 and scored a hat-trick in the 2022 Final',
        'Rose to stardom at Monaco and PSG before signing with Real Madrid',
        'All-time top scorer for Paris Saint-Germain with electric sprinting pace',
        'France national team captain famed for his crossed-arms celebration (Initials: K. M.)'
      ]
    },
    {
      name: 'Zinedine Zidane',
      category: 'Footballer',
      aliases: ['zinedine zidane', 'zidane', 'zizou'],
      summary: 'French midfield maestro and three-time consecutive Champions League-winning manager.',
      clues: [
        'Male',
        '54 years old',
        '1.85 m (6\'1")',
        'Footballer & Football Manager',
        'French (Marseille, France)',
        '1989 – 2006 (Player), 2014 – 2021 (Manager)',
        'Won the 1998 World Cup, 1998 Ballon d\'Or, and 3 straight Champions Leagues as coach',
        'Played for Juventus and Real Madrid, scoring a legendary 2002 UCL Final volley',
        'Ended his playing career with a dramatic red card in the 2006 World Cup Final',
        'Elegant French playmaker nicknamed "Zizou" (Initials: Z. Z.)'
      ]
    },
    {
      name: 'David Beckham',
      category: 'Footballer',
      aliases: ['david beckham', 'beckham'],
      summary: 'English free-kick specialist, cultural icon, and Inter Miami CF co-owner.',
      clues: [
        'Male',
        '51 years old',
        '1.83 m (6\'0")',
        'Footballer & Club Co-Owner',
        'English (London, England)',
        '1992 – 2013',
        'First English player to win league titles in four different countries',
        'Starred for Manchester United\'s "Class of \'92", Real Madrid, and LA Galaxy',
        'Co-owner of Inter Miami CF and married to former Spice Girl Victoria Adams',
        'Famed for curving free kicks — inspired "Bend It Like..." (Initials: D. B.)'
      ]
    },
    {
      name: 'Erling Haaland',
      category: 'Footballer',
      aliases: ['erling haaland', 'haaland', 'erling braut haaland'],
      summary: 'Prolific Norwegian striker who shattered the Premier League single-season scoring record.',
      clues: [
        'Male',
        '26 years old',
        '1.95 m (6\'5")',
        'Professional Footballer',
        'Norwegian (Born in Leeds, England)',
        '2016 – Present',
        'Set the single-season Premier League record with 36 goals in 2022–23',
        'Played for Red Bull Salzburg and Borussia Dortmund before Manchester City',
        'Son of former footballer Alf-Inge and renowned for clinical finishing',
        'Towering blond goal-machine nicknamed the "Cyborg" (Initials: E. H.)'
      ]
    },
    {
      name: 'Neymar Jr.',
      category: 'Footballer',
      aliases: ['neymar', 'neymar jr', 'neymar junior'],
      summary: 'Brazilian attacking star and Brazil\'s all-time leading men\'s international goalscorer.',
      clues: [
        'Male',
        '34 years old',
        '1.75 m (5\'9")',
        'Professional Footballer',
        'Brazilian (São Paulo, Brazil)',
        '2009 – Present',
        'Brazil\'s all-time top men\'s scorer and 2016 Olympic gold medalist',
        'Formed the "MSN" trio at FC Barcelona before a world-record €222M move to PSG',
        'Celebrated for dazzling street-style skills, rainbow flicks, and flair',
        'Brazilian forward known globally by his first name (Initials: N. J.)'
      ]
    },
    {
      name: 'Ronaldinho',
      category: 'Footballer',
      aliases: ['ronaldinho', 'ronaldinho gaucho'],
      summary: 'Joyful Brazilian magician who won the 2002 World Cup and 2005 Ballon d\'Or.',
      clues: [
        'Male',
        '46 years old',
        '1.82 m (5\'11.5")',
        'Former Professional Footballer',
        'Brazilian (Porto Alegre, Brazil)',
        '1998 – 2015',
        'Won the 2002 FIFA World Cup, 2005 Ballon d\'Or, and 2006 Champions League',
        'Dazzled fans at Paris Saint-Germain, FC Barcelona, and AC Milan',
        'Earned a standing ovation from rival Real Madrid fans at the Bernabéu in 2005',
        'Always-smiling magician famous for no-look passes and the elastico (Initial: R.)'
      ]
    },

    // --- BILLIONAIRES ---
    {
      name: 'Elon Musk',
      category: 'Billionaire',
      aliases: ['elon musk', 'musk', 'elon'],
      summary: 'Tech billionaire leading Tesla, SpaceX, xAI, and X.',
      clues: [
        'Male',
        '55 years old',
        '1.88 m (6\'2")',
        'Tech Entrepreneur & Business Magnate',
        'South African-born (Pretoria; US & Canadian citizen)',
        '1995 – Present',
        'Pioneered private reusable orbital rockets and mass-market electric cars',
        'CEO of Tesla and SpaceX; owner of X (formerly Twitter) and founder of xAI',
        'Early co-founder of Zip2 and X.com, which merged into PayPal',
        'Champions colonizing Mars with Starship rockets (Initials: E. M.)'
      ]
    },
    {
      name: 'Jeff Bezos',
      category: 'Billionaire',
      aliases: ['jeff bezos', 'bezos', 'jeffrey bezos'],
      summary: 'Founder of Amazon and aerospace company Blue Origin.',
      clues: [
        'Male',
        '62 years old',
        '1.71 m (5\'7")',
        'Business Magnate & Aerospace Founder',
        'American (Albuquerque, New Mexico)',
        '1994 – Present',
        'Grew a 1994 garage online bookstore into a global retail and cloud empire',
        'Founder and executive chairman of Amazon; founder of Blue Origin',
        'Bought The Washington Post in 2013 and flew to space in 2021',
        'Built the e-commerce giant named after a South American river (Initials: J. B.)'
      ]
    },
    {
      name: 'Bill Gates',
      category: 'Billionaire',
      aliases: ['bill gates', 'gates', 'william gates'],
      summary: 'Co-founder of Microsoft and global health philanthropist.',
      clues: [
        'Male',
        '71 years old',
        '1.77 m (5\'9.5")',
        'Software Pioneer, Billionaire & Philanthropist',
        'American (Seattle, Washington)',
        '1975 – Present',
        'Helped spark the PC revolution and topped Forbes\' richest list for 18 years',
        'Co-founded Microsoft with Paul Allen and built the Windows ecosystem',
        'Left Harvard early and went on to create one of the world\'s largest foundations',
        'Microsoft co-founder behind the Gates Foundation (Initials: B. G.)'
      ]
    },
    {
      name: 'Warren Buffett',
      category: 'Billionaire',
      aliases: ['warren buffett', 'warren buffet', 'buffett', 'buffet'],
      summary: 'Legendary value investor and longtime leader of Berkshire Hathaway.',
      clues: [
        'Male',
        '96 years old',
        '1.78 m (5\'10")',
        'Investor & Business Magnate',
        'American (Omaha, Nebraska)',
        '1951 – Present',
        'Widely regarded as the most successful value investor in modern history',
        'Longtime Chairman and leader of conglomerate Berkshire Hathaway',
        'Still lives in the house he bought in 1958 and pledged 99% of his wealth to charity',
        'Famous for drinking Cherry Coke and called the "Oracle of Omaha" (Initials: W. B.)'
      ]
    },
    {
      name: 'Mark Zuckerberg',
      category: 'Billionaire',
      aliases: ['mark zuckerberg', 'zuckerberg', 'zuck'],
      summary: 'Co-founder of Facebook and CEO of Meta Platforms.',
      clues: [
        'Male',
        '42 years old',
        '1.71 m (5\'7")',
        'Tech Entrepreneur & CEO',
        'American (White Plains, New York)',
        '2004 – Present',
        'Became the world\'s youngest self-made billionaire at age 23 in 2008',
        'Co-founded Facebook in a Harvard dorm room; CEO of Meta Platforms',
        'Acquired Instagram and WhatsApp, and competes in Brazilian jiu-jitsu',
        'His startup story inspired the film The Social Network (Initials: M. Z.)'
      ]
    },
    {
      name: 'Oprah Winfrey',
      category: 'Billionaire',
      aliases: ['oprah winfrey', 'oprah', 'winfrey'],
      summary: 'Groundbreaking talk show host, philanthropist, and billionaire media mogul.',
      clues: [
        'Female',
        '72 years old',
        '1.69 m (5\'6.5")',
        'Talk Show Host, Media Mogul & Billionaire',
        'American (Kosciusko, Mississippi)',
        '1973 – Present',
        'North America\'s first Black multi-billionaire and Presidential Medal of Freedom honoree',
        'Hosted the highest-rated daytime talk show in U.S. history for 25 seasons',
        'Founded Harpo Productions, OWN network, and a famed Book Club',
        'Iconic for "You get a car! Everybody gets a car!" (Initials: O. W.)'
      ]
    },
    {
      name: 'Steve Jobs',
      category: 'Billionaire',
      aliases: ['steve jobs', 'steven jobs', 'jobs'],
      summary: 'Co-founder of Apple who reshaped personal computers, music, film, and smartphones.',
      clues: [
        'Male',
        'Lived 56 years (1955 – 2011)',
        '1.88 m (6\'2")',
        'Tech Visionary, Co-Founder & CEO',
        'American (San Francisco, California)',
        '1976 – 2011',
        'Transformed personal computing, digital music, animation, and mobile phones',
        'Co-founded Apple and NeXT; became majority shareholder of Pixar',
        'Famed for wearing black mock turtlenecks, jeans, and minimalist keynotes',
        'Unveiled the iPhone in 2007 with his signature "One more thing..." (Initials: S. J.)'
      ]
    },
    {
      name: 'Jensen Huang',
      category: 'Billionaire',
      aliases: ['jensen huang', 'huang', 'jen hsun huang'],
      summary: 'Co-founder and CEO of NVIDIA, powering the global artificial intelligence era.',
      clues: [
        'Male',
        '63 years old',
        '1.70 m (5\'7")',
        'Electrical Engineer, Tech CEO & Billionaire',
        'Taiwanese-American (Born in Tainan, Taiwan)',
        '1984 – Present',
        'Led his chipmaker to become a multi-trillion-dollar backbone of modern AI',
        'Co-founder and CEO of NVIDIA since 1993',
        'Co-founded the company at a Denny\'s diner and has its logo tattooed on his arm',
        'Instantly recognizable on stage in his signature black leather jacket (Initials: J. H.)'
      ]
    },
    {
      name: 'Bernard Arnault',
      category: 'Billionaire',
      aliases: ['bernard arnault', 'arnault'],
      summary: 'French luxury titan and Chairman & CEO of LVMH.',
      clues: [
        'Male',
        '77 years old',
        '1.85 m (6\'1")',
        'Luxury Goods Magnate & Art Collector',
        'French (Roubaix, France)',
        '1971 – Present',
        'Repeatedly ranked as Europe\'s wealthiest person and world\'s richest billionaire',
        'Chairman and CEO of LVMH, overseeing more than 75 luxury houses',
        'His empire includes Louis Vuitton, Dior, Tiffany & Co., and Moët & Chandon',
        'Known in business circles as the "Wolf in Cashmere" (Initials: B. A.)'
      ]
    },
    {
      name: 'Mukesh Ambani',
      category: 'Billionaire',
      aliases: ['mukesh ambani', 'ambani'],
      summary: 'Indian industrialist leading Reliance Industries and telecom pioneer Jio.',
      clues: [
        'Male',
        '69 years old',
        '1.69 m (5\'6.5")',
        'Industrialist & Business Magnate',
        'Indian (Raised in Mumbai, India)',
        '1981 – Present',
        'Asia\'s wealthiest billionaire for much of the last decade',
        'Chairman and managing director of Reliance Industries and founder of Jio',
        'Lives in Antilia, a 27-story Mumbai residence, and owns the Mumbai Indians',
        'Transformed Indian mobile data with Reliance Jio (Initials: M. A.)'
      ]
    },

    // --- HISTORICAL FIGURES ---
    {
      name: 'Albert Einstein',
      category: 'History',
      aliases: ['albert einstein', 'einstein'],
      summary: 'German-born theoretical physicist who revolutionized modern physics with relativity.',
      clues: [
        'Male',
        'Lived 76 years (1879 – 1955)',
        '1.70 m (5\'7")',
        'Theoretical Physicist',
        'German-born (Ulm, Germany)',
        '1905 – 1955',
        'Won the 1921 Nobel Prize in Physics and developed the theory of relativity',
        'Published four landmark papers in 1905 while working as a Swiss patent clerk',
        'Declined an offer to become President of Israel in 1952 and played the violin',
        'Iconic for wild white hair and the equation E = mc² (Initials: A. E.)'
      ]
    },
    {
      name: 'Marie Curie',
      category: 'History',
      aliases: ['marie curie', 'curie', 'madame curie'],
      summary: 'Trailblazing physicist and chemist — the only person to win Nobel Prizes in two different sciences.',
      clues: [
        'Female',
        'Lived 66 years (1867 – 1934)',
        '1.52 m (5\'0")',
        'Physicist & Chemist',
        'Polish-French (Warsaw, Poland)',
        '1891 – 1934',
        'First woman to win a Nobel Prize and the only person to win in two sciences',
        'Pioneered radioactivity research and discovered polonium and radium',
        'Her original laboratory notebooks remain radioactive to this day',
        'Coined "radioactivity" and won Nobel Prizes in Physics and Chemistry (Initials: M. C.)'
      ]
    },
    {
      name: 'Leonardo da Vinci',
      category: 'History',
      aliases: ['leonardo da vinci', 'da vinci', 'davinci', 'leonardo davinci'],
      summary: 'Italian Renaissance polymath whose genius spanned painting, anatomy, and engineering.',
      clues: [
        'Male',
        'Lived 67 years (1452 – 1519)',
        '1.75 m (5\'9", estimated)',
        'Renaissance Polymath, Painter & Inventor',
        'Italian (Vinci, Republic of Florence)',
        '1466 – 1519',
        'Ultimate archetype of the "Renaissance Man" across art, science, and design',
        'Painted the Mona Lisa and The Last Supper, and drew the Vitruvian Man',
        'Filled thousands of notebook pages written backwards in mirror script',
        'Sketched flying machines and painted the world\'s most famous smile (Initials: L. d. V.)'
      ]
    },
    {
      name: 'Nikola Tesla',
      category: 'History',
      aliases: ['nikola tesla', 'tesla', 'nicola tesla'],
      summary: 'Serbian-American inventor who designed the modern alternating current (AC) power system.',
      clues: [
        'Male',
        'Lived 86 years (1856 – 1943)',
        '1.88 m (6\'2")',
        'Inventor & Electrical Engineer',
        'Serbian-American (Smiljan, Austrian Empire)',
        '1881 – 1943',
        'Designed the modern alternating current (AC) electricity supply system',
        'Invented the AC induction motor and the high-voltage coil bearing his name',
        'Famously clashed with Thomas Edison during the "War of the Currents"',
        'Inspired the name of the world\'s most famous electric car company (Initials: N. T.)'
      ]
    },
    {
      name: 'Cleopatra',
      category: 'History',
      aliases: ['cleopatra', 'cleopatra vii'],
      summary: 'Multilingual strategist and last active pharaoh of Ptolemaic Egypt.',
      clues: [
        'Female',
        'Lived 39 years (69 BC – 30 BC)',
        '1.52 m (5\'0", estimated)',
        'Pharaoh & Monarch',
        'Ptolemaic Egypt (Alexandria)',
        '51 BC – 30 BC',
        'Last active ruler of the Ptolemaic Kingdom of Egypt',
        'Formed famed political and romantic alliances with Julius Caesar and Mark Antony',
        'Spoke up to nine languages and was the first of her dynasty to learn Egyptian',
        'Iconic Queen of the Nile before Egypt\'s annexation by Rome (Initial: C.)'
      ]
    },
    {
      name: 'Nelson Mandela',
      category: 'History',
      aliases: ['nelson mandela', 'mandela', 'madiba'],
      summary: 'Anti-apartheid revolutionary, Nobel Peace laureate, and South Africa\'s first Black president.',
      clues: [
        'Male',
        'Lived 95 years (1918 – 2013)',
        '1.85 m (6\'1")',
        'Anti-Apartheid Revolutionary & President',
        'South African (Eastern Cape, South Africa)',
        '1943 – 1999',
        'First Black President of South Africa and 1993 Nobel Peace Prize laureate',
        'Led the peaceful transition out of apartheid and championed reconciliation',
        'Spent 27 years imprisoned, largely on Robben Island, before release in 1990',
        'Affectionately known by his clan name "Madiba" (Initials: N. M.)'
      ]
    },
    {
      name: 'William Shakespeare',
      category: 'History',
      aliases: ['william shakespeare', 'shakespeare'],
      summary: 'English playwright and poet widely regarded as the greatest writer in the English language.',
      clues: [
        'Male',
        'Lived 52 years (1564 – 1616)',
        '1.70 m (5\'7", estimated)',
        'Playwright, Poet & Actor',
        'English (Stratford-upon-Avon)',
        '1585 – 1613',
        'Widely considered the greatest dramatist in the English language',
        'Wrote 39 plays including Hamlet, Macbeth, and Romeo and Juliet, plus 154 sonnets',
        'Co-owned London\'s Globe Theatre and coined hundreds of everyday English words',
        'Celebrated around the world as the "Bard of Avon" (Initials: W. S.)'
      ]
    },
    {
      name: 'Frida Kahlo',
      category: 'History',
      aliases: ['frida kahlo', 'kahlo', 'frida'],
      summary: 'Mexican painter celebrated worldwide for her vivid, deeply personal self-portraits.',
      clues: [
        'Female',
        'Lived 47 years (1907 – 1954)',
        '1.60 m (5\'3")',
        'Painter',
        'Mexican (Coyoacán, Mexico City)',
        '1925 – 1954',
        'Enduring global icon of modern art, Mexican folk heritage, and feminism',
        'Painted 55 vivid self-portraits including The Two Fridas',
        'Began painting while recovering from a bus accident at 18; married Diego Rivera',
        'Instantly recognized for her bold unibrow and floral Tehuana headwear (Initials: F. K.)'
      ]
    },
    {
      name: 'Isaac Newton',
      category: 'History',
      aliases: ['isaac newton', 'sir isaac newton', 'newton'],
      summary: 'English mathematician and physicist who laid the foundations of classical mechanics.',
      clues: [
        'Male',
        'Lived 84 years (1643 – 1727)',
        '1.68 m (5\'6", estimated)',
        'Mathematician, Physicist & Astronomer',
        'English (Lincolnshire, England)',
        '1665 – 1727',
        'Formulated the laws of motion, universal gravitation, and co-invented calculus',
        'Published Principia Mathematica (1687) and built the first reflecting telescope',
        'Served as Master of the Royal Mint and President of the Royal Society',
        'Legend says a falling apple sparked his theory of gravity (Initials: I. N.)'
      ]
    },
    {
      name: 'Martin Luther King Jr.',
      category: 'History',
      aliases: ['martin luther king jr', 'martin luther king', 'mlk', 'mlk jr'],
      summary: 'American civil rights leader and Nobel Peace Prize laureate.',
      clues: [
        'Male',
        'Lived 39 years (1929 – 1968)',
        '1.70 m (5\'7")',
        'Baptist Minister & Civil Rights Leader',
        'American (Atlanta, Georgia)',
        '1955 – 1968',
        'Won the 1964 Nobel Peace Prize for leading nonviolent civil rights resistance',
        'Led the Montgomery bus boycott and the 1963 March on Washington',
        'Honored with a U.S. federal holiday observed every January',
        'Delivered the historic "I Have a Dream" speech in Washington, D.C. (Initials: M. L. K.)'
      ]
    },
    {
      name: 'Abraham Lincoln',
      category: 'History',
      aliases: ['abraham lincoln', 'lincoln', 'abe lincoln'],
      summary: '16th President of the United States who preserved the Union and ended slavery.',
      clues: [
        'Male',
        'Lived 56 years (1809 – 1865)',
        '1.93 m (6\'4")',
        'Lawyer & Head of State',
        'American (Hodgenville, Kentucky)',
        '1834 – 1865',
        '16th U.S. President who led the nation through the American Civil War',
        'Issued the Emancipation Proclamation and delivered the Gettysburg Address',
        'Tallest U.S. president in history; appears on the penny and $5 bill',
        'Iconic for his stovepipe hat and nicknamed "Honest Abe" (Initials: A. L.)'
      ]
    },

    // --- CELEBRITIES / MUSIC / SPORTS ICONS ---
    {
      name: 'Taylor Swift',
      category: 'Celebrity',
      aliases: ['taylor swift', 'swift'],
      summary: 'Record-breaking American singer-songwriter and cultural phenomenon.',
      clues: [
        'Female',
        '36 years old',
        '1.80 m (5\'11")',
        'Singer-Songwriter & Musician',
        'American (West Reading, Pennsylvania)',
        '2004 – Present',
        'First artist in history to win Grammy Album of the Year four times',
        'Released Fearless, 1989, Folklore, Midnights, and headlined The Eras Tour',
        'Re-recorded her early albums as "Taylor\'s Version" to own her masters',
        'Her devoted global fanbase is famously called "Swifties" (Initials: T. S.)'
      ]
    },
    {
      name: 'Beyoncé',
      category: 'Celebrity',
      aliases: ['beyonce', 'beyonce knowles', 'beyonce knowles carter', 'queen bey'],
      summary: 'Most-awarded artist in Grammy history and global performance icon.',
      clues: [
        'Female',
        '45 years old',
        '1.70 m (5\'7")',
        'Singer, Songwriter & Performer',
        'American (Houston, Texas)',
        '1997 – Present',
        'Holds the all-time record for the most Grammy Award wins in history',
        'Rose to fame in Destiny\'s Child before solo albums Lemonade and Renaissance',
        'First Black woman to headline Coachella and married to Jay-Z',
        'Known across the world as "Queen Bey" (Initial: B.)'
      ]
    },
    {
      name: 'Michael Jackson',
      category: 'Celebrity',
      aliases: ['michael jackson', 'jackson'],
      summary: 'The "King of Pop" whose music, videos, and dance moves reshaped global culture.',
      clues: [
        'Male',
        'Lived 50 years (1958 – 2009)',
        '1.75 m (5\'9")',
        'Singer, Songwriter & Dancer',
        'American (Gary, Indiana)',
        '1964 – 2009',
        'Created Thriller, the best-selling music album of all time',
        'Fronted the Jackson 5 before solo classics "Billie Jean" and "Beat It"',
        'Popularized the moonwalk dance move and wore a single sequined white glove',
        'Revered globally as the "King of Pop" (Initials: M. J.)'
      ]
    },
    {
      name: 'Michael Jordan',
      category: 'Celebrity',
      aliases: ['michael jordan', 'jordan', 'air jordan'],
      summary: 'Six-time NBA champion who transformed basketball and global sneaker culture.',
      clues: [
        'Male',
        '63 years old',
        '1.98 m (6\'6")',
        'Former Basketball Player & Businessman',
        'American (Born in Brooklyn; raised in North Carolina)',
        '1984 – 2003',
        'Won 6 NBA titles and 6 Finals MVPs with a spotless 6–0 Finals record',
        'Led the 1990s Chicago Bulls dynasty and starred in Space Jam',
        'Built a billion-dollar Nike sneaker empire marked by the Jumpman logo',
        'Wore No. 23 and nicknamed "His Airness" (Initials: M. J.)'
      ]
    },
    {
      name: 'Serena Williams',
      category: 'Celebrity',
      aliases: ['serena williams', 'serena'],
      summary: '23-time Grand Slam singles champion and one of the greatest athletes of all time.',
      clues: [
        'Female',
        '45 years old',
        '1.75 m (5\'9")',
        'Former Professional Tennis Player',
        'American (Born in Michigan; raised in Compton, California)',
        '1995 – 2022',
        'Won 23 Grand Slam women\'s singles titles — the most in the Open Era',
        'Held World No. 1 for 319 weeks and captured 4 Olympic gold medals',
        'Won 14 Grand Slam doubles titles alongside her older sister Venus',
        'Revolutionized women\'s tennis with her dominant power serve (Initials: S. W.)'
      ]
    },
    {
      name: 'Usain Bolt',
      category: 'Celebrity',
      aliases: ['usain bolt', 'bolt', 'usain'],
      summary: 'Eight-time Olympic gold medalist and the fastest human ever timed.',
      clues: [
        'Male',
        '40 years old',
        '1.95 m (6\'5")',
        'Former Olympic Sprinter',
        'Jamaican (Trelawny, Jamaica)',
        '2004 – 2017',
        '8-time Olympic gold medalist and 100m (9.58s) & 200m (19.19s) world record holder',
        'Swept sprint golds across the 2008, 2012, and 2016 Summer Olympics',
        'Celebrated victories with his signature skyward pointing pose',
        'Known as the fastest human in history — nicknamed "Lightning..." (Initials: U. B.)'
      ]
    },
    {
      name: 'Dwayne Johnson',
      category: 'Celebrity',
      aliases: ['dwayne johnson', 'the rock', 'dwayne the rock johnson', 'rock'],
      summary: 'From WWE megastar to one of Hollywood\'s highest-grossing action stars.',
      clues: [
        'Male',
        '54 years old',
        '1.96 m (6\'5")',
        'Actor, Producer & Former Pro Wrestler',
        'American (Hayward, California)',
        '1996 – Present',
        'Transitioned from 10-time WWE world champion into a top Hollywood lead',
        'Starred in Fast & Furious, Jumanji, Moana (Maui), and Black Adam',
        'Founded Teremana Tequila and played college football at Miami',
        'Famous in the ring and worldwide as "The Rock" (Initials: D. J.)'
      ]
    },
    {
      name: 'Freddie Mercury',
      category: 'Celebrity',
      aliases: ['freddie mercury', 'freddy mercury', 'mercury', 'farrokh bulsara'],
      summary: 'Electrifying Queen frontman renowned for his four-octave voice and theatrical showmanship.',
      clues: [
        'Male',
        'Lived 45 years (1946 – 1991)',
        '1.77 m (5\'9.5")',
        'Singer, Songwriter & Rock Frontman',
        'British (Born Farrokh Bulsara in Zanzibar)',
        '1969 – 1991',
        'Fronted one of rock\'s best-selling bands with a four-octave vocal range',
        'Lead vocalist of Queen; wrote "Bohemian Rhapsody" and "We Are the Champions"',
        'Delivered an unforgettable Live Aid 1985 set in a white tank top',
        'Iconic mustachioed legend famed for his half microphone stand (Initials: F. M.)'
      ]
    },
    {
      name: 'Rihanna',
      category: 'Celebrity',
      aliases: ['rihanna', 'robyn rihanna fenty', 'rihana'],
      summary: 'Barbadian superstar singer and billionaire founder of Fenty Beauty.',
      clues: [
        'Female',
        '38 years old',
        '1.73 m (5\'8")',
        'Singer, Actress & Cosmetics Billionaire',
        'Barbadian (Saint Michael, Barbados)',
        '2003 – Present',
        '9-time Grammy winner and one of the best-selling music artists ever',
        'Released hits "Umbrella" and "Diamonds"; headlined the 2023 Super Bowl',
        'Named a National Hero of Barbados and built the Fenty Beauty empire',
        'Known globally by her single stage name (born Robyn Fenty) (Initial: R.)'
      ]
    },
    {
      name: 'Adele',
      category: 'Celebrity',
      aliases: ['adele', 'adele adkins'],
      summary: 'British vocal powerhouse with 16 Grammys and an Oscar for "Skyfall."',
      clues: [
        'Female',
        '38 years old',
        '1.75 m (5\'9")',
        'Singer-Songwriter',
        'British (Tottenham, London)',
        '2006 – Present',
        'Won 16 Grammy Awards and an Academy Award for the Bond theme "Skyfall"',
        'Released chart-topping albums titled after her ages: 19, 21, 25, and 30',
        'Known for powerhouse ballads like "Rolling in the Deep" and "Hello"',
        'Mononymous British soul-pop superstar from London (Initial: A.)'
      ]
    },
    {
      name: 'Roger Federer',
      category: 'Celebrity',
      aliases: ['roger federer', 'federer'],
      summary: '20-time Grand Slam champion celebrated for his grace and record 8 Wimbledon titles.',
      clues: [
        'Male',
        '45 years old',
        '1.85 m (6\'1")',
        'Former Professional Tennis Player',
        'Swiss (Basel, Switzerland)',
        '1998 – 2022',
        'Won 20 Grand Slam men\'s singles titles, including a record 8 at Wimbledon',
        'Held the ATP World No. 1 ranking for 237 consecutive weeks',
        'Famed for his effortless one-handed backhand and iconic rivalries',
        'Elegant Swiss tennis legend nicknamed "The Swiss Maestro" (Initials: R. F.)'
      ]
    }
  ]
};
