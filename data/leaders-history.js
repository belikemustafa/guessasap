/* ==========================================================================
   GuessASAP Dataset — World Leaders, Presidents, Politicians & Historical Figures
   ========================================================================== */

(function () {
  window.GUESSASAP_PEOPLE = window.GUESSASAP_PEOPLE || [];

  const add = (name, categories, aliases, summary, clues) => {
    window.GUESSASAP_PEOPLE.push({ name, category: categories[0], categories, aliases, summary, clues });
  };

  // ==================== WORLD LEADERS, PRESIDENTS & POLITICIANS ====================
  add('Barack Obama', ['World Leaders'], ['obama', 'barack hussein obama'],
    '44th President of the United States and 2009 Nobel Peace Prize laureate.', [
      'Male', '65 years old', '1.87 m (6\'1.5")', 'Statesman, Lawyer & Former President', 'American (Honolulu, Hawaii)',
      '1997 – Present', 'First African-American President of the United States (2009–2017) & Nobel laureate',
      'Signed the Affordable Care Act ("Obamacare") and authored Dreams from My Father',
      'Served as first Black president of the Harvard Law Review and U.S. Senator from Illinois',
      'Campaigned on "Yes We Can" and "Hope and Change" (Initials: B. O.)'
    ]);

  add('Donald Trump', ['World Leaders', 'Billionaires'], ['trump', 'donald j trump'],
    '45th and 47th President of the United States and real estate billionaire.', [
      'Male', '80 years old', '1.90 m (6\'3")', 'Politician, Businessman & President', 'American (Queens, New York City)',
      '1971 – Present', 'Second U.S. president in history to serve two non-consecutive terms (45th & 47th)',
      'Built Trump Tower, hosted The Apprentice, and led the MAGA political movement',
      'Graduated from Wharton and owns Mar-a-Lago in Palm Beach, Florida',
      'Known for red caps reading "Make America Great Again" (Initials: D. T.)'
    ]);

  add('Joe Biden', ['World Leaders'], ['biden', 'joseph biden'],
    '46th President of the United States and former Vice President and longtime Senator.', [
      'Male', '84 years old', '1.82 m (6\'0")', 'Politician & Former President', 'American (Scranton, Pennsylvania / Delaware)',
      '1970 – 2025', 'Served 36 years in the U.S. Senate, 8 years as Vice President, and as 46th President',
      'Passed the Bipartisan Infrastructure Law, CHIPS Act, and Inflation Reduction Act',
      'Became one of the youngest U.S. senators ever at age 29 in 1972',
      'Known for aviator sunglasses, Amtrak trains, and love of ice cream (Initials: J. B.)'
    ]);

  add('Abraham Lincoln', ['World Leaders', 'History'], ['lincoln', 'abe lincoln'],
    '16th President of the United States who preserved the Union and ended slavery.', [
      'Male', 'Lived 56 years (1809 – 1865)', '1.93 m (6\'4")', 'Lawyer & Head of State', 'American (Hodgenville, Kentucky)',
      '1834 – 1865', '16th U.S. President who led the nation through the American Civil War',
      'Issued the Emancipation Proclamation and delivered the Gettysburg Address',
      'Tallest U.S. president in history; appears on the penny and $5 bill',
      'Iconic for his stovepipe hat and nicknamed "Honest Abe" (Initials: A. L.)'
    ]);

  add('George Washington', ['World Leaders', 'History'], ['washington'],
    'Founding Father, Revolutionary War commander, and 1st President of the United States.', [
      'Male', 'Lived 67 years (1732 – 1799)', '1.88 m (6\'2")', 'Military General & 1st U.S. President', 'American (Westmoreland County, Virginia)',
      '1752 – 1799', 'Unanimously elected first President of the United States (1789–1797)',
      'Commanded the Continental Army across the Delaware River to independence',
      'Voluntarily stepped down after two terms, setting a peaceful precedent',
      'Appears on the U.S. $1 bill, the quarter, and the capital city bears his name (Initials: G. W.)'
    ]);

  add('Thomas Jefferson', ['World Leaders', 'History'], ['jefferson'],
    'Principal author of the Declaration of Independence and 3rd President of the United States.', [
      'Male', 'Lived 83 years (1743 – 1826)', '1.89 m (6\'2.5")', 'Statesman, Architect & 3rd U.S. President', 'American (Shadwell, Virginia)',
      '1769 – 1826', 'Drafted the Declaration of Independence and completed the 1803 Louisiana Purchase',
      'Founded the University of Virginia and designed his estate Monticello',
      'Appears on the U.S. nickel, the $2 bill, and Mount Rushmore',
      'Died on July 4, 1826 — the exact 50th anniversary of independence (Initials: T. J.)'
    ]);

  add('Franklin D. Roosevelt', ['World Leaders', 'History'], ['fdr', 'franklin roosevelt', 'roosevelt'],
    '32nd U.S. President — the only president elected four times, guiding America through WWII.', [
      'Male', 'Lived 63 years (1882 – 1945)', '1.88 m (6\'2")', 'Statesman & 32nd U.S. President', 'American (Hyde Park, New York)',
      '1910 – 1945', 'Only U.S. president elected to four terms (1933–1945)',
      'Launched the New Deal during the Great Depression and led the U.S. in World War II',
      'Communicated directly with families via radio "Fireside Chats" while using a wheelchair',
      'Declared "The only thing we have to fear is fear itself" — known as FDR (Initials: F. D. R.)'
    ]);

  add('Theodore Roosevelt', ['World Leaders', 'History'], ['teddy roosevelt', 'tr'],
    '26th U.S. President, Nobel Peace laureate, conservationist, and Rough Rider.', [
      'Male', 'Lived 60 years (1858 – 1919)', '1.78 m (5\'10")', 'Statesman, Soldier & Naturalist', 'American (New York City)',
      '1882 – 1919', 'Youngest person to assume the U.S. presidency (age 42) and Nobel Peace Prize winner',
      'Created the U.S. Forest Service, five national parks, and pushed the Panama Canal',
      'Carved onto Mount Rushmore and famously finished a speech after being shot',
      'Inspired the name of the "Teddy Bear" (Initials: T. R.)'
    ]);

  add('John F. Kennedy', ['World Leaders', 'History'], ['jfk', 'kennedy', 'john kennedy'],
    '35th U.S. President who navigated the Cuban Missile Crisis and launched the Moon race.', [
      'Male', 'Lived 46 years (1917 – 1963)', '1.85 m (6\'1")', 'Statesman & 35th U.S. President', 'American (Brookline, Massachusetts)',
      '1947 – 1963', 'Youngest person elected U.S. president and Pulitzer Prize-winning author',
      'Steered the world away from nuclear war in 1962 and pledged to land a man on the Moon',
      'Assassinated in Dallas in November 1963; founded the Peace Corps',
      'Famous for "Ask not what your country can do for you" — known as JFK (Initials: J. F. K.)'
    ]);

  add('Ronald Reagan', ['World Leaders', 'Actors'], ['reagan'],
    'Former Hollywood actor and 40th President of the United States.', [
      'Male', 'Lived 93 years (1911 – 2004)', '1.85 m (6\'1")', 'Politician, Former Actor & 40th President', 'American (Tampico, Illinois / California)',
      '1937 – 1989', 'Two-term Governor of California and 40th President (1981–1989)',
      'Championed supply-side "Reaganomics" and signed nuclear treaties with Mikhail Gorbachev',
      'Nicknamed "The Great Communicator" and survived a 1981 assassination attempt',
      'Urged at the Brandenburg Gate: "Mr. Gorbachev, tear down this wall!" (Initials: R. R.)'
    ]);

  add('Winston Churchill', ['World Leaders', 'History'], ['churchill', 'sir winston churchill'],
    'Wartime British Prime Minister who rallied Britain during World War II.', [
      'Male', 'Lived 90 years (1874 – 1965)', '1.68 m (5\'6")', 'Prime Minister, Soldier & Author', 'British (Blenheim Palace, Oxfordshire)',
      '1900 – 1964', 'Led Britain through World War II and won the 1953 Nobel Prize in Literature',
      'Delivered immortal speeches including "We shall fight on the beaches"',
      'Coined the phrase "Iron Curtain" and was an avid painter and cigar smoker',
      'Iconic for his V-for-Victory hand gesture and bowler hat (Initials: W. C.)'
    ]);

  add('Margaret Thatcher', ['World Leaders', 'History'], ['thatcher', 'iron lady'],
    'Britain\'s first female Prime Minister and longest-serving UK PM of the 20th century.', [
      'Female', 'Lived 87 years (1925 – 2013)', '1.65 m (5\'5")', 'Prime Minister & Chemist', 'British (Grantham, Lincolnshire)',
      '1959 – 1990', 'First woman Prime Minister of the United Kingdom (1979–1990)',
      'Oversaw free-market privatization, deregulation, and the 1982 Falklands War',
      'Studied chemistry at Oxford and helped develop soft-serve ice cream chemistry early on',
      'Known worldwide as "The Iron Lady" (Initials: M. T.)'
    ]);

  add('Queen Elizabeth II', ['World Leaders', 'History'], ['elizabeth ii', 'queen elizabeth', 'elizabeth'],
    'Britain\'s longest-reigning monarch, serving 70 years on the throne.', [
      'Female', 'Lived 96 years (1926 – 2022)', '1.63 m (5\'4")', 'Monarch & Head of State', 'British (Mayfair, London)',
      '1952 – 2022', 'Reigned for 70 years and 214 days — longest-reigning British monarch',
      'Head of the Commonwealth across 15 British Prime Ministers from Churchill to Truss',
      'Famous for brightly colored monochrome coats, hats, and beloved Pembroke Welsh Corgis',
      'Celebrated her Platinum Jubilee in 2022 before King Charles III succeeded her (Initials: Q. E.)'
    ]);

  add('King Charles III', ['World Leaders'], ['charles iii', 'king charles', 'prince charles'],
    'King of the United Kingdom and longtime environmental advocate.', [
      'Male', '78 years old', '1.78 m (5\'10")', 'Monarch & Head of State', 'British (Buckingham Palace, London)',
      '1952 – Present', 'Longest-serving heir apparent in British history before acceding to the throne in 2022',
      'Founded The King\'s Trust (formerly Prince\'s Trust) helping over one million young people',
      'Vocal champion of organic farming, architecture, and climate action for five decades',
      'Crowned at Westminster Abbey in May 2023 alongside Queen Camilla (Initials: K. C.)'
    ]);

  add('Princess Diana', ['World Leaders', 'Celebrities', 'History'], ['diana', 'lady diana', 'diana spencer'],
    'Beloved British royal, fashion icon, and humanitarian "People\'s Princess."', [
      'Female', 'Lived 36 years (1961 – 1997)', '1.78 m (5\'10")', 'Royal & Humanitarian', 'British (Sandringham, Norfolk)',
      '1981 – 1997', 'Transformed royal charity work by destigmatizing HIV/AIDS and campaigning against landmines',
      'Married Prince Charles in a 1981 wedding watched by 750 million people worldwide',
      'Mother of Prince William and Prince Harry; walked through an active Angolan minefield',
      'Remembered around the globe as the "People\'s Princess" (Initials: P. D.)'
    ]);

  add('Nelson Mandela', ['World Leaders', 'History'], ['mandela', 'madiba'],
    'Anti-apartheid revolutionary, Nobel Peace laureate, and South Africa\'s first Black president.', [
      'Male', 'Lived 95 years (1918 – 2013)', '1.85 m (6\'1")', 'Revolutionary & President', 'South African (Eastern Cape, South Africa)',
      '1943 – 1999', 'First Black President of South Africa and 1993 Nobel Peace Prize laureate',
      'Led the peaceful transition out of apartheid and championed reconciliation',
      'Spent 27 years imprisoned, largely on Robben Island, before walking free in 1990',
      'Affectionately known by his clan name "Madiba" (Initials: N. M.)'
    ]);

  add('Angela Merkel', ['World Leaders'], ['merkel'],
    'Quantum chemist who served 16 years as Germany\'s first female Chancellor.', [
      'Female', '72 years old', '1.65 m (5\'5")', 'Physicist & Former Chancellor', 'German (Born in Hamburg; raised in East Germany)',
      '1990 – 2021', 'First female Chancellor of Germany (2005–2021) and de facto leader of the EU',
      'Navigated the Eurozone crisis, 2015 refugee crisis, and COVID-19 pandemic',
      'Earned a doctorate in quantum chemistry before entering politics after the Berlin Wall fell',
      'Famous for her signature diamond-shaped hand gesture ("Merkel-Raute") (Initials: A. M.)'
    ]);

  add('Emmanuel Macron', ['World Leaders'], ['macron'],
    'Youngest President in the history of the French Republic.', [
      'Male', '48 years old', '1.73 m (5\'8")', 'Politician & President of France', 'French (Amiens, France)',
      '2012 – Present', 'Became President of France at age 39 in 2017 and won re-election in 2022',
      'Founded the centrist political movement En Marche! (now Renaissance)',
      'Former investment banker and Minister of Economy who hosted the Paris 2024 Olympics',
      'Current President residing at the Élysée Palace in Paris (Initials: E. M.)'
    ]);

  add('Vladimir Putin', ['World Leaders'], ['putin'],
    'Long-serving President of Russia and former KGB intelligence officer.', [
      'Male', '74 years old', '1.70 m (5\'7")', 'Politician & President of Russia', 'Russian (Leningrad / Saint Petersburg)',
      '1999 – Present', 'Longest-serving Russian leader since Joseph Stalin, serving as President and Prime Minister',
      'Former KGB lieutenant colonel stationed in East Germany before rising in St. Petersburg',
      'Holds a black belt in judo and oversaw the 2014 Sochi Olympics and 2018 World Cup',
      'President of the Russian Federation based in the Kremlin (Initials: V. P.)'
    ]);

  add('Xi Jinping', ['World Leaders'], ['xi', 'jinping'],
    'President of China and General Secretary of the Chinese Communist Party.', [
      'Male', '73 years old', '1.80 m (5\'11")', 'Politician & Paramount Leader', 'Chinese (Beijing, China)',
      '2007 – Present', 'Paramount leader of China since 2012 and first leader since Mao to secure a third presidential term',
      'Launched the global Belt and Road Initiative and a sweeping anti-corruption campaign',
      'Worked as a sent-down youth living in a cave dwelling in Shaanxi during the Cultural Revolution',
      'President of the People\'s Republic of China (Initials: X. J.)'
    ]);

  add('Volodymyr Zelenskyy', ['World Leaders', 'Actors'], ['zelenskyy', 'zelensky'],
    'Former television comedian who became Ukraine\'s wartime President.', [
      'Male', '48 years old', '1.70 m (5\'7")', 'Politician, Former Actor & President', 'Ukrainian (Kryvyi Rih, Ukraine)',
      '2019 – Present', 'Named Time Person of the Year (2022) for leading Ukraine\'s wartime resistance',
      'Ironically played a schoolteacher who becomes President in the hit sitcom Servant of the People',
      'Trained as a lawyer before founding comedy studio Kvartal 95',
      'Famously replied "I need ammunition, not a ride" in olive-green attire (Initials: V. Z.)'
    ]);

  add('Lee Kuan Yew', ['World Leaders', 'History'], ['lky'],
    'Founding Prime Minister who transformed Singapore into a global financial powerhouse.', [
      'Male', 'Lived 91 years (1923 – 2015)', '1.78 m (5\'10")', 'Statesman & Founding Prime Minister', 'Singaporean (Singapore)',
      '1959 – 2011', 'Served as Singapore\'s first Prime Minister for 31 years (1959–1990)',
      'Guided Singapore "From Third World to First" with zero-tolerance anti-corruption & public housing',
      'Co-founded the People\'s Action Party and championed bilingual English education',
      'Revered founding father known across Asia as "LKY" (Initials: L. K. Y.)'
    ]);

  add('Mustafa Kemal Atatürk', ['World Leaders', 'History'], ['ataturk', 'mustafa kemal', 'mustafa kemal ataturk'],
    'Military commander and founding first President of the modern Republic of Turkey.', [
      'Male', 'Lived 57 years (1881 – 1938)', '1.74 m (5\'8.5")', 'Field Marshal & Founding President', 'Turkish (Salonika, Ottoman Empire)',
      '1915 – 1938', 'Founded the Republic of Turkey in 1923 after leading the War of Independence',
      'Modernized Turkey with secular law, Latin alphabet reform, and women\'s suffrage',
      'Hero of the 1915 Gallipoli Campaign before abolishing the Ottoman Sultanate',
      'Granted the honorary surname meaning "Father of the Turks" (Initials: M. K. A.)'
    ]);

  add('Mikhail Gorbachev', ['World Leaders', 'History'], ['gorbachev'],
    'Final leader of the Soviet Union whose reforms helped end the Cold War.', [
      'Male', 'Lived 91 years (1931 – 2022)', '1.75 m (5\'9")', 'Statesman & Soviet Leader', 'Russian / Soviet (Privolnoye, Stavropol)',
      '1985 – 1991', 'Won the 1990 Nobel Peace Prize for peacefully helping end the Cold War',
      'Introduced the historic policies of Glasnost (openness) and Perestroika (restructuring)',
      'Allowed the peaceful fall of the Berlin Wall without Soviet military intervention',
      'Instantly recognizable by the distinctive birthmark on his forehead (Initials: M. G.)'
    ]);

  add('Justin Trudeau', ['World Leaders'], ['trudeau'],
    'Former teacher who served nearly a decade as Canada\'s 23rd Prime Minister.', [
      'Male', '54 years old', '1.88 m (6\'2")', 'Politician & Former Prime Minister', 'Canadian (Ottawa, Ontario)',
      '2008 – 2025', '23rd Prime Minister of Canada (2015–2025) and son of former PM Pierre Trudeau',
      'Legalized recreational cannabis nationwide and introduced national childcare and carbon pricing',
      'Worked as a high school drama and math teacher before entering Parliament',
      'Known for colorful novelty socks at international summits (Initials: J. T.)'
    ]);

  add('Jacinda Ardern', ['World Leaders'], ['ardern'],
    'Former Prime Minister of New Zealand celebrated for empathetic crisis leadership.', [
      'Female', '46 years old', '1.70 m (5\'7")', 'Politician & Former Prime Minister', 'New Zealander (Hamilton, New Zealand)',
      '2008 – 2023', 'Became the world\'s youngest female head of government at age 37 in 2017',
      'Second elected world leader in modern history to give birth while in office',
      'Led New Zealand\'s response to the Christchurch attacks and early COVID-19 elimination',
      'Stepped down voluntarily in 2023 saying she no longer had "enough in the tank" (Initials: J. A.)'
    ]);

  add('Shinzo Abe', ['World Leaders'], ['abe'],
    'Longest-serving Prime Minister in Japanese history.', [
      'Male', 'Lived 67 years (1954 – 2022)', '1.75 m (5\'9")', 'Politician & Prime Minister', 'Japanese (Tokyo, Japan)',
      '1993 – 2022', 'Longest-serving Prime Minister of Japan across two stints (2006–07, 2012–20)',
      'Championed the economic revival program dubbed "Abenomics" and the Quad alliance',
      'Famously popped out of a green pipe dressed as Super Mario at the Rio 2016 closing ceremony',
      'Japan\'s transformative postwar conservative leader (Initials: S. A.)'
    ]);

  add('Rishi Sunak', ['World Leaders'], ['sunak'],
    'First British Asian and first Hindu Prime Minister of the United Kingdom.', [
      'Male', '46 years old', '1.70 m (5\'7")', 'Politician & Former Prime Minister', 'British (Southampton, England)',
      '2015 – Present', 'First British Asian PM of the UK (2022–2024) and youngest PM in over 200 years',
      'Served as Chancellor of the Exchequer during the pandemic, launching the furlough scheme',
      'Married Akshata Murty, daughter of Infosys co-founder N. R. Narayana Murthy',
      'Former Conservative UK Prime Minister from 2022 to 2024 (Initials: R. S.)'
    ]);

  add('Kamala Harris', ['World Leaders'], ['harris'],
    'First female, first Black, and first South Asian-American Vice President of the United States.', [
      'Female', '62 years old', '1.63 m (5\'4")', 'Lawyer, Politician & Former Vice President', 'American (Oakland, California)',
      '1990 – Present', '49th Vice President of the United States (2021–2025) and 2024 Democratic nominee',
      'Served as District Attorney of San Francisco, Attorney General of California, and U.S. Senator',
      'Set the record for the most tie-breaking votes cast in U.S. Senate history',
      'Daughter of an Indian biomedical scientist and Jamaican economist (Initials: K. H.)'
    ]);

  add('Bernie Sanders', ['World Leaders'], ['sanders', 'bernie'],
    'Long-serving independent U.S. Senator from Vermont and progressive movement leader.', [
      'Male', '85 years old', '1.83 m (6\'0")', 'Politician & U.S. Senator', 'American (Brooklyn, New York / Vermont)',
      '1981 – Present', 'Longest-serving independent in U.S. congressional history',
      'Ran iconic grassroots presidential campaigns in 2016 and 2020 advocating Medicare for All',
      'Former Mayor of Burlington, Vermont, who still speaks with a thick Brooklyn accent',
      'Became a global meme wearing knitted mittens in a folding chair at the 2021 inauguration (Initials: B. S.)'
    ]);

  add('Hillary Clinton', ['World Leaders'], ['clinton', 'hillary rodham clinton'],
    'Former First Lady, U.S. Senator, Secretary of State, and first female major-party nominee.', [
      'Female', '79 years old', '1.65 m (5\'5")', 'Politician, Diplomat & Lawyer', 'American (Chicago, Illinois)',
      '1973 – Present', 'First woman nominated for U.S. President by a major party (2016); won the popular vote',
      'Served as First Lady (1993–2001), Senator from New York, and 67th Secretary of State',
      'Famously declared in Beijing (1995): "Human rights are women\'s rights"',
      'Yale-educated diplomat known for signature pantsuits (Initials: H. C.)'
    ]);

  add('Recep Tayyip Erdoğan', ['World Leaders'], ['erdogan', 'recep tayyip erdogan'],
    'Longtime President of Turkey and former Mayor of Istanbul.', [
      'Male', '72 years old', '1.85 m (6\'1")', 'Politician & President of Turkey', 'Turkish (Istanbul, Turkey)',
      '1994 – Present', 'Served as Prime Minister (2003–2014) and President of Turkey since 2014',
      'Co-founded the Justice and Development Party (AKP) and oversaw massive infrastructure expansion',
      'Played semi-professional football in his youth and served as Mayor of Istanbul',
      'Current President of the Republic of Türkiye (Initials: R. T. E.)'
    ]);

  add('Benjamin Netanyahu', ['World Leaders'], ['netanyahu', 'bibi'],
    'Longest-serving Prime Minister in the history of Israel.', [
      'Male', '77 years old', '1.84 m (6\'0.5")', 'Politician & Prime Minister', 'Israeli (Tel Aviv, Israel)',
      '1984 – Present', 'Longest-serving Prime Minister of Israel across multiple terms since 1996',
      'MIT-educated former Sayeret Matkal commando and UN Ambassador',
      'Leader of the Likud party and brother of Entebbe raid hero Yonatan',
      'Widely known across Israel and the world by his nickname "Bibi" (Initials: B. N.)'
    ]);

  add('Giorgia Meloni', ['World Leaders'], ['meloni'],
    'First female Prime Minister of Italy.', [
      'Female', '49 years old', '1.63 m (5\'4")', 'Politician & Prime Minister', 'Italian (Rome, Italy)',
      '2006 – Present', 'Became the first female Prime Minister of Italy in October 2022',
      'Co-founded and leads the Brothers of Italy (Fratelli d\'Italia) party',
      'Previously became Italy\'s youngest cabinet minister at age 31 as Minister for Youth',
      'Roman-born leader hosting the 2024 G7 summit in Apulia (Initials: G. M.)'
    ]);

  add('Keir Starmer', ['World Leaders'], ['starmer', 'sir keir starmer'],
    'Former human rights lawyer who became Prime Minister of the United Kingdom in 2024.', [
      'Male', '64 years old', '1.73 m (5\'8")', 'Politician, Lawyer & Prime Minister', 'British (Southwark, London)',
      '2015 – Present', 'Led the Labour Party to a landslide 2024 election victory to become UK Prime Minister',
      'Served as Director of Public Prosecutions (2008–2013) and was knighted for legal services',
      'Named after Labour founder Keir Hardie; avid Arsenal football supporter',
      'Current resident of 10 Downing Street (Initials: K. S.)'
    ]);

  add('Luiz Inácio Lula da Silva', ['World Leaders'], ['lula', 'lula da silva'],
    'Former metalworker and union leader serving a historic third term as President of Brazil.', [
      'Male', '81 years old', '1.68 m (5\'6")', 'Politician, Unionist & President', 'Brazilian (Caetés, Pernambuco)',
      '1975 – Present', 'First person democratically elected to three terms as President of Brazil',
      'Co-founded the Workers\' Party (PT) and launched the Bolsa Família anti-poverty program',
      'Lost his left little finger in a factory lathe accident at age 18',
      'Known worldwide simply by his nickname "Lula" (Initials: L. I. L.)'
    ]);

  add('Pope Francis', ['World Leaders'], ['francis', 'jorge bergoglio', 'bergoglio'],
    'First Latin American and first Jesuit head of the Catholic Church.', [
      'Male', 'Lived 88 years (1936 – 2025)', '1.75 m (5\'9")', 'Religious Leader & Head of Vatican City', 'Argentine (Buenos Aires, Argentina)',
      '2013 – 2025', 'First Pope from the Americas, the Southern Hemisphere, and the Jesuit order',
      'Chose his papal name after St. Francis of Assisi; championed the poor and climate stewardship',
      'Worked as a chemistry technician and nightclub bouncer in Buenos Aires before seminary',
      'Born Jorge Mario Bergoglio; lifelong supporter of San Lorenzo football club (Initials: P. F.)'
    ]);

  add('Dalai Lama', ['World Leaders', 'History'], ['tenzin gyatso', '14th dalai lama'],
    '14th spiritual leader of Tibetan Buddhism and 1989 Nobel Peace Prize laureate.', [
      'Male', '91 years old', '1.73 m (5\'8")', 'Spiritual Leader & Peace Advocate', 'Tibetan (Taktser, Tibet; lives in Dharamshala, India)',
      '1940 – Present', 'Won the 1989 Nobel Peace Prize for nonviolent advocacy for Tibet and compassion',
      'Recognized at age 2 as the 14th reincarnation and fled to India in 1959',
      'Author of The Art of Happiness and known for joyful laughter and maroon robes',
      'Born Lhamo Thondup (Tenzin Gyatso), based in Dharamshala (Initials: D. L.)'
    ]);

  add('Martin Luther King Jr.', ['World Leaders', 'History'], ['martin luther king', 'mlk', 'mlk jr'],
    'American civil rights leader and Nobel Peace Prize laureate.', [
      'Male', 'Lived 39 years (1929 – 1968)', '1.70 m (5\'7")', 'Baptist Minister & Civil Rights Leader', 'American (Atlanta, Georgia)',
      '1955 – 1968', 'Won the 1964 Nobel Peace Prize for nonviolent civil rights leadership',
      'Led the Montgomery bus boycott and the 1963 March on Washington',
      'Honored with a U.S. federal holiday observed every January',
      'Delivered the historic "I Have a Dream" speech in Washington, D.C. (Initials: M. L. K.)'
    ]);

  add('Malcolm X', ['World Leaders', 'History'], ['malcolm little', 'el hajj malik el shabazz'],
    'Fiery African-American human rights activist and minister.', [
      'Male', 'Lived 39 years (1925 – 1965)', '1.91 m (6\'3")', 'Human Rights Activist & Minister', 'American (Omaha, Nebraska / Harlem)',
      '1952 – 1965', 'Leading voice of Black empowerment and human rights during the 1960s',
      'Co-authored his classic autobiography with Alex Haley before his 1965 assassination',
      'Adopted the surname "X" to symbolize his stolen ancestral African family name',
      'Famous for declaring freedom "by any means necessary" (Initials: M. X.)'
    ]);

  add('Rosa Parks', ['World Leaders', 'History'], ['parks'],
    'Civil rights activist hailed as "the mother of the freedom movement."', [
      'Female', 'Lived 92 years (1913 – 2005)', '1.60 m (5\'3")', 'Civil Rights Activist & Seamstress', 'American (Tuskegee, Alabama)',
      '1943 – 2005', 'Sparked the 1955 Montgomery bus boycott and received the Congressional Gold Medal',
      'Refused to give up her bus seat to a white passenger on December 1, 1955',
      'First woman in U.S. history to lie in honor at the U.S. Capitol Rotunda',
      'Quietly courageous seamstress who refused to move to the back of the bus (Initials: R. P.)'
    ]);

  add('Malala Yousafzai', ['World Leaders'], ['malala', 'yousafzai'],
    'Pakistani girls\' education activist and the youngest Nobel Prize laureate in history.', [
      'Female', '29 years old', '1.62 m (5\'4")', 'Education Activist & Author', 'Pakistani (Mingora, Swat Valley)',
      '2009 – Present', 'Youngest Nobel Prize laureate ever, winning the 2014 Nobel Peace Prize at age 17',
      'Wrote an anonymous BBC diary as a schoolgirl before surviving a 2012 assassination attempt',
      'Graduated from Oxford University and co-founded the Malala Fund',
      'Author of I Am Malala — "One child, one teacher, one book, one pen can change the world" (Initials: M. Y.)'
    ]);

  add('Greta Thunberg', ['World Leaders', 'Celebrities'], ['greta', 'thunberg'],
    'Swedish climate activist who sparked the global Fridays for Future school strikes.', [
      'Female', '23 years old', '1.50 m (4\'11")', 'Climate Activist', 'Swedish (Stockholm, Sweden)',
      '2018 – Present', 'Named Time Person of the Year (2019) at age 16 — the youngest ever chosen',
      'Began a solo school strike outside the Swedish parliament with a hand-painted wooden sign',
      'Sailed across the Atlantic on a zero-emissions yacht to address the United Nations',
      'Addressed world leaders at the UN with her viral "How dare you!" speech (Initials: G. T.)'
    ]);

  // ==================== HISTORICAL FIGURES ====================
  add('Albert Einstein', ['History'], ['einstein'],
    'German-born theoretical physicist who revolutionized modern physics with relativity.', [
      'Male', 'Lived 76 years (1879 – 1955)', '1.70 m (5\'7")', 'Theoretical Physicist', 'German-born (Ulm, Germany)',
      '1905 – 1955', 'Won the 1921 Nobel Prize in Physics and developed the theory of relativity',
      'Published four landmark papers in 1905 while working as a Swiss patent clerk',
      'Declined an offer to become President of Israel in 1952 and played the violin',
      'Iconic for wild white hair and the equation E = mc² (Initials: A. E.)'
    ]);

  add('Marie Curie', ['History'], ['curie', 'madame curie'],
    'Trailblazing physicist and chemist — the only person to win Nobel Prizes in two different sciences.', [
      'Female', 'Lived 66 years (1867 – 1934)', '1.52 m (5\'0")', 'Physicist & Chemist', 'Polish-French (Warsaw, Poland)',
      '1891 – 1934', 'First woman to win a Nobel Prize and only person to win in two sciences',
      'Pioneered radioactivity research and discovered polonium and radium',
      'Her original laboratory notebooks remain radioactive to this day',
      'Coined "radioactivity" and won Nobel Prizes in Physics and Chemistry (Initials: M. C.)'
    ]);

  add('Leonardo da Vinci', ['History'], ['da vinci', 'davinci', 'leonardo davinci'],
    'Italian Renaissance polymath whose genius spanned painting, anatomy, and engineering.', [
      'Male', 'Lived 67 years (1452 – 1519)', '1.75 m (5\'9", est.)', 'Renaissance Polymath, Painter & Inventor', 'Italian (Vinci, Republic of Florence)',
      '1466 – 1519', 'Ultimate archetype of the "Renaissance Man" across art, science, and design',
      'Painted the Mona Lisa and The Last Supper, and drew the Vitruvian Man',
      'Filled thousands of notebook pages written backwards in mirror script',
      'Sketched flying machines and painted the world\'s most famous smile (Initials: L. d. V.)'
    ]);

  add('Nikola Tesla', ['History'], ['tesla', 'nicola tesla'],
    'Serbian-American inventor who designed the modern alternating current (AC) power system.', [
      'Male', 'Lived 86 years (1856 – 1943)', '1.88 m (6\'2")', 'Inventor & Electrical Engineer', 'Serbian-American (Smiljan, Austrian Empire)',
      '1881 – 1943', 'Designed the modern alternating current (AC) electricity supply system',
      'Invented the AC induction motor and the high-voltage coil bearing his name',
      'Famously clashed with Thomas Edison during the "War of the Currents"',
      'Inspired the name of the world\'s most famous electric car company (Initials: N. T.)'
    ]);

  add('Cleopatra', ['History', 'World Leaders'], ['cleopatra vii'],
    'Multilingual strategist and last active pharaoh of Ptolemaic Egypt.', [
      'Female', 'Lived 39 years (69 BC – 30 BC)', '1.52 m (5\'0", est.)', 'Pharaoh & Monarch', 'Ptolemaic Egypt (Alexandria)',
      '51 BC – 30 BC', 'Last active ruler of the Ptolemaic Kingdom of Egypt',
      'Formed famed political and romantic alliances with Julius Caesar and Mark Antony',
      'Spoke up to nine languages and was the first of her dynasty to learn Egyptian',
      'Iconic Queen of the Nile before Egypt\'s annexation by Rome (Initial: C.)'
    ]);

  add('Julius Caesar', ['History', 'World Leaders'], ['caesar', 'gaius julius caesar'],
    'Roman general and dictator whose crossing of the Rubicon transformed Rome into an empire.', [
      'Male', 'Lived 55 years (100 BC – 44 BC)', '1.70 m (5\'7", est.)', 'Roman General, Statesman & Dictator', 'Roman Republic (Rome)',
      '69 BC – 44 BC', 'Conquered Gaul, reformed the Roman calendar, and declared "Veni, vidi, vici"',
      'Crossed the Rubicon river sparking civil war, then named dictator for life',
      'Assassinated by senators including Brutus on the Ides of March (44 BC)',
      'The month of July and the titles "Kaiser" and "Tsar" derive from his name (Initials: J. C.)'
    ]);

  add('Alexander the Great', ['History', 'World Leaders'], ['alexander', 'alexander iii of macedon'],
    'Macedonian king who built one of antiquity\'s largest empires by age 30 without losing a battle.', [
      'Male', 'Lived 32 years (356 BC – 323 BC)', '1.55 m (5\'1", est.)', 'King & Military Conqueror', 'Ancient Macedonian (Pella, Greece)',
      '336 BC – 323 BC', 'Undefeated military genius who conquered from Greece and Egypt to northwestern India',
      'Tutored by Aristotle as a boy and tamed his legendary warhorse Bucephalus',
      'Founded over 20 cities named after himself, most famously Alexandria in Egypt',
      'Famously sliced the Gordian Knot and defeated Persian King Darius III (Initials: A. G.)'
    ]);

  add('Napoleon Bonaparte', ['History', 'World Leaders'], ['napoleon', 'bonaparte'],
    'French military genius and Emperor who reshaped Europe and codified modern civil law.', [
      'Male', 'Lived 51 years (1769 – 1821)', '1.68 m (5\'6")', 'Military General & Emperor of the French', 'French (Ajaccio, Corsica)',
      '1793 – 1815', 'Rose from artillery officer to Emperor of France; authored the Napoleonic Code',
      'Won decisive victories at Austerlitz before his fateful 1812 Russian campaign',
      'Exiled first to Elba, returned for the Hundred Days, and died on Saint Helena',
      'Defeated at the Battle of Waterloo in 1815; famed for his bicorne hat (Initials: N. B.)'
    ]);

  add('Genghis Khan', ['History', 'World Leaders'], ['temujin', 'chinggis khan'],
    'Founder of the Mongol Empire, the largest contiguous land empire in human history.', [
      'Male', 'Lived ~65 years (c. 1162 – 1227)', '1.70 m (5\'7", est.)', 'Khan & Conqueror', 'Mongol (Delüün Boldog, Mongolia)',
      '1206 – 1227', 'United the nomadic Mongol tribes and founded the largest contiguous empire ever',
      'Reopened Silk Road trade, instituted religious tolerance, and created a postal relay system',
      'Born Temüjin; his exact burial site in Mongolia remains undiscovered',
      'His title means "Universal Ruler" (Initials: G. K.)'
    ]);

  add('William Shakespeare', ['History'], ['shakespeare'],
    'English playwright and poet widely regarded as the greatest writer in English.', [
      'Male', 'Lived 52 years (1564 – 1616)', '1.70 m (5\'7", est.)', 'Playwright, Poet & Actor', 'English (Stratford-upon-Avon)',
      '1585 – 1613', 'Widely considered the greatest dramatist in the English language',
      'Wrote 39 plays including Hamlet, Macbeth, and Romeo and Juliet, plus 154 sonnets',
      'Co-owned London\'s Globe Theatre and coined hundreds of everyday words',
      'Celebrated around the world as the "Bard of Avon" (Initials: W. S.)'
    ]);

  add('Frida Kahlo', ['History'], ['kahlo', 'frida'],
    'Mexican painter celebrated worldwide for her vivid, deeply personal self-portraits.', [
      'Female', 'Lived 47 years (1907 – 1954)', '1.60 m (5\'3")', 'Painter', 'Mexican (Coyoacán, Mexico City)',
      '1925 – 1954', 'Enduring global icon of modern art, Mexican folk heritage, and feminism',
      'Painted 55 vivid self-portraits including The Two Fridas',
      'Began painting while recovering from a bus accident at 18; married Diego Rivera',
      'Instantly recognized for her bold unibrow and floral headwear (Initials: F. K.)'
    ]);

  add('Isaac Newton', ['History'], ['sir isaac newton', 'newton'],
    'English mathematician and physicist who laid the foundations of classical mechanics.', [
      'Male', 'Lived 84 years (1643 – 1727)', '1.68 m (5\'6", est.)', 'Mathematician, Physicist & Astronomer', 'English (Lincolnshire, England)',
      '1665 – 1727', 'Formulated the laws of motion, universal gravitation, and co-invented calculus',
      'Published Principia Mathematica (1687) and built the first reflecting telescope',
      'Served as Master of the Royal Mint and President of the Royal Society',
      'Legend says a falling apple sparked his theory of gravity (Initials: I. N.)'
    ]);

  add('Charles Darwin', ['History'], ['darwin'],
    'English naturalist whose theory of evolution by natural selection transformed biology.', [
      'Male', 'Lived 73 years (1809 – 1882)', '1.82 m (6\'0")', 'Naturalist & Biologist', 'English (Shrewsbury, Shropshire)',
      '1831 – 1882', 'Published On the Origin of Species (1859), establishing modern evolutionary biology',
      'Sailed five years aboard HMS Beagle studying finches and tortoises in the Galápagos',
      'Buried in Westminster Abbey near Sir Isaac Newton',
      'Bearded scientist behind the phrase "survival of the fittest" concept (Initials: C. D.)'
    ]);

  add('Galileo Galilei', ['History'], ['galileo'],
    'Italian astronomer and physicist called the "father of observational astronomy."', [
      'Male', 'Lived 77 years (1564 – 1642)', '1.70 m (5\'7", est.)', 'Astronomer, Physicist & Engineer', 'Italian (Pisa, Duchy of Florence)',
      '1589 – 1642', 'Improved the telescope and discovered Jupiter\'s four largest moons',
      'Defended heliocentrism (Earth orbiting the Sun), leading to house arrest by the Inquisition',
      'Legend says he dropped spheres from the Leaning Tower of Pisa to study gravity',
      'Reportedly muttered "And yet it moves" after recanting (Initials: G. G.)'
    ]);

  add('Alan Turing', ['History'], ['turing'],
    'British mathematician who cracked Enigma and laid the foundations of computer science & AI.', [
      'Male', 'Lived 41 years (1912 – 1954)', '1.78 m (5\'10")', 'Mathematician & Computer Scientist', 'British (London, England)',
      '1936 – 1954', 'Helped break the Nazi Enigma cipher at Bletchley Park and conceptualized modern computing',
      'Proposed the "Imitation Game" test for machine intelligence and appears on the UK £50 note',
      'Computing\'s highest honor — the ACM Award — is named after him',
      'Portrayed by Benedict Cumberbatch; namesake of the "Turing Test" (Initials: A. T.)'
    ]);

  add('Stephen Hawking', ['History'], ['hawking'],
    'Renowned British cosmologist who illuminated black holes and wrote A Brief History of Time.', [
      'Male', 'Lived 76 years (1942 – 2018)', '1.69 m (5\'6.5")', 'Theoretical Physicist & Cosmologist', 'British (Oxford, England)',
      '1965 – 2018', 'Predicted black holes emit thermal radiation and sold 25M+ copies of A Brief History of Time',
      'Held Isaac Newton\'s Lucasian Professorship of Mathematics at Cambridge for 30 years',
      'Lived over 50 years with ALS, communicating through a distinctive speech synthesizer',
      'Cosmologist famous for "Hawking radiation" and Simpsons cameos (Initials: S. H.)'
    ]);

  add('Thomas Edison', ['History'], ['edison', 'thomas alva edison'],
    'Prolific American inventor who held 1,093 patents including the phonograph and practical light bulb.', [
      'Male', 'Lived 84 years (1847 – 1931)', '1.78 m (5\'10")', 'Inventor & Businessman', 'American (Milan, Ohio / Menlo Park, NJ)',
      '1869 – 1931', 'Held 1,093 U.S. patents and established the first industrial research lab at Menlo Park',
      'Developed the phonograph, motion picture camera, and long-lasting incandescent light bulb',
      'Founded General Electric and rivaled Nikola Tesla in the War of the Currents',
      'Nicknamed "The Wizard of Menlo Park" (Initials: T. E.)'
    ]);

  add('Alexander Graham Bell', ['History'], ['graham bell', 'bell'],
    'Scottish-born inventor awarded the first U.S. patent for the practical telephone.', [
      'Male', 'Lived 75 years (1847 – 1922)', '1.83 m (6\'0")', 'Inventor & Scientist', 'Scottish-Canadian-American (Edinburgh, Scotland)',
      '1871 – 1922', 'Patented the first practical telephone in 1876 and co-founded AT&T',
      'Worked extensively with deaf education — both his mother and wife were deaf',
      'Also co-founded the National Geographic Society and built early hydrofoils',
      'Spoke the first phone words: "Mr. Watson — come here — I want to see you" (Initials: A. G. B.)'
    ]);

  add('Ada Lovelace', ['History'], ['lovelace', 'augusta ada king'],
    '19th-century English mathematician widely recognized as the world\'s first computer programmer.', [
      'Female', 'Lived 36 years (1815 – 1852)', '1.65 m (5\'5", est.)', 'Mathematician & Writer', 'English (London, England)',
      '1833 – 1852', 'Published the first algorithm intended to be executed by a computing machine',
      'Collaborated with Charles Babbage on his proposed mechanical Analytical Engine',
      'Daughter of Romantic poet Lord Byron; foresaw computers creating music and art',
      'The programming language "Ada" is named in her honor (Initials: A. L.)'
    ]);

  add('Neil Armstrong', ['History'], ['armstrong'],
    'American astronaut who became the first human to walk on the Moon.', [
      'Male', 'Lived 82 years (1930 – 2012)', '1.80 m (5\'11")', 'Astronaut & Aerospace Engineer', 'American (Wapakoneta, Ohio)',
      '1955 – 1971', 'Commanded Apollo 11 and stepped onto the lunar surface on July 20, 1969',
      'Flew experimental X-15 rocket planes and commanded Gemini 8 before Apollo 11',
      'Spent 2 hours 31 minutes exploring the Sea of Tranquility alongside Buzz Aldrin',
      'Spoke "That\'s one small step for [a] man, one giant leap for mankind" (Initials: N. A.)'
    ]);

  add('Amelia Earhart', ['History'], ['earhart'],
    'Aviation pioneer and the first woman to fly solo nonstop across the Atlantic Ocean.', [
      'Female', 'Disappeared at age 39 (1897 – 1937)', '1.73 m (5\'8")', 'Aviator & Author', 'American (Atchison, Kansas)',
      '1921 – 1937', 'First woman to fly solo nonstop across the Atlantic Ocean (1932)',
      'Helped form The Ninety-Nines organization for female pilots and wrote bestselling books',
      'Vanished over the central Pacific Ocean near Howland Island during a 1937 round-the-world bid',
      'Iconic leather-jacketed aviatrix whose disappearance remains history\'s great mystery (Initials: A. E.)'
    ]);

  add('Aristotle', ['History'], ['aristoteles'],
    'Ancient Greek philosopher whose writings shaped Western logic, science, and ethics.', [
      'Male', 'Lived 62 years (384 BC – 322 BC)', '1.68 m (5\'6", est.)', 'Philosopher & Polymath', 'Ancient Greek (Stagira, Greece)',
      '367 BC – 322 BC', 'Founded the Lyceum in Athens and systematized formal logic, biology, and ethics',
      'Studied under Plato for 20 years and tutored a young Alexander the Great',
      'Wrote Nicomachean Ethics, Politics, Poetics, and Metaphysics',
      'Third pillar of the classical Greek trio: Socrates, Plato, and ___ (Initial: A.)'
    ]);

  add('Socrates', ['History'], ['sokrates'],
    'Classical Greek philosopher credited as the founder of Western moral philosophy.', [
      'Male', 'Lived ~71 years (c. 470 BC – 399 BC)', '1.65 m (5\'5", est.)', 'Philosopher', 'Ancient Greek (Athens, Greece)',
      '440 BC – 399 BC', 'Pioneered a method of probing questions to uncover truth and expose assumptions',
      'Wrote nothing himself — we know his ideas through his student Plato',
      'Sentenced to death by drinking poison hemlock for "corrupting the youth" of Athens',
      'Declared "The unexamined life is not worth living" (Initial: S.)'
    ]);

  add('Confucius', ['History'], ['kong zi', 'kongzi', 'master kong'],
    'Chinese philosopher whose teachings on ethics and harmony shaped East Asian civilization.', [
      'Male', 'Lived 72 years (551 BC – 479 BC)', '1.80 m (5\'11", est.)', 'Philosopher & Teacher', 'Chinese (State of Lu, Shandong)',
      '520 BC – 479 BC', 'Founded a philosophical tradition emphasizing filial piety, benevolence, and justice',
      'His sayings were compiled by disciples in the classic text The Analects',
      'Championed an early version of the Golden Rule: do not impose on others what you dislike',
      'Chinese sage known in Mandarin as Kongzi (Initial: C.)'
    ]);

  add('Sun Tzu', ['History'], ['sunzi', 'sun wu'],
    'Ancient Chinese military strategist and author of The Art of War.', [
      'Male', 'Lived c. 544 BC – 496 BC', '1.70 m (5\'7", est.)', 'General, Strategist & Philosopher', 'Chinese (State of Qi / Wu)',
      '6th – 5th Century BC', 'Authored the most influential treatise on military strategy in world history',
      'Taught that supreme excellence consists of breaking the enemy\'s resistance without fighting',
      'Still studied today by military academies, business executives, and sports coaches',
      'Author of The Art of War (Initials: S. T.)'
    ]);

  add('Wolfgang Amadeus Mozart', ['History'], ['mozart'],
    'Austrian Classical-era musical prodigy who composed over 600 masterpieces in 35 years.', [
      'Male', 'Lived 35 years (1756 – 1791)', '1.63 m (5\'4")', 'Composer & Pianist', 'Austrian (Salzburg, Austria)',
      '1761 – 1791', 'Composed more than 600 symphonies, concertos, and operas starting at age five',
      'Created The Marriage of Figaro, Don Giovanni, The Magic Flute, and Requiem',
      'Toured European royal courts as a child prodigy alongside his sister Nannerl',
      'Subject of the Oscar-winning film Amadeus (Initials: W. A. M.)'
    ]);

  add('Ludwig van Beethoven', ['History'], ['beethoven'],
    'German composer who revolutionized Western music and wrote his Ninth Symphony while deaf.', [
      'Male', 'Lived 56 years (1770 – 1827)', '1.62 m (5\'4")', 'Composer & Pianist', 'German (Bonn; lived in Vienna)',
      '1782 – 1827', 'Bridged Classical and Romantic eras; composed his greatest works after losing his hearing',
      'Wrote the Fifth Symphony, Ninth Symphony ("Ode to Joy"), Moonlight Sonata, and Für Elise',
      'Sawed the legs off his piano so he could feel the floor vibrations while composing',
      'Famous for the four-note "da-da-da-DUM" opening motif (Initials: L. v. B.)'
    ]);

  add('Vincent van Gogh', ['History'], ['van gogh', 'vangogh'],
    'Dutch Post-Impressionist painter whose expressive brushwork became among the most beloved in art.', [
      'Male', 'Lived 37 years (1853 – 1890)', '1.70 m (5\'7")', 'Painter', 'Dutch (Zundert, Netherlands)',
      '1880 – 1890', 'Created ~2,100 artworks in a decade despite selling almost none in his lifetime',
      'Painted The Starry Night, Sunflowers, Café Terrace at Night, and Bedroom in Arles',
      'Famously severed part of his own left ear during a mental health crisis in Arles',
      'Swirling night-sky master whose brother Theo championed his art (Initials: V. v. G.)'
    ]);

  add('Pablo Picasso', ['History'], ['picasso'],
    'Spanish co-founder of Cubism and one of the most influential artists of the 20th century.', [
      'Male', 'Lived 91 years (1881 – 1973)', '1.63 m (5\'4")', 'Painter, Sculptor & Printmaker', 'Spanish (Málaga, Spain; lived in France)',
      '1895 – 1973', 'Co-founded Cubism and produced over 50,000 artworks across his Blue, Rose, and Cubist periods',
      'Painted the monumental anti-war mural Guernica and Les Demoiselles d\'Avignon',
      'His full baptismal name contains 23 words',
      'Master of fragmented geometric faces and Cubism (Initials: P. P.)'
    ]);

  add('Michelangelo', ['History'], ['michelangelo buonarroti'],
    'Italian High Renaissance sculptor and painter of the Sistine Chapel ceiling and David.', [
      'Male', 'Lived 88 years (1475 – 1564)', '1.60 m (5\'3", est.)', 'Sculptor, Painter & Architect', 'Italian (Caprese, Republic of Florence)',
      '1490 – 1564', 'Created two of the most famous sculptures in history before turning 30',
      'Carved David and the Pietà, painted the Sistine Chapel ceiling, and designed St. Peter\'s dome',
      'Painted The Creation of Adam standing on high scaffolding in Rome for four years',
      'Renaissance master who shares his first name with an orange-masked Ninja Turtle (Initial: M.)'
    ]);

  add('Joan of Arc', ['History'], ['jeanne darc', 'maid of orleans'],
    'French peasant girl who led France to victory at Orléans before being canonized as a saint.', [
      'Female', 'Lived 19 years (c. 1412 – 1431)', '1.58 m (5\'2", est.)', 'Military Leader & Patron Saint', 'French (Domrémy, France)',
      '1429 – 1431', 'Lifted the Siege of Orléans at age 17 during the Hundred Years\' War',
      'Guided Charles VII to his coronation in Reims before being captured and burned at the stake',
      'Declared a national heroine and canonized as a Roman Catholic saint in 1920',
      'Immortalized in armor as "The Maid of Orléans" (Initials: J. A.)'
    ]);

  add('Florence Nightingale', ['History'], ['nightingale'],
    'British social reformer, statistician, and founder of modern nursing.', [
      'Female', 'Lived 90 years (1820 – 1910)', '1.65 m (5\'5")', 'Nurse, Statistician & Reformer', 'British (Born in Florence, Italy)',
      '1850 – 1900', 'Slashed hospital death rates in the Crimean War and founded the first secular nursing school',
      'Pioneered data visualization with her famous polar-area "coxcomb" diagrams',
      'International Nurses Day is celebrated worldwide every year on her birthday (May 12)',
      'Immortalized patrolling dark war wards as "The Lady with the Lamp" (Initials: F. N.)'
    ]);

  add('Anne Frank', ['History'], ['frank'],
    'German-Dutch Jewish diarist whose wartime journal became one of history\'s most read books.', [
      'Female', 'Lived 15 years (1929 – 1945)', '1.60 m (5\'3", est.)', 'Diarist & Writer', 'German-born Dutch (Frankfurt / Amsterdam)',
      '1942 – 1944', 'Her diary has been translated into more than 70 languages and read worldwide',
      'Hid for two years in a secret annex behind a movable bookcase in Amsterdam',
      'Addressed her diary entries to an imaginary friend named "Kitty"',
      'Wrote "In spite of everything, I still believe that people are really good at heart" (Initials: A. F.)'
    ]);

  add('Christopher Columbus', ['History'], ['columbus'],
    'Italian navigator whose 1492 Atlantic voyage initiated lasting contact between Europe and the Americas.', [
      'Male', 'Lived 54 years (1451 – 1506)', '1.80 m (5\'11", est.)', 'Explorer & Navigator', 'Italian (Republic of Genoa; sailed for Spain)',
      '1492 – 1504', 'Completed four transatlantic voyages funded by Spain\'s King Ferdinand and Queen Isabella',
      'Sailed west aboard the Niña, the Pinta, and the Santa María seeking a route to Asia',
      'Made landfall in the Bahamas in October 1492, reshaping world history',
      'Country of Colombia and the U.S. District of Columbia are named after him (Initials: C. C.)'
    ]);

  add('Sigmund Freud', ['History'], ['freud'],
    'Austrian neurologist who founded psychoanalysis and explored the unconscious mind.', [
      'Male', 'Lived 83 years (1856 – 1939)', '1.70 m (5\'7")', 'Neurologist & Psychoanalyst', 'Austrian (Freiberg, Moravia / Vienna)',
      '1886 – 1939', 'Founded psychoanalysis and introduced the concepts of id, ego, and superego',
      'Wrote The Interpretation of Dreams and popularized talk therapy on a consulting couch',
      'Fled Nazi-annexed Vienna for London in 1938',
      'Namesake of an unintended verbal slip revealing hidden thoughts (Initials: S. F.)'
    ]);

  add('Karl Marx', ['History'], ['marx'],
    'German philosopher and economist whose writings laid the foundation of Marxism.', [
      'Male', 'Lived 64 years (1818 – 1883)', '1.75 m (5\'9")', 'Philosopher, Economist & Sociologist', 'German (Trier, Prussia; lived in London)',
      '1843 – 1883', 'Co-authored The Communist Manifesto (1848) and wrote Das Kapital',
      'Collaborated closely for decades with Friedrich Engels while researching in the British Museum',
      'Buried in Highgate Cemetery in London beneath a massive bust',
      'Bearded theorist who wrote "Workers of the world, unite!" (Initials: K. M.)'
    ]);

  add('Louis Pasteur', ['History'], ['pasteur'],
    'French microbiologist who pioneered germ theory, vaccines, and pasteurization.', [
      'Male', 'Lived 72 years (1822 – 1895)', '1.63 m (5\'4")', 'Chemist & Microbiologist', 'French (Dole, Jura, France)',
      '1848 – 1895', 'Developed the first vaccines for rabies and anthrax and disproved spontaneous generation',
      'Created the heat-treatment process that makes milk and beverages safe from bacteria',
      'Founded the world-famous Pasteur Institute in Paris in 1887',
      'His surname lives on every milk carton as "pasteurized" (Initials: L. P.)'
    ]);

  add('Jane Austen', ['History'], ['austen'],
    'English novelist celebrated for razor-sharp social comedy and timeless romance.', [
      'Female', 'Lived 41 years (1775 – 1817)', '1.70 m (5\'7", est.)', 'Novelist', 'English (Steventon, Hampshire)',
      '1811 – 1817', 'Published six enduring classics of English literature anonymously in her lifetime',
      'Wrote Pride and Prejudice, Sense and Sensibility, Emma, and Persuasion',
      'Featured on the Bank of England £10 banknote',
      'Created Elizabeth Bennet and Mr. Darcy (Initials: J. A.)'
    ]);

  add('Charles Dickens', ['History'], ['dickens'],
    'Victorian England\'s most celebrated novelist who created Scrooge and Oliver Twist.', [
      'Male', 'Lived 58 years (1812 – 1870)', '1.73 m (5\'8")', 'Novelist & Social Critic', 'English (Portsmouth, England)',
      '1836 – 1870', 'Serialized massive bestsellers that spotlighted poverty and inspired social reform',
      'Wrote A Christmas Carol, Oliver Twist, Great Expectations, and A Tale of Two Cities',
      'Worked in a boot-blacking factory at age 12 after his father was sent to debtors\' prison',
      'Opened a classic novel with "It was the best of times, it was the worst of times" (Initials: C. D.)'
    ]);

  add('Rosalind Franklin', ['History'], ['franklin'],
    'British X-ray crystallographer whose "Photo 51" proved crucial to uncovering DNA\'s double helix.', [
      'Female', 'Lived 37 years (1920 – 1958)', '1.65 m (5\'5")', 'Chemist & X-Ray Crystallographer', 'British (London, England)',
      '1945 – 1958', 'Captured X-ray diffraction "Photo 51", revealing the double-helix structure of DNA',
      'Also pioneered groundbreaking structural research on RNA, coal, and viruses',
      'Passed away before the 1962 Nobel Prize for DNA was awarded to Watson, Crick, and Wilkins',
      'European Space Agency named its Mars rover in her honor (Initials: R. F.)'
    ]);

  add('Nikolaus Copernicus', ['History'], ['copernicus', 'nicolaus copernicus'],
    'Polish Renaissance astronomer who placed the Sun rather than Earth at the center of the universe.', [
      'Male', 'Lived 70 years (1473 – 1543)', '1.70 m (5\'7", est.)', 'Mathematician & Astronomer', 'Polish (Toruń, Royal Prussia)',
      '1514 – 1543', 'Formulated the heliocentric model of the solar system, launching the Scientific Revolution',
      'Published De revolutionibus orbium coelestium just before his death in 1543',
      'Also practiced medicine, economics, and served as a cathedral canon',
      'Chemical element 112 (Copernicium) is named after him (Initials: N. C.)'
    ]);

  add('Marco Polo', ['History'], ['polo'],
    'Venetian merchant whose 24-year journey through Asia inspired generations of explorers.', [
      'Male', 'Lived 69 years (1254 – 1324)', '1.70 m (5\'7", est.)', 'Merchant, Explorer & Writer', 'Venetian / Italian (Venice)',
      '1271 – 1295', 'Traveled along the Silk Road and served 17 years at the court of Kublai Khan',
      'Dictated The Travels of Marco Polo while imprisoned in Genoa',
      'Introduced Europeans to paper money, coal, and the vastness of China',
      'His name is shouted in a famous swimming pool tag game (Initials: M. P.)'
    ]);

  add('Wright Brothers', ['History'], ['orville wright', 'wilbur wright', 'the wright brothers'],
    'Bicycle-making siblings who achieved the first powered, controlled airplane flight.', [
      'Male (Two Brothers)', 'Wilbur (1867–1912) & Orville (1871–1948)', '1.79 m & 1.75 m', 'Aviation Pioneers & Inventors', 'American (Dayton, Ohio)',
      '1899 – 1912', 'Achieved the first sustained powered heavier-than-air flight on December 17, 1903',
      'Invented three-axis aerodynamic control and tested gliders at Kitty Hawk, North Carolina',
      'First flight lasted 12 seconds and covered 120 feet — shorter than a Boeing 747\'s wingspan',
      'Famous bicycle-shop siblings from Ohio who gave humanity wings (Initials: W. B.)'
    ]);
})();
