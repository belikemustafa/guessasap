/* ==========================================================================
   GuessASAP Expansion Dataset — World Leaders, Politicians & Historical Figures
   ========================================================================== */

(function () {
  window.GUESSASAP_PEOPLE = window.GUESSASAP_PEOPLE || [];
  const add = (name, categories, aliases, summary, clues, difficulty) => {
    window.GUESSASAP_PEOPLE.push({ name, category: categories[0], categories, aliases, summary, clues, difficulty });
  };

  // ==================== WORLD LEADERS & POLITICIANS (40) ====================

  // --- Easy World Leaders (9) ---
  add('Bill Clinton', ['World Leaders'], ['william clinton', 'william jefferson clinton'],
    '42nd President of the United States who presided over a historic 1990s economic expansion.', [
      'Male', '80 years old', '1.88 m (6\'2")', 'Politician, Lawyer & Former President', 'American (Hope, Arkansas)',
      '1977 – Present', 'Served two terms as 42nd U.S. President (1993–2001) after five terms as Governor of Arkansas',
      'Signed NAFTA, the Family and Medical Leave Act, and oversaw the first federal budget surplus in decades',
      'Played the saxophone on The Arsenio Hall Show during his 1992 presidential campaign',
      'Married to former Secretary of State Hillary and founded a major global philanthropic foundation (Initials: B. C.)'
    ], 'easy');

  add('George W. Bush', ['World Leaders'], ['george bush', 'dubya', 'george walker bush'],
    '43rd President of the United States who led the nation after the September 11 attacks.', [
      'Male', '80 years old', '1.82 m (5\'11.5")', 'Politician & Former President', 'American (New Haven, Connecticut / Texas)',
      '1995 – 2009', 'Served as 43rd U.S. President (2001–2009) and previously Governor of Texas',
      'Created the Department of Homeland Security, signed No Child Left Behind, and launched PEPFAR in Africa',
      'Son of the 41st U.S. President and former managing partner of the Texas Rangers baseball team',
      'Took up portrait painting in retirement; widely nicknamed "Dubya" (Initials: G. W. B.)'
    ], 'easy');

  add('Jimmy Carter', ['World Leaders', 'History'], ['carter', 'james earl carter'],
    '39th President of the United States, Nobel Peace Prize laureate, and lifelong humanitarian.', [
      'Male', 'Lived 100 years (1924 – 2024)', '1.77 m (5\'9.5")', 'Statesman, Humanitarian & Former President', 'American (Plains, Georgia)',
      '1963 – 2024', 'Longest-lived U.S. President in history and winner of the 2002 Nobel Peace Prize',
      'Brokered the historic 1978 Camp David Accords between Egypt and Israel',
      'Built thousands of homes for Habitat for Humanity well into his nineties and nearly eradicated Guinea worm disease',
      'Former Georgia peanut farmer who served one term from 1977 to 1981 (Initials: J. C.)'
    ], 'easy');

  add('Richard Nixon', ['World Leaders', 'History'], ['nixon', 'richard milhous nixon'],
    '37th President of the United States who opened diplomatic ties with China and resigned over Watergate.', [
      'Male', 'Lived 81 years (1913 – 1994)', '1.82 m (5\'11.5")', 'Politician, Lawyer & 37th U.S. President', 'American (Yorba Linda, California)',
      '1947 – 1974', 'Only U.S. president in history to resign from office (August 1974)',
      'Made a groundbreaking 1972 visit to China, signed SALT I, and established the EPA',
      'Previously served two terms as Vice President under Dwight D. Eisenhower',
      'Famous for flashing twin V-for-victory signs and declaring "I am not a crook" (Initials: R. N.)'
    ], 'easy');

  add('Dwight D. Eisenhower', ['World Leaders', 'History'], ['eisenhower', 'ike'],
    'Five-star WWII Supreme Allied Commander and 34th President of the United States.', [
      'Male', 'Lived 78 years (1890 – 1969)', '1.79 m (5\'10.5")', 'Five-Star General & 34th U.S. President', 'American (Denison, Texas / Abilene, Kansas)',
      '1915 – 1961', 'Directed the D-Day invasion of Normandy as Supreme Commander of Allied Expeditionary Forces',
      'Launched the U.S. Interstate Highway System and signed the legislation creating NASA',
      'Warned the nation in his 1961 farewell address against the "military-industrial complex"',
      'Won two landslide elections with the catchy slogan "I Like Ike" (Initials: D. D. E.)'
    ], 'easy');

  add('Queen Victoria', ['World Leaders', 'History'], ['victoria', 'alexandrina victoria'],
    'Monarch of the United Kingdom whose 63-year reign defined the 19th-century Victorian era.', [
      'Female', 'Lived 81 years (1819 – 1901)', '1.52 m (5\'0")', 'Monarch & Empress of India', 'British (Kensington Palace, London)',
      '1837 – 1901', 'Ascended the British throne at age 18 and reigned for 63 years during the height of the British Empire',
      'Oversaw the Industrial Revolution\'s peak, global railway expansion, and the 1851 Great Exhibition',
      'Wore black mourning clothes for 40 years following the death of her husband, Prince Albert',
      'Known as the "Grandmother of Europe" and namesake of an entire historical era (Initials: Q. V.)'
    ], 'easy');

  add('King Henry VIII', ['World Leaders', 'History'], ['henry viii', 'henry the eighth', 'king henry'],
    'Tudor King of England famed for his six marriages and breaking with the Catholic Church.', [
      'Male', 'Lived 55 years (1491 – 1547)', '1.88 m (6\'2")', 'Monarch', 'English (Greenwich, England)',
      '1509 – 1547', 'Initiated the English Reformation and declared himself Supreme Head of the Church of England',
      'Expanded the Royal Navy and fathered future monarchs Edward VI, Mary I, and Elizabeth I',
      'Married six times in pursuit of a male heir, inspiring the rhyme "divorced, beheaded, died..."',
      'Larger-than-life Tudor king immortalized in Hans Holbein\'s towering portrait (Initials: K. H.)'
    ], 'easy');

  add('Fidel Castro', ['World Leaders', 'History'], ['castro', 'fidel alejandro castro'],
    'Cuban revolutionary leader who governed Cuba as Prime Minister and President for nearly five decades.', [
      'Male', 'Lived 90 years (1926 – 2016)', '1.91 m (6\'3")', 'Revolutionary & Head of State', 'Cuban (Birán, Cuba)',
      '1953 – 2008', 'Overthrew Fulgencio Batista in 1959 and established the Western Hemisphere\'s first communist state',
      'Stood at the center of the 1961 Bay of Pigs invasion and the 1962 Cuban Missile Crisis',
      'Holds the Guinness record for the longest speech ever delivered at the UN (4 hours 29 minutes)',
      'Iconic for olive-green fatigues, thick beard, and Cuban cigars (Initials: F. C.)'
    ], 'easy');

  add('Mao Zedong', ['World Leaders', 'History'], ['mao', 'chairman mao', 'mao tse-tung'],
    'Chinese communist revolutionary and founding father of the People\'s Republic of China.', [
      'Male', 'Lived 82 years (1893 – 1976)', '1.80 m (5\'11")', 'Revolutionary, Political Theorist & Head of State', 'Chinese (Shaoshan, Hunan)',
      '1921 – 1976', 'Proclaimed the founding of the People\'s Republic of China from Tiananmen in October 1949',
      'Led the Long March, shaped Chinese communism, and authored the widely printed Little Red Book',
      'Launched both the Great Leap Forward and the Cultural Revolution with profound historical impact',
      'His giant portrait still overlooks Tiananmen Square in Beijing; known as "The Great Helmsman" (Initials: M. Z.)'
    ], 'easy');

  // --- Hard World Leaders (31) ---
  add('Harry S. Truman', ['World Leaders', 'History'], ['truman', 'harry truman'],
    '33rd President of the United States who guided the end of WWII and shaped early Cold War policy.', [
      'Male', 'Lived 88 years (1884 – 1972)', '1.75 m (5\'9")', 'Statesman & 33rd U.S. President', 'American (Lamar, Missouri)',
      '1935 – 1953', 'Assumed the presidency upon FDR\'s death in 1945 and authorized the atomic bombings of Hiroshima and Nagasaki',
      'Implemented the Marshall Plan, helped found NATO, and desegregated the U.S. armed forces',
      'Pulled off the iconic 1948 election upset holding up a famously wrong Chicago newspaper headline',
      'Kept a famous plaque on his Oval Office desk declaring "The Buck Stops Here!" (Initials: H. S. T.)'
    ], 'hard');

  add('Lyndon B. Johnson', ['World Leaders', 'History'], ['lbj', 'lyndon johnson'],
    '36th President of the United States who signed landmark civil rights legislation and escalated Vietnam.', [
      'Male', 'Lived 64 years (1908 – 1973)', '1.92 m (6\'3.5")', 'Politician & 36th U.S. President', 'American (Stonewall, Texas)',
      '1937 – 1969', 'Sworn in aboard Air Force One in Dallas in 1963 and won the 1964 election in a historic landslide',
      'Signed the Civil Rights Act of 1964, Voting Rights Act of 1965, Medicare, and Medicaid',
      'Notorious for using his towering 6\'3.5" frame to lean inches from lawmakers in a signature persuasive tactic',
      'Texan legislative powerhouse known universally by three initials (Initials: L. B. J.)'
    ], 'hard');

  add('John Adams', ['World Leaders', 'History'], ['adams'],
    'Founding Father, 1st Vice President, and 2nd President of the United States.', [
      'Male', 'Lived 90 years (1735 – 1826)', '1.70 m (5\'7")', 'Lawyer, Diplomat & 2nd U.S. President', 'American (Braintree, Massachusetts)',
      '1774 – 1801', 'First U.S. President to live in the White House and a leading voice for independence in 1776',
      'Defended British soldiers after the Boston Massacre on principle and helped negotiate the Treaty of Paris',
      'Father of the 6th U.S. President and husband to influential letter-writer Abigail',
      'Died hours after his rival-turned-friend Thomas Jefferson on July 4, 1826 (Initials: J. A.)'
    ], 'hard');

  add('Alexander Hamilton', ['World Leaders', 'History'], ['alex hamilton', 'a hamilton'],
    'Founding Father, first U.S. Secretary of the Treasury, and architect of America\'s financial system.', [
      'Male', 'Lived 49 years (1755 – 1804)', '1.70 m (5\'7")', 'Statesman, Economist & Founding Father', 'Caribbean-born American (Nevis / New York)',
      '1775 – 1804', 'Established the First Bank of the United States, the U.S. Mint, and the Coast Guard',
      'Wrote 51 of the 85 Federalist Papers defending the ratification of the U.S. Constitution',
      'Killed in an 1804 pistol duel in Weehawken, New Jersey, by sitting Vice President Aaron Burr',
      'Appears on the U.S. $10 bill and inspired Lin-Manuel Miranda\'s smash hip-hop Broadway musical (Initials: A. H.)'
    ], 'hard');

  add('Ulysses S. Grant', ['World Leaders', 'History'], ['grant', 'ulysses grant'],
    'Commanding General who won the American Civil War and 18th President of the United States.', [
      'Male', 'Lived 63 years (1822 – 1885)', '1.73 m (5\'8")', 'Military General & 18th U.S. President', 'American (Point Pleasant, Ohio)',
      '1843 – 1877', 'Accepted Robert E. Lee\'s surrender at Appomattox Court House in April 1865',
      'Created the Department of Justice and fought to enforce Reconstruction and voting rights',
      'Completed his acclaimed Personal Memoirs days before dying of throat cancer, published by Mark Twain',
      'Appears on the U.S. $50 bill and earned the moniker "Unconditional Surrender" (Initials: U. S. G.)'
    ], 'hard');

  add('Woodrow Wilson', ['World Leaders', 'History'], ['wilson', 'thomas woodrow wilson'],
    '28th President of the United States who led the nation during World War I and championed the League of Nations.', [
      'Male', 'Lived 67 years (1856 – 1924)', '1.80 m (5\'11")', 'Academic, Statesman & 28th U.S. President', 'American (Staunton, Virginia)',
      '1902 – 1921', 'Only U.S. president to hold a PhD; won the 1919 Nobel Peace Prize for founding the League of Nations',
      'Signed the Federal Reserve Act and outlined the Fourteen Points peace blueprint after World War I',
      'Previously served as President of Princeton University and Governor of New Jersey',
      'Led America into WWI pledging to make the world "safe for democracy" (Initials: W. W.)'
    ], 'hard');

  add('Alexandria Ocasio-Cortez', ['World Leaders'], ['aoc', 'ocasio-cortez', 'alexandria ocasio cortez'],
    'Progressive U.S. Representative from New York and the youngest woman ever elected to Congress.', [
      'Female', '37 years old', '1.63 m (5\'4")', 'Politician & U.S. Representative', 'American (The Bronx, New York City)',
      '2018 – Present', 'Became the youngest woman ever elected to the U.S. Congress at age 29 in 2018',
      'Co-authored the Green New Deal resolution and became a prominent voice of the congressional "Squad"',
      'Worked as a bartender and waitress in Manhattan before pulling off a stunning primary upset',
      'Widely known on social media and Capitol Hill by her three-letter initials (Initials: A. O. C.)'
    ], 'hard');

  add('JD Vance', ['World Leaders'], ['vance', 'j. d. vance', 'james david vance'],
    'Author of Hillbilly Elegy, former U.S. Senator from Ohio, and 50th Vice President of the United States.', [
      'Male', '42 years old', '1.88 m (6\'2")', 'Politician, Author & Vice President', 'American (Middletown, Ohio)',
      '2016 – Present', 'Sworn in as the 50th Vice President of the United States in January 2025 at age 40',
      'Wrote the 2016 bestselling memoir Hillbilly Elegy about growing up in the Appalachian Rust Belt',
      'Served in the U.S. Marine Corps as a combat correspondent in Iraq before graduating from Yale Law School',
      'First Millennial elected to the U.S. vice presidency, running alongside Donald Trump (Initials: J. D. V.)'
    ], 'hard');

  add('Tony Blair', ['World Leaders'], ['blair', 'anthony blair', 'sir tony blair'],
    'Former Prime Minister of the United Kingdom who led New Labour to three straight election victories.', [
      'Male', '73 years old', '1.83 m (6\'0")', 'Politician & Former Prime Minister', 'British (Edinburgh, Scotland)',
      '1983 – Present', 'Served ten years as UK Prime Minister (1997–2007), Labour\'s longest-serving PM',
      'Helped broker the historic 1998 Good Friday Agreement bringing peace to Northern Ireland',
      'Introduced the UK national minimum wage and devolved parliaments in Scotland and Wales, while facing backlash over the 2003 Iraq War',
      'Fronted an Oxford student rock band called Ugly Rumours before entering Downing Street (Initials: T. B.)'
    ], 'hard');

  add('Boris Johnson', ['World Leaders'], ['boris', 'alexander boris de pfeffel johnson'],
    'Former Prime Minister of the United Kingdom who oversaw Brexit and the COVID-19 response.', [
      'Male', '62 years old', '1.75 m (5\'9")', 'Politician, Journalist & Former Prime Minister', 'British (Born in New York City)',
      '1987 – Present', 'Served as UK Prime Minister (2019–2022) after two terms as Mayor of London',
      'Delivered the UK\'s formal exit from the European Union in 2020 with the slogan "Get Brexit Done"',
      'Once got famously stranded dangling from a zip line holding Union Jack flags during the 2012 Olympics',
      'Immediately recognizable for his trademark tousled blond hair and classical Latin quips (Initials: B. J.)'
    ], 'hard');

  add('Clement Attlee', ['World Leaders', 'History'], ['attlee'],
    'Post-WWII Prime Minister of the United Kingdom who built the NHS and modern British welfare state.', [
      'Male', 'Lived 84 years (1883 – 1967)', '1.71 m (5\'7.5")', 'Statesman & Prime Minister', 'British (Putney, London)',
      '1922 – 1955', 'Defeated Winston Churchill in the 1945 landslide to become UK Prime Minister (1945–1951)',
      'Created the National Health Service (NHS), oversaw Indian independence in 1947, and helped found NATO',
      'Served as Churchill\'s loyal Deputy Prime Minister throughout World War II',
      'Soft-spoken reformer repeatedly voted by historians as Britain\'s greatest 20th-century PM (Initials: C. A.)'
    ], 'hard');

  add('Otto von Bismarck', ['World Leaders', 'History'], ['bismarck', 'iron chancellor'],
    'Prussian statesman who engineered the 1871 unification of Germany and served as its first Chancellor.', [
      'Male', 'Lived 83 years (1815 – 1898)', '1.90 m (6\'3")', 'Statesman & First German Chancellor', 'German (Schönhausen, Prussia)',
      '1847 – 1890', 'United dozens of German states into the German Empire in 1871 after three decisive wars',
      'Masterminded European "Realpolitik" diplomacy and introduced the world\'s first state pension and health insurance',
      'A famed WWII German battleship and the capital city of North Dakota are both named after him',
      'Famed for his spiked Pickelhaube helmet and "Blood and Iron" speech as the "Iron Chancellor" (Initials: O. v. B.)'
    ], 'hard');

  add('Helmut Kohl', ['World Leaders', 'History'], ['kohl'],
    'Longest-serving post-war German Chancellor who steered the historic reunification of Germany.', [
      'Male', 'Lived 87 years (1930 – 2017)', '1.93 m (6\'4")', 'Statesman & German Chancellor', 'German (Ludwigshafen, Germany)',
      '1959 – 2002', 'Served 16 years as Chancellor (1982–1998) and oversaw the 1990 reunification of East and West Germany',
      'Co-architect of the Maastricht Treaty and the introduction of the Euro single currency alongside François Mitterrand',
      'Held hands with Mitterrand at the Verdun battlefield in an iconic 1984 symbol of Franco-German reconciliation',
      'Towering Christian Democrat honored as an "Honorary Citizen of Europe" (Initials: H. K.)'
    ], 'hard');

  add('Charles de Gaulle', ['World Leaders', 'History'], ['de gaulle', 'general de gaulle'],
    'WWII leader of Free France and founding President of the French Fifth Republic.', [
      'Male', 'Lived 79 years (1890 – 1970)', '1.96 m (6\'5")', 'Military General & French President', 'French (Lille, France)',
      '1912 – 1969', 'Rallied French resistance from London in June 1940 and later served as President of France (1959–1969)',
      'Drafted the Fifth Republic constitution, developed France\'s independent nuclear deterrent, and ended the Algerian War',
      'At 6 feet 5 inches, he towered over fellow Allied leaders and survived over 30 assassination attempts',
      'Paris\'s main international airport and France\'s flagship nuclear aircraft carrier bear his name (Initials: C. d. G.)'
    ], 'hard');

  add('Ursula von der Leyen', ['World Leaders'], ['von der leyen', 'vdl'],
    'German physician and politician serving as the first female President of the European Commission.', [
      'Female', '68 years old', '1.61 m (5\'3.5")', 'Physician, Politician & EU President', 'German (Born in Ixelles, Belgium)',
      '2003 – Present', 'Became the first female President of the European Commission in 2019 and won a second term in 2024',
      'Spearheaded the European Green Deal, NextGenerationEU recovery fund, and EU vaccine procurement',
      'Previously served as Germany\'s first female Minister of Defense under Angela Merkel and raised seven children',
      'Fluent in German, French, and English, leading the EU\'s executive branch from Brussels (Initials: U. v. d. L.)'
    ], 'hard');

  add('António Guterres', ['World Leaders'], ['guterres', 'antonio guterres'],
    'Portuguese statesman serving as the ninth Secretary-General of the United Nations.', [
      'Male', '77 years old', '1.78 m (5\'10")', 'Diplomat & UN Secretary-General', 'Portuguese (Lisbon, Portugal)',
      '1976 – Present', 'Serving as 9th Secretary-General of the United Nations since January 2017',
      'Previously led Portugal as Prime Minister (1995–2002) and served a decade as UN High Commissioner for Refugees',
      'Trained as an electrical engineer and physics teacher before entering politics after Portugal\'s Carnation Revolution',
      'Warned the world that "the era of global boiling has arrived" from the UN podium (Initials: A. G.)'
    ], 'hard');

  add('Kofi Annan', ['World Leaders', 'History'], ['annan'],
    'Ghanaian diplomat who served as seventh UN Secretary-General and won the 2001 Nobel Peace Prize.', [
      'Male', 'Lived 80 years (1938 – 2018)', '1.78 m (5\'10")', 'Diplomat & UN Secretary-General', 'Ghanaian (Kumasi, Ghana)',
      '1962 – 2018', 'First Black African elected Secretary-General of the United Nations (1997–2006)',
      'Championed the Millennium Development Goals, the Global Fund against AIDS, and won the 2001 Nobel Peace Prize',
      'Spent over 40 years rising through the UN ranks, later chairing The Elders group founded by Nelson Mandela',
      'Soft-spoken, silver-bearded diplomat remembered as a moral voice for multilateralism (Initials: K. A.)'
    ], 'hard');

  add('Mark Carney', ['World Leaders'], ['carney'],
    'Economist, former Governor of the Banks of Canada and England, and Prime Minister of Canada.', [
      'Male', '61 years old', '1.75 m (5\'9")', 'Economist, Central Banker & Prime Minister', 'Canadian (Fort Smith, Northwest Territories)',
      '1995 – Present', 'Became 24th Prime Minister of Canada in 2025 after leading the Liberal Party',
      'Only person in history to serve as Governor of two G7 central banks — the Bank of Canada and Bank of England',
      'Played ice hockey as a backup goalie at Harvard University before earning his doctorate at Oxford',
      'Steered Canada through the 2008 financial crisis and later became a UN climate finance envoy (Initials: M. C.)'
    ], 'hard');

  add('Claudia Sheinbaum', ['World Leaders'], ['sheinbaum', 'claudia sheinbaum pardo'],
    'Climate scientist and former Mexico City Mayor elected as Mexico\'s first female President.', [
      'Female', '64 years old', '1.62 m (5\'4")', 'Climate Scientist & President of Mexico', 'Mexican (Mexico City, Mexico)',
      '2000 – Present', 'Became the first female President in Mexico\'s 200-year history in October 2024',
      'Served as Head of Government of Mexico City (2018–2023) and expanded green public transit',
      'Holds a PhD in energy engineering and contributed to the UN IPCC panel that shared the 2007 Nobel Peace Prize',
      'Succeeded Andrés Manuel López Obrador as leader of the Morena movement (Initials: C. S.)'
    ], 'hard');

  add('Javier Milei', ['World Leaders'], ['milei'],
    'Libertarian economist and television commentator elected President of Argentina in 2023.', [
      'Male', '56 years old', '1.78 m (5\'10")', 'Economist & President of Argentina', 'Argentine (Buenos Aires, Argentina)',
      '2021 – Present', 'Sworn in as President of Argentina in December 2023 on a platform of radical fiscal shock therapy',
      'Slashed government ministries and public spending in a bid to tame Argentina\'s chronic inflation',
      'Played youth goalkeeper for Chacarita Juniors and fronted a Rolling Stones cover band before politics',
      'Became globally famous for revving a chainsaw at rallies and shouting "Viva la libertad, carajo!" (Initials: J. M.)'
    ], 'hard');

  add('Nayib Bukele', ['World Leaders'], ['bukele'],
    'Millennial President of El Salvador known for his sweeping security crackdown and Bitcoin adoption.', [
      'Male', '45 years old', '1.75 m (5\'9")', 'Politician & President of El Salvador', 'Salvadoran (San Salvador, El Salvador)',
      '2012 – Present', 'Elected President of El Salvador in 2019 at age 37 and re-elected by a massive margin in 2024',
      'Made El Salvador the first country to adopt Bitcoin as legal tender and built the CECOT mega-prison',
      'Dramatically reduced El Salvador\'s homicide rate through a nationwide anti-gang state of exception',
      'Known for backward baseball caps, leather jackets, and calling himself "world\'s coolest dictator" online (Initials: N. B.)'
    ], 'hard');

  add('Anthony Albanese', ['World Leaders'], ['albanese', 'albo'],
    'Longtime Labor politician serving as the 31st Prime Minister of Australia.', [
      'Male', '63 years old', '1.78 m (5\'10")', 'Politician & Prime Minister of Australia', 'Australian (Sydney, Australia)',
      '1996 – Present', 'Became 31st Prime Minister of Australia in May 2022, ending nine years of Coalition rule',
      'Led Australia\'s push on renewable energy targets, childcare reform, and stabilizing ties with China and Pacific neighbors',
      'Raised in public housing in Sydney by a single mother and occasionally DJs Australian indie rock sets',
      'Passionate South Sydney Rabbitohs rugby league fan widely nicknamed "Albo" (Initials: A. A.)'
    ], 'hard');

  add('Mohammed bin Salman', ['World Leaders'], ['mbs', 'mohammed bin salman al saud'],
    'Crown Prince and Prime Minister of Saudi Arabia driving the Vision 2030 transformation.', [
      'Male', '41 years old', '1.86 m (6\'1")', 'Crown Prince & Prime Minister', 'Saudi Arabian (Riyadh, Saudi Arabia)',
      '2015 – Present', 'Appointed Crown Prince in 2017 and Prime Minister of Saudi Arabia in 2022',
      'Architected the Saudi Vision 2030 plan to diversify the kingdom beyond oil, including NEOM and global sports investments',
      'Oversaw social reforms lifting the ban on women driving and reopening cinemas while consolidating political authority',
      'Widely referred to in global media and diplomacy by his three-letter initials "MBS" (Initials: M. b. S.)'
    ], 'hard');

  add('Gamal Abdel Nasser', ['World Leaders', 'History'], ['nasser'],
    'Second President of Egypt and the charismatic champion of mid-20th-century Pan-Arabism.', [
      'Male', 'Lived 52 years (1918 – 1970)', '1.83 m (6\'0")', 'Military Officer & President of Egypt', 'Egyptian (Alexandria, Egypt)',
      '1952 – 1970', 'Led the 1952 Egyptian Revolution ending the monarchy and served as President from 1956 to 1970',
      'Nationalized the Suez Canal in 1956, built the Aswan High Dam, and co-founded the Non-Aligned Movement',
      'His 1970 funeral in Cairo drew an estimated five million mourners — one of the largest gatherings in history',
      'Towering icon of Arab nationalism whose legacy still shapes Middle Eastern politics (Initials: G. A. N.)'
    ], 'hard');

  add('Golda Meir', ['World Leaders', 'History'], ['meir', 'golda mabovitch'],
    'Fourth Prime Minister of Israel and one of the world\'s first elected female heads of government.', [
      'Female', 'Lived 80 years (1898 – 1978)', '1.65 m (5\'5")', 'Stateswoman & Prime Minister of Israel', 'Ukrainian-born Israeli (Kyiv / Milwaukee / Jerusalem)',
      '1948 – 1974', 'Signatory of Israel\'s 1948 Declaration of Independence and Prime Minister from 1969 to 1974',
      'Led Israel through the Munich Olympics aftermath and the 1973 Yom Kippur War',
      'Grew up in Milwaukee, Wisconsin, and worked as a schoolteacher before moving to a kibbutz',
      'Called the "Iron Lady" of Israeli politics years before Margaret Thatcher earned the nickname (Initials: G. M.)'
    ], 'hard');

  add('Deng Xiaoping', ['World Leaders', 'History'], ['deng', 'teng hsiao-ping'],
    'Paramount leader of China whose "Reform and Opening-Up" launched modern China\'s economic rise.', [
      'Male', 'Lived 92 years (1904 – 1997)', '1.50 m (4\'11")', 'Statesman & Paramount Leader of China', 'Chinese (Guang\'an, Sichuan)',
      '1929 – 1992', 'Guided China\'s transition to a socialist market economy (1978–1989), lifting hundreds of millions out of poverty',
      'Established Special Economic Zones like Shenzhen and negotiated the 1997 "One Country, Two Systems" handover of Hong Kong',
      'Survived three political purges during the Mao era before emerging as China\'s preeminent reformer',
      'Famous for the pragmatic maxim: "It doesn\'t matter whether a cat is black or white, as long as it catches mice" (Initials: D. X.)'
    ], 'hard');

  add('Sun Yat-sen', ['World Leaders', 'History'], ['sun zhongshan', 'sun wen'],
    'Physician and revolutionary revered as the founding father of the Republic of China.', [
      'Male', 'Lived 58 years (1866 – 1925)', '1.68 m (5\'6")', 'Physician, Revolutionary & Founding President', 'Chinese (Xiangshan, Guangdong)',
      '1894 – 1925', 'Played the pivotal role in ending over 2,000 years of imperial dynastic rule in the 1911 Xinhai Revolution',
      'Served as first provisional President of the Republic of China and formulated the Three Principles of the People',
      'Educated in Honolulu and Hong Kong; uniquely honored on both sides of the Taiwan Strait',
      'Inspired the collared tunic widely known in the West as the Mao suit and in China as the Zhongshan suit (Initials: S. Y. S.)'
    ], 'hard');

  add('Ho Chi Minh', ['World Leaders', 'History'], ['uncle ho', 'nguyen sinh cung'],
    'Vietnamese revolutionary leader who founded the Democratic Republic of Vietnam.', [
      'Male', 'Lived 79 years (1890 – 1969)', '1.65 m (5\'5")', 'Revolutionary & President of North Vietnam', 'Vietnamese (Nghệ An, Vietnam)',
      '1919 – 1969', 'Proclaimed Vietnamese independence in Hanoi in 1945 quoting the U.S. Declaration of Independence',
      'Led Vietnamese independence forces to decisive victory over France at Dien Bien Phu in 1954',
      'Worked as a ship\'s galley helper, pastry chef in London, and photo retoucher in Paris during 30 years abroad',
      'Former Saigon was renamed in his honor in 1976; affectionately called "Uncle Ho" (Initials: H. C. M.)'
    ], 'hard');

  add('Benazir Bhutto', ['World Leaders', 'History'], ['bhutto'],
    'Two-time Prime Minister of Pakistan and the first woman elected to lead a Muslim-majority nation.', [
      'Female', 'Lived 54 years (1953 – 2007)', '1.63 m (5\'4")', 'Stateswoman & Prime Minister of Pakistan', 'Pakistani (Karachi, Pakistan)',
      '1977 – 2007', 'Became the first female head of government of a Muslim-majority country at age 35 in 1988',
      'Served two terms as Prime Minister (1988–1990, 1993–1996) leading the Pakistan Peoples Party',
      'Educated at Harvard and became the first Asian woman elected President of the Oxford Union',
      'Assassinated during a 2007 election rally in Rawalpindi after returning from exile (Initials: B. B.)'
    ], 'hard');

  add('Kwame Nkrumah', ['World Leaders', 'History'], ['nkrumah'],
    'First Prime Minister and President of Ghana and a towering pioneer of Pan-Africanism.', [
      'Male', 'Lived 62 years (1909 – 1972)', '1.73 m (5\'8")', 'Revolutionary & Founding President of Ghana', 'Ghanaian (Nkroful, Gold Coast)',
      '1947 – 1966', 'Led the Gold Coast to independence in 1957 as Ghana — the first sub-Saharan African colony to break free',
      'Built the Akosombo Dam, expanded free education, and helped found the Organization of African Unity in 1963',
      'Educated at Lincoln University in Pennsylvania before returning home to champion "Self-Government Now"',
      'Honored with a grand mausoleum in Accra and the Ghanaian title "Osagyefo" (The Redeemer) (Initials: K. N.)'
    ], 'hard');

  add('Haile Selassie', ['World Leaders', 'History'], ['ras tafari', 'tafari makonnen', 'emperor haile selassie'],
    'Last Emperor of Ethiopia, Pan-African statesman, and central figure of the Rastafari movement.', [
      'Male', 'Lived 83 years (1892 – 1975)', '1.63 m (5\'4")', 'Emperor & Statesman', 'Ethiopian (Ejersa Goro, Ethiopia)',
      '1916 – 1974', 'Reigned as Emperor of Ethiopia from 1930 to 1974 and modernized the ancient African nation',
      'Delivered a prophetic 1936 speech to the League of Nations after Italy\'s invasion and helped found the OAU in Addis Ababa',
      'Known before his coronation as Ras Tafari Makonnen, giving rise to the Rastafari movement in Jamaica',
      'Bore the regal title "Conquering Lion of the Tribe of Judah" and kept pet lions at his palace (Initials: H. S.)'
    ], 'hard');

  // ==================== HISTORICAL FIGURES (45) ====================

  // --- Easy Historical Figures (9) ---
  add('Benjamin Franklin', ['History', 'World Leaders'], ['ben franklin'],
    'American polymath, Founding Father, printer, diplomat, and pioneering scientist.', [
      'Male', 'Lived 84 years (1706 – 1790)', '1.75 m (5\'9")', 'Polymath, Inventor & Founding Father', 'American (Boston, Massachusetts / Philadelphia)',
      '1729 – 1790', 'Only person to sign the Declaration of Independence, Treaty of Paris, and U.S. Constitution',
      'Invented the lightning rod, bifocals, and a wood-burning iron stove while proving lightning is electricity',
      'Published Poor Richard\'s Almanack and founded America\'s first lending library and volunteer fire department',
      'Famous for his stormy kite-and-key experiment and gracing the U.S. $100 bill (Initials: B. F.)'
    ], 'easy');

  add('Plato', ['History'], ['aristocles'],
    'Ancient Greek philosopher, student of Socrates, and founder of the Academy in Athens.', [
      'Male', 'Lived ~80 years (c. 428 – 348 BCE)', '1.75 m (5\'9", est.)', 'Philosopher & Educator', 'Ancient Greek (Athens)',
      'c. 399 – 348 BCE', 'Founded the Academy in Athens — widely considered the Western world\'s first institution of higher learning',
      'Authored The Republic, Symposium, and dialogues introducing the Allegory of the Cave and Theory of Forms',
      'Taught Aristotle and preserved the philosophical legacy of his mentor Socrates in writing',
      'First described the mythical sunken island of Atlantis and inspired the term "platonic love" (Initials: P.)'
    ], 'easy');

  add('Yuri Gagarin', ['History'], ['gagarin', 'yuri alekseyevich gagarin'],
    'Soviet pilot and cosmonaut who became the first human to journey into outer space.', [
      'Male', 'Lived 34 years (1934 – 1968)', '1.57 m (5\'2")', 'Cosmonaut & Air Force Pilot', 'Soviet / Russian (Klushino, Russia)',
      '1960 – 1968', 'Completed one orbit of Earth aboard Vostok 1 on April 12, 1961, in 108 minutes',
      'His petite height made him ideal for the cramped spherical Vostok capsule',
      'Ejected from his capsule at 7 kilometers altitude and parachuted safely into a farmer\'s field',
      'Launched into history shouting the cheerful Russian phrase "Poyekhali!" ("Let\'s go!") (Initials: Y. G.)'
    ], 'easy');

  add('Buzz Aldrin', ['History'], ['aldrin', 'edwin aldrin'],
    'Apollo 11 lunar module pilot and the second human being to walk on the Moon.', [
      'Male', '96 years old', '1.78 m (5\'10")', 'Astronaut, Engineer & Pilot', 'American (Glen Ridge, New Jersey)',
      '1963 – Present', 'Stepped onto the Sea of Tranquility 19 minutes after Neil Armstrong on July 20, 1969',
      'Earned an MIT doctorate in orbital mechanics, earning the NASA nickname "Dr. Rendezvous"',
      'Appears in the most famous Apollo 11 photograph, with Armstrong reflected in his gold helmet visor',
      'Inspired the first name of Toy Story\'s iconic Pixar space ranger (Initials: B. A.)'
    ], 'easy');

  add('Che Guevara', ['History', 'World Leaders'], ['che', 'ernesto guevara', 'ernesto che guevara'],
    'Argentine physician, Marxist revolutionary, and key commander of the Cuban Revolution.', [
      'Male', 'Lived 39 years (1928 – 1967)', '1.75 m (5\'9")', 'Physician, Guerrilla Leader & Revolutionary', 'Argentine (Rosario, Argentina)',
      '1955 – 1967', 'Helped Fidel Castro topple the Batista regime in Cuba before serving as industry minister and bank chief',
      'Documented his youthful road trip across South America in The Motorcycle Diaries',
      'Captured and executed by Bolivian forces in 1967 while attempting to spark revolution in the Andes',
      'His beret-wearing portrait "Guerrillero Heroico" became one of the most reproduced images on Earth (Initials: C. G.)'
    ], 'easy');

  add('King Tutankhamun', ['History', 'World Leaders'], ['king tut', 'tutankhamun', 'tutankhamen'],
    'Ancient Egyptian "Boy Pharaoh" whose nearly intact tomb revolutionized Egyptology.', [
      'Male', 'Lived ~18 years (c. 1341 – 1323 BCE)', '1.67 m (5\'6")', 'Pharaoh of Egypt', 'Ancient Egyptian (Amarna / Thebes)',
      'c. 1332 – 1323 BCE', 'Ascended the Egyptian throne around age nine and restored traditional polytheistic worship',
      'His undisturbed burial chamber in the Valley of the Kings was discovered by Howard Carter in 1922',
      'Buried with over 5,000 priceless treasures, including an 11-kilogram solid gold funerary mask',
      'Famous worldwide for his blue-and-gold striped death mask and the legend of the "Pharaoh\'s Curse" (Initials: K. T.)'
    ], 'easy');

  add('Mark Twain', ['History'], ['samuel clemens', 'samuel langhorne clemens', 'twain'],
    'American writer, humorist, and lecturer hailed as the "Father of American Literature."', [
      'Male', 'Lived 74 years (1835 – 1910)', '1.73 m (5\'8")', 'Author, Humorist & Lecturer', 'American (Florida & Hannibal, Missouri)',
      '1865 – 1910', 'Authored The Adventures of Tom Sawyer and The Adventures of Huckleberry Finn',
      'Worked as a Mississippi River steamboat pilot — where he adopted his pen name meaning two fathoms deep',
      'Born during an appearance of Halley\'s Comet in 1835 and predicted he would die on its 1910 return — and did',
      'Instantly recognizable for his white linen suit, wild white hair, and bushy mustache (Initials: M. T.)'
    ], 'easy');

  add('J. R. R. Tolkien', ['History'], ['tolkien', 'john ronald reuel tolkien'],
    'English philologist, Oxford professor, and father of modern high fantasy literature.', [
      'Male', 'Lived 81 years (1892 – 1973)', '1.74 m (5\'8.5")', 'Author, Philologist & Professor', 'British (Born in Bloemfontein, South Africa)',
      '1925 – 1973', 'Created Middle-earth in The Hobbit (1937) and The Lord of the Rings trilogy (1954–1955)',
      'Invented complete Elvish languages (Quenya and Sindarin) with full grammars before writing his epics',
      'Co-founded the Oxford literary group "The Inklings" alongside close friend C. S. Lewis',
      'Wrote the opening line "In a hole in the ground there lived a hobbit" on a blank exam sheet (Initials: J. R. R. T.)'
    ], 'easy');

  add('Simón Bolívar', ['History', 'World Leaders'], ['bolivar', 'simon bolivar', 'el libertador'],
    'Venezuelan military and political leader who liberated six South American nations from Spanish rule.', [
      'Male', 'Lived 47 years (1783 – 1830)', '1.67 m (5\'6")', 'Military General & Statesman', 'Venezuelan (Caracas, Venezuela)',
      '1810 – 1830', 'Led independence movements creating Venezuela, Colombia, Ecuador, Peru, Panama, and Bolivia',
      'Served as first President of Gran Colombia after daringly marching his army across the freezing Andes',
      'Inspired by Enlightenment ideals and witnessed Napoleon\'s coronation in Europe as a young man',
      'Revered across Latin America as "El Libertador", with both a country and currency named after him (Initials: S. B.)'
    ], 'easy');

  // --- Hard Historical Figures (36) ---
  add('Emperor Augustus', ['History', 'World Leaders'], ['augustus', 'octavian', 'augustus caesar', 'gaius octavius'],
    'Founder and first Emperor of the Roman Empire who ushered in two centuries of Pax Romana.', [
      'Male', 'Lived 75 years (63 BCE – 14 CE)', '1.70 m (5\'7", est.)', 'First Roman Emperor', 'Ancient Roman (Rome)',
      '44 BCE – 14 CE', 'Adopted heir of Julius Caesar who defeated Mark Antony and Cleopatra at Actium in 31 BCE',
      'Reigned for 41 years, transforming the Roman Republic into an empire and famously leaving Rome "a city of marble"',
      'Created the Praetorian Guard, a permanent Roman standing army, and a network of paved imperial roads',
      'The eighth month of the modern calendar is named directly in his honor (Initials: E. A.)'
    ], 'hard');

  add('Marcus Aurelius', ['History', 'World Leaders'], ['aurelius', 'emperor marcus aurelius'],
    'Roman Emperor and Stoic philosopher remembered as the last of Rome\'s "Five Good Emperors."', [
      'Male', 'Lived 58 years (121 – 180 CE)', '1.73 m (5\'8", est.)', 'Roman Emperor & Stoic Philosopher', 'Ancient Roman (Rome)',
      '161 – 180 CE', 'Ruled the Roman Empire at its territorial zenith while defending the Danube frontier against Germanic tribes',
      'Wrote Meditations — private Greek journal reflections never meant for publication, now a timeless Stoic classic',
      'Managed the devastating Antonine Plague and later passed power to his son Commodus',
      'Real-life philosopher-king portrayed by Richard Harris in the opening act of Gladiator (Initials: M. A.)'
    ], 'hard');

  add('Hannibal Barca', ['History'], ['hannibal', 'hannibal of carthage'],
    'Carthaginian military strategist regarded as one of history\'s greatest battlefield commanders.', [
      'Male', 'Lived ~64 years (247 – c. 183 BCE)', '1.75 m (5\'9", est.)', 'Military General & Statesman', 'Carthaginian (Carthage, modern Tunisia)',
      '221 – 183 BCE', 'Marched an army — including 37 war elephants — over the snowy Alps to invade Italy in 218 BCE',
      'Executed the textbook double-envelopment masterpiece against Rome at the Battle of Cannae in 216 BCE',
      'Swore a boyhood oath never to be a friend to Rome before spending 15 years undefeated on Italian soil',
      'Finally defeated by Scipio Africanus at Zama; his name became Rome\'s ultimate fearful cry ("at the gates!") (Initials: H. B.)'
    ], 'hard');

  add('Cyrus the Great', ['History', 'World Leaders'], ['cyrus', 'cyrus ii', 'cyrus of persia'],
    'Founder of the Achaemenid Persian Empire and famed pioneer of religious and cultural tolerance.', [
      'Male', 'Lived ~70 years (c. 600 – 530 BCE)', '1.75 m (5\'9", est.)', 'King of Kings & Empire Founder', 'Ancient Persian (Anshan, modern Iran)',
      '559 – 530 BCE', 'Built the largest empire the ancient world had yet seen, stretching from the Aegean to the Indus',
      'Conquered Babylon in 539 BCE and permitted exiled peoples, including the Jews, to return home and rebuild',
      'Issued a famous inscribed clay cylinder often celebrated as an early charter of human rights and tolerance',
      'Admired by both ancient Greeks and Thomas Jefferson as the archetypal enlightened conqueror (Initials: C. t. G.)'
    ], 'hard');

  add('Saladin', ['History', 'World Leaders'], ['salah ad-din', 'salahuddin', 'salah al-din'],
    'Kurdish military commander and first Sultan of Egypt and Syria who recaptured Jerusalem.', [
      'Male', 'Lived ~55 years (1137 – 1193)', '1.73 m (5\'8", est.)', 'Sultan & Military Commander', 'Kurdish (Tikrit, modern Iraq)',
      '1169 – 1193', 'Founded the Ayyubid dynasty and led the Muslim coalition against the Crusader states',
      'Won the decisive Battle of Hattin in 1187 and reclaimed Jerusalem while sparing its Christian civilians',
      'Engaged in a famed, mutually respectful rivalry with England\'s King Richard the Lionheart in the Third Crusade',
      'Remembered across both Islamic and European chronicles as a paragon of chivalry and generosity (Initials: S.)'
    ], 'hard');

  add('Suleiman the Magnificent', ['History', 'World Leaders'], ['suleiman', 'suleiman i', 'kanuni'],
    'Tenth and longest-reigning Ottoman Sultan who presided over the empire\'s golden age.', [
      'Male', 'Lived 71 years (1494 – 1566)', '1.75 m (5\'9", est.)', 'Ottoman Sultan & Lawgiver', 'Ottoman Turkish (Trabzon, Turkey)',
      '1520 – 1566', 'Reigned 46 years, expanding Ottoman rule from Budapest and Belgrade to Baghdad and North Africa',
      'Commissioned master architect Mimar Sinan to build the Süleymaniye Mosque and rebuilt the walls of Jerusalem',
      'Composed romantic poetry under the pen name "Muhibbi" and broke tradition by marrying Hurrem Sultan (Roxelana)',
      'Known in the West as "The Magnificent" and across the Ottoman world as "The Lawgiver" (Kanuni) (Initials: S. t. M.)'
    ], 'hard');

  add('Queen Elizabeth I', ['History', 'World Leaders'], ['elizabeth i', 'good queen bess', 'virgin queen'],
    'Last Tudor monarch whose 44-year reign birthed England\'s Elizabethan Golden Age.', [
      'Female', 'Lived 69 years (1533 – 1603)', '1.63 m (5\'4")', 'Monarch', 'English (Greenwich Palace, England)',
      '1558 – 1603', 'Daughter of Henry VIII and Anne Boleyn who stabilized England through religious compromise',
      'Presided over the 1588 defeat of the Spanish Armada and the cultural flowering of Shakespeare and Marlowe',
      'Spoke six languages fluently and never married, declaring herself wedded to her kingdom',
      'Celebrated in ruffled white collars as "Gloriana" and "The Virgin Queen" (Initials: Q. E. I)'
    ], 'hard');

  add('Catherine the Great', ['History', 'World Leaders'], ['catherine ii', 'ekaterina'],
    'German-born Empress who became Russia\'s longest-ruling female leader and an Enlightenment patron.', [
      'Female', 'Lived 67 years (1729 – 1796)', '1.57 m (5\'2")', 'Empress of Russia', 'German-born Russian (Stettin, Prussia / St. Petersburg)',
      '1762 – 1796', 'Seized the Russian throne in a 1762 coup against her husband Peter III and reigned 34 years',
      'Expanded Russia to the Black Sea, corresponded with Voltaire, and founded the Hermitage Museum',
      'Set a daring public example by becoming one of the first Russians inoculated against smallpox',
      'Transformed Russia into a major European great power during its 18th-century Golden Age (Initials: C. t. G.)'
    ], 'hard');

  add('Peter the Great', ['History', 'World Leaders'], ['peter i', 'tsar peter'],
    'Visionary Tsar who westernized Russia, built its first navy, and founded Saint Petersburg.', [
      'Male', 'Lived 52 years (1672 – 1725)', '2.03 m (6\'8")', 'Tsar & First Emperor of Russia', 'Russian (Moscow, Russia)',
      '1682 – 1725', 'Transformed medieval Muscovy into the Russian Empire after defeating Sweden in the Great Northern War',
      'Founded Saint Petersburg on the Baltic swamps in 1703 as Russia\'s "Window to the West"',
      'Traveled incognito across Europe as a shipyard carpenter in Holland and England to learn modern shipbuilding',
      'Towered at 6 feet 8 inches and famously imposed a beard tax on Russian nobles (Initials: P. t. G.)'
    ], 'hard');

  add('Mansa Musa', ['History', 'World Leaders'], ['musa i', 'musa i of mali'],
    'Fourteenth-century Emperor of Mali widely considered one of the wealthiest individuals in history.', [
      'Male', 'Lived ~57 years (c. 1280 – c. 1337)', '1.78 m (5\'10", est.)', 'Emperor of the Mali Empire', 'Malian (Mali Empire, West Africa)',
      '1312 – 1337', 'Ruled the Mali Empire at its peak, controlling vast trans-Saharan gold and salt trade routes',
      'His legendary 1324 pilgrimage to Mecca featured tens of thousands of attendants and tons of gold',
      'Gave away so much gold in Cairo that he reportedly depressed the Egyptian gold market for over a decade',
      'Transformed Timbuktu into a world center of Islamic scholarship and built the Sankore Madrasah (Initials: M. M.)'
    ], 'hard');

  add('Ibn Battuta', ['History'], ['battuta', 'shams al-din ibn battuta'],
    'Moroccan scholar and traveler who journeyed further than any other pre-modern explorer.', [
      'Male', 'Lived ~65 years (1304 – c. 1369)', '1.73 m (5\'8", est.)', 'Scholar, Judge & Explorer', 'Moroccan (Tangier, Morocco)',
      '1325 – 1354', 'Covered roughly 117,000 kilometers across 29 years — nearly three times the distance of Marco Polo',
      'Dictated the Rihla ("The Journey"), chronicling North Africa, Arabia, India, Mali, and China',
      'Served for years as a chief qadi (judge) in the Delhi Sultanate and survived shipwrecks and pirates',
      'Tangier\'s airport and a giant Dubai themed mall are named after this medieval globetrotter (Initials: I. B.)'
    ], 'hard');

  add('Zheng He', ['History'], ['cheng ho', 'ma he'],
    'Ming Dynasty Chinese admiral and diplomat who commanded seven monumental maritime voyages.', [
      'Male', 'Lived ~62 years (1371 – 1433)', '1.88 m (6\'2", est.)', 'Admiral, Explorer & Diplomat', 'Chinese (Kunming, Yunnan)',
      '1405 – 1433', 'Led massive "Treasure Fleets" of over 300 ships and 27,000 sailors across the Indian Ocean',
      'Sailed from China to Southeast Asia, India, Arabia, and East Africa decades before Columbus',
      'Brought a live African giraffe back to the Yongle Emperor\'s court in Beijing, hailed as a mythical qilin',
      'His giant multi-masted wooden treasure ships dwarfed contemporary European caravels (Initials: Z. H.)'
    ], 'hard');

  add('Ferdinand Magellan', ['History'], ['magellan', 'fernao de magalhaes'],
    'Portuguese navigator who organized the first expedition to sail around the entire Earth.', [
      'Male', 'Lived ~41 years (c. 1480 – 1521)', '1.65 m (5\'5", est.)', 'Navigator & Explorer', 'Portuguese (Sabrosa, Portugal; sailed for Spain)',
      '1505 – 1521', 'Launched the 1519 Spanish fleet that achieved history\'s first circumnavigation of the globe',
      'Navigated the treacherous South American strait now bearing his name and named the Pacific ("peaceful") Ocean',
      'Killed in the Battle of Mactan in the Philippines in 1521; Juan Sebastián Elcano completed the voyage home',
      'Two nearby dwarf galaxies visible in the Southern Hemisphere sky are named after him (Initials: F. M.)'
    ], 'hard');

  add('Vasco da Gama', ['History'], ['da gama'],
    'Portuguese explorer who became the first European to reach India directly by sea.', [
      'Male', 'Lived ~64 years (c. 1460 – 1524)', '1.73 m (5\'8", est.)', 'Navigator, Explorer & Viceroy', 'Portuguese (Sines, Portugal)',
      '1497 – 1524', 'Rounded Africa\'s Cape of Good Hope and landed at Calicut (Kozhikode), India, in May 1498',
      'Opened the direct maritime spice route between Europe and Asia, launching the Portuguese seaborne empire',
      'Made three voyages to India and died in Kochi shortly after being appointed Viceroy of Portuguese India',
      'A major Goan port city and a famous Brazilian football club both carry his name (Initials: V. d. G.)'
    ], 'hard');

  add('Roald Amundsen', ['History'], ['amundsen'],
    'Norwegian polar explorer who led the first expedition to reach the South Pole.', [
      'Male', 'Lived 55 years (1872 – 1928)', '1.80 m (5\'11")', 'Polar Explorer', 'Norwegian (Borge, Norway)',
      '1897 – 1928', 'Reached the Geographic South Pole on December 14, 1911 — 34 days ahead of Robert Falcon Scott',
      'First to navigate the Arctic\'s icy Northwest Passage by ship (1903–1906) and flew over the North Pole in 1926',
      'Adopted Inuit furs, skis, and sled dogs to master survival in extreme polar conditions',
      'Disappeared in the Arctic in 1928 while flying a rescue mission; co-namesake of the South Pole station (Initials: R. A.)'
    ], 'hard');

  add('Archimedes', ['History'], ['archimedes of syracuse'],
    'Ancient Greek mathematician, physicist, and engineer revered as antiquity\'s greatest scientist.', [
      'Male', 'Lived ~75 years (c. 287 – c. 212 BCE)', '1.70 m (5\'7", est.)', 'Mathematician, Physicist & Inventor', 'Ancient Greek (Syracuse, Sicily)',
      'c. 260 – 212 BCE', 'Discovered the principle of buoyancy, approximated pi with polygons, and anticipated integral calculus',
      'Invented the water-lifting screw pump, compound pulleys, and war machines defending Syracuse from Rome',
      'Declared "Give me a place to stand, and I shall move the Earth" to explain the power of levers',
      'Legend says he leapt from his bath shouting "Eureka!" ("I have found it!") (Initials: A.)'
    ], 'hard');

  add('Pythagoras', ['History'], ['pythagoras of samos'],
    'Ancient Greek mathematician, mystic, and philosopher famed for the right-triangle theorem.', [
      'Male', 'Lived ~75 years (c. 570 – c. 495 BCE)', '1.73 m (5\'8", est.)', 'Mathematician & Philosopher', 'Ancient Greek (Samos, Greece / Croton, Italy)',
      'c. 530 – 495 BCE', 'Founded a secretive philosophical brotherhood believing that "all things are number"',
      'Connected musical harmony to mathematical string ratios and popularized the geometric relation a² + b² = c²',
      'Advocated vegetarianism, reincarnation, and reportedly forbade his followers from eating fava beans',
      'Every geometry student learns his namesake theorem for calculating a triangle\'s hypotenuse (Initials: P.)'
    ], 'hard');

  add('Johannes Gutenberg', ['History'], ['gutenberg'],
    'German goldsmith and inventor who introduced mechanical movable-type printing to Europe.', [
      'Male', 'Lived ~68 years (c. 1400 – 1468)', '1.73 m (5\'8", est.)', 'Goldsmith, Printer & Inventor', 'German (Mainz, Holy Roman Empire)',
      '1439 – 1468', 'Invented a metal movable-type printing press around 1440, sparking the Printing Revolution',
      'Printed the magnificent 42-line Latin Bible around 1455, dramatically accelerating literacy and science',
      'Combined oil-based ink, a hand mold for alloy type, and a modified wine screw press',
      'The world\'s oldest digital library of free public-domain eBooks bears his name (Initials: J. G.)'
    ], 'hard');

  add('Johannes Kepler', ['History'], ['kepler'],
    'German astronomer and mathematician who formulated the three laws of planetary motion.', [
      'Male', 'Lived 58 years (1571 – 1630)', '1.68 m (5\'6", est.)', 'Astronomer & Mathematician', 'German (Weil der Stadt, Württemberg)',
      '1596 – 1630', 'Proved that planets orbit the Sun in ellipses rather than perfect circles, paving the way for Newton',
      'Analyzed Tycho Brahe\'s meticulous star charts to publish Astronomia Nova and Harmonices Mundi',
      'Also explained how human eyes focus light and wrote Somnium, an early work of lunar science fiction',
      'NASA\'s planet-hunting space telescope that discovered thousands of exoplanets carries his name (Initials: J. K.)'
    ], 'hard');

  add('Michael Faraday', ['History'], ['faraday'],
    'Self-taught English scientist whose breakthroughs in electromagnetism enabled modern electricity.', [
      'Male', 'Lived 75 years (1791 – 1867)', '1.63 m (5\'4")', 'Physicist & Chemist', 'British (Newington Butts, London)',
      '1813 – 1862', 'Discovered electromagnetic induction in 1831, inventing the first electric motor and dynamo generator',
      'Discovered benzene, formulated the laws of electrolysis, and invented the shielding metal cage bearing his name',
      'Rose from an impoverished bookbinder\'s apprentice to lead the Royal Institution\'s famous Christmas Lectures',
      'Albert Einstein kept his portrait on his study wall; the SI unit of capacitance (farad) honors him (Initials: M. F.)'
    ], 'hard');

  add('Richard Feynman', ['History'], ['feynman', 'richard phillips feynman'],
    'Charismatic Nobel Prize-winning physicist celebrated for quantum electrodynamics and joyful curiosity.', [
      'Male', 'Lived 69 years (1918 – 1988)', '1.83 m (6\'0")', 'Theoretical Physicist & Educator', 'American (Queens, New York City)',
      '1942 – 1988', 'Shared the 1965 Nobel Prize in Physics for his path-integral and diagrammatic approach to QED',
      'Authored a legendary three-volume Caltech physics lecture series and a bestselling memoir beginning "Surely You\'re Joking..."',
      'Worked on the Manhattan Project, cracked safes for fun, played bongo drums, and pioneered nanotechnology ideas',
      'Famously dipped an O-ring into ice water on live TV during the 1986 Challenger disaster hearings (Initials: R. F.)'
    ], 'hard');

  add('Robert Oppenheimer', ['History'], ['oppenheimer', 'j. robert oppenheimer', 'j robert oppenheimer'],
    'American theoretical physicist who led the Manhattan Project as the "father of the atomic bomb."', [
      'Male', 'Lived 62 years (1904 – 1967)', '1.78 m (5\'10")', 'Theoretical Physicist', 'American (New York City)',
      '1927 – 1966', 'Directed the Los Alamos Laboratory during WWII, culminating in the July 1945 Trinity nuclear test',
      'Made pioneering early contributions to quantum mechanics, neutron stars, and black hole physics',
      'Stripped of his U.S. security clearance in a 1954 Cold War hearing (posthumously vacated in 2022)',
      'Quoted the Bhagavad Gita ("Now I am become Death...") and inspired Christopher Nolan\'s 2023 Oscar-winning biopic (Initials: R. O.)'
    ], 'hard');

  add('Dmitri Mendeleev', ['History'], ['mendeleev', 'dmitri ivanovich mendeleev'],
    'Russian chemist who organized the chemical elements into the Periodic Table.', [
      'Male', 'Lived 72 years (1834 – 1907)', '1.80 m (5\'11")', 'Chemist & Inventor', 'Russian (Tobolsk, Siberia)',
      '1856 – 1907', 'Published the Periodic Table in 1869, arranging elements by atomic weight and repeating properties',
      'Boldly left gaps in his table and accurately predicted the properties of undiscovered elements like gallium and germanium',
      'Youngest of over a dozen siblings; his mother hitchhiked across Russia to enroll him in university',
      'Bearded Siberian genius immortalized on every classroom wall and in element 101, Mendelevium (Initials: D. M.)'
    ], 'hard');

  add('Alexander Fleming', ['History'], ['fleming', 'sir alexander fleming'],
    'Scottish physician and microbiologist who discovered penicillin, launching the antibiotic era.', [
      'Male', 'Lived 73 years (1881 – 1955)', '1.68 m (5\'6")', 'Bacteriologist & Physician', 'Scottish / British (Darvel, Ayrshire)',
      '1906 – 1955', 'Shared the 1945 Nobel Prize in Physiology or Medicine for discovering penicillin in 1928',
      'Noticed a stray blue-green mold killing surrounding bacteria on an unwashed Petri dish after a vacation',
      'Also discovered the antibacterial enzyme lysozyme and famously warned early on about antibiotic resistance',
      'A cluttered London laboratory bench led him to a medical breakthrough that saved hundreds of millions of lives (Initials: A. F.)'
    ], 'hard');

  add('Jonas Salk', ['History'], ['salk'],
    'American virologist who developed the first safe and effective vaccine against polio.', [
      'Male', 'Lived 80 years (1914 – 1995)', '1.73 m (5\'8")', 'Virologist & Medical Researcher', 'American (New York City)',
      '1942 – 1995', 'Created the inactivated polio vaccine declared "safe, effective, and potent" in April 1955',
      'Tested the early vaccine on himself, his wife, and their three young sons before mass clinical trials',
      'Founded an iconic modernist biological research institute overlooking the Pacific Ocean in La Jolla, California',
      'Refused to patent his life-saving vaccine, famously asking: "Could you patent the sun?" (Initials: J. S.)'
    ], 'hard');

  add('Katherine Johnson', ['History'], ['katherine goble johnson'],
    'Trailblazing NASA mathematician whose hand-checked orbital calculations guided Mercury and Apollo.', [
      'Female', 'Lived 101 years (1918 – 2020)', '1.63 m (5\'4")', 'Mathematician & NASA Aerospace Technologist', 'American (White Sulphur Springs, West Virginia)',
      '1953 – 1986', 'Calculated exact trajectories for Alan Shepard, John Glenn\'s orbital flight, and Apollo 11\'s lunar rendezvous',
      'John Glenn famously refused to launch in 1962 until she personally re-verified the IBM computer\'s numbers',
      'Awarded the Presidential Medal of Freedom in 2015 and honored with a dedicated NASA computing facility',
      'Portrayed by Taraji P. Henson in the acclaimed 2016 film Hidden Figures (Initials: K. J.)'
    ], 'hard');

  add('Grace Hopper', ['History'], ['admiral hopper', 'amazing grace', 'grace murray hopper'],
    'Pioneering computer scientist and U.S. Navy Rear Admiral who invented the first compiler.', [
      'Female', 'Lived 85 years (1906 – 1992)', '1.68 m (5\'6")', 'Computer Scientist & Navy Rear Admiral', 'American (New York City)',
      '1944 – 1986', 'Built the first linker/compiler and drove the creation of COBOL, bringing English words to programming',
      'Programmed the Harvard Mark I computer during WWII and helped popularize the term "debugging" after finding a moth in a relay',
      'Famous for handing out 11.8-inch pieces of wire in lectures to visualize how far light travels in one nanosecond',
      'A U.S. Navy destroyer and the world\'s largest women-in-tech celebration are named in her honor (Initials: G. H.)'
    ], 'hard');

  add('Tim Berners-Lee', ['History'], ['sir tim berners-lee', 'timbl', 'berners-lee'],
    'British computer scientist who invented the World Wide Web in 1989 while working at CERN.', [
      'Male', '71 years old', '1.80 m (5\'11")', 'Computer Scientist & Inventor', 'British (London, England)',
      '1980 – Present', 'Invented HTTP, HTML, URLs, the first web browser, and the first web server between 1989 and 1990',
      'Chose to release the World Wide Web royalty-free to the public in 1993 instead of patenting it',
      'Won the 2016 Turing Award and founded the World Wide Web Consortium (W3C) to keep web standards open',
      'Tweeted "This is for everyone" live from the London 2012 Olympic opening ceremony (Initials: T. B. L.)'
    ], 'hard');

  add('René Descartes', ['History'], ['descartes', 'rene descartes'],
    'French philosopher and mathematician widely regarded as the father of modern Western philosophy.', [
      'Male', 'Lived 53 years (1596 – 1650)', '1.55 m (5\'1", est.)', 'Philosopher, Mathematician & Scientist', 'French (La Haye en Touraine, France)',
      '1619 – 1650', 'Bridged algebra and geometry by inventing analytic geometry and the x-y coordinate plane',
      'Authored Discourse on the Method and Meditations on First Philosophy, advancing mind-body dualism',
      'Preferred sleeping late and thinking in bed, reportedly catching fatal pneumonia tutoring Queen Christina of Sweden at 5 a.m.',
      'Immortalized by the philosophical bedrock "Cogito, ergo sum" — "I think, therefore I am" (Initials: R. D.)'
    ], 'hard');

  add('Friedrich Nietzsche', ['History'], ['nietzsche'],
    'Influential German philosopher whose aphoristic prose reshaped modern philosophy, psychology, and art.', [
      'Male', 'Lived 55 years (1844 – 1900)', '1.73 m (5\'8")', 'Philosopher, Philologist & Poet', 'German (Röcken, Prussia)',
      '1869 – 1889', 'Became a university professor of classical philology in Basel at the astonishing age of 24',
      'Wrote Thus Spoke Zarathustra, Beyond Good and Evil, and introduced the concept of the Übermensch',
      'Suffered a mental collapse in Turin in 1889 — famously rumored after embracing a whipped carriage horse',
      'Known for his massive walrus mustache and the line "What does not kill me makes me stronger" (Initials: F. N.)'
    ], 'hard');

  add('Mary Shelley', ['History'], ['shelley', 'mary wollstonecraft shelley'],
    'English novelist who authored Frankenstein at age 18, pioneering the science fiction genre.', [
      'Female', 'Lived 53 years (1797 – 1851)', '1.65 m (5\'5", est.)', 'Novelist & Essayist', 'English (Somers Town, London)',
      '1816 – 1851', 'Published Frankenstein; or, The Modern Prometheus in 1818, creating one of literature\'s greatest myths',
      'Conceived her gothic masterpiece during a rainy 1816 ghost-story challenge at Lake Geneva with Lord Byron',
      'Daughter of feminist pioneer Wollstonecraft and wife of Romantic poet Percy Bysshe',
      'Also wrote the pioneering post-apocalyptic novel The Last Man (Initials: M. S.)'
    ], 'hard');

  add('Leo Tolstoy', ['History'], ['tolstoy', 'lev tolstoy'],
    'Russian aristocratic novelist and moral thinker acclaimed for War and Peace and Anna Karenina.', [
      'Male', 'Lived 82 years (1828 – 1910)', '1.81 m (5\'11.5")', 'Novelist, Essayist & Moral Philosopher', 'Russian (Yasnaya Polyana, Tula)',
      '1852 – 1910', 'Authored the monumental epics War and Peace (1869) and Anna Karenina (1878)',
      'Experienced a spiritual crisis late in life, embracing Christian anarchism and radical nonviolence',
      'Corresponded directly with young Mahatma Gandhi, deeply influencing the satyagraha philosophy',
      'Opened a masterpiece with "Happy families are all alike; every unhappy family is unhappy in its own way" (Initials: L. T.)'
    ], 'hard');

  add('Ernest Hemingway', ['History'], ['hemingway', 'papa hemingway'],
    'Nobel and Pulitzer Prize-winning American novelist celebrated for spare prose and rugged adventure.', [
      'Male', 'Lived 61 years (1899 – 1961)', '1.83 m (6\'0")', 'Novelist, Journalist & Adventurer', 'American (Oak Park, Illinois)',
      '1923 – 1961', 'Won the 1953 Pulitzer Prize for The Old Man and the Sea and the 1954 Nobel Prize in Literature',
      'Authored The Sun Also Rises, A Farewell to Arms, and For Whom the Bell Tolls in his "Iceberg Theory" style',
      'Served as a WWI ambulance driver in Italy, reported on the Spanish Civil War, and survived two African plane crashes',
      'Lived in Key West and Cuba surrounded by six-toed cats; fondly nicknamed "Papa" (Initials: E. H.)'
    ], 'hard');

  add('George Orwell', ['History'], ['orwell', 'eric arthur blair'],
    'English novelist and political essayist whose dystopian classics reshaped modern language.', [
      'Male', 'Lived 46 years (1903 – 1950)', '1.88 m (6\'2")', 'Novelist, Journalist & Critic', 'British (Born in Motihari, British India)',
      '1933 – 1950', 'Wrote the timeless political allegories Animal Farm (1945) and Nineteen Eighty-Four (1949)',
      'Fought in the Spanish Civil War, served in the Indian Imperial Police in Burma, and lived among the poor in Paris and London',
      'Coined enduring terms including "Big Brother", "Thoughtcrime", "Newspeak", and "Cold War"',
      'Born Eric Arthur Blair; his surname became the universal adjective for totalitarian surveillance (Initials: G. O.)'
    ], 'hard');

  add('Agatha Christie', ['History'], ['christie', 'dame agatha christie'],
    'English mystery author and the best-selling fiction writer of all time.', [
      'Female', 'Lived 85 years (1890 – 1976)', '1.70 m (5\'7")', 'Novelist & Playwright', 'English (Torquay, Devon)',
      '1920 – 1976', 'Wrote 66 detective novels selling over two billion copies — surpassed only by Shakespeare and the Bible',
      'Created iconic sleuths Hercule Poirot and Miss Marple in Murder on the Orient Express and And Then There Were None',
      'Wrote The Mousetrap, the world\'s longest-running stage play, continuously staged in London since 1952',
      'Vanished mysteriously for 11 days in 1926, sparking a massive real-life manhunt; dubbed the "Queen of Crime" (Initials: A. C.)'
    ], 'hard');

  add('Maya Angelou', ['History'], ['angelou', 'marguerite annie johnson'],
    'American poet, memoirist, and civil rights activist celebrated for her resonant voice and courage.', [
      'Female', 'Lived 86 years (1928 – 2014)', '1.83 m (6\'0")', 'Poet, Memoirist & Civil Rights Activist', 'American (St. Louis, Missouri / Stamps, Arkansas)',
      '1957 – 2014', 'Wrote the groundbreaking 1969 autobiography I Know Why the Caged Bird Sings and won three Grammys',
      'Recited her poem "On the Pulse of Morning" at Bill Clinton\'s 1993 presidential inauguration',
      'Became San Francisco\'s first Black female streetcar conductor and worked closely with Martin Luther King Jr. and Malcolm X',
      'Became the first Black woman featured on a U.S. quarter in 2022; famed for "Still I Rise" (Initials: M. A.)'
    ], 'hard');
})();
