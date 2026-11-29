/* ==========================================================================
   GuessASAP — Dataset Manifest, Section Metadata & Difficulty Normalization
   Aggregates all modular people packs (700 unique people across 9 sections)
   ========================================================================== */

(function () {
  const HARD_LEGACY_NAMES = new Set([
    'Rosalind Franklin', 'Nikolaus Copernicus', 'Ada Lovelace', 'Marco Polo',
    'Florence Nightingale', 'Joan of Arc', 'Amancio Ortega', 'MacKenzie Scott',
    'Steve Ballmer', 'Andrew Carnegie', 'Michael Bloomberg', 'Giorgia Meloni',
    'Keir Starmer', 'Luiz Inácio Lula da Silva', 'Lee Kuan Yew',
    'Mustafa Kemal Atatürk', 'Mikhail Gorbachev', 'Jacinda Ardern', 'Shinzo Abe',
    'Recep Tayyip Erdoğan', 'Aitana Bonmatí', 'Marta', 'Franz Beckenbauer',
    'Johan Cruyff', 'Paolo Maldini', 'Gianluigi Buffon', 'Didier Drogba',
    'Son Heung-min', 'Shohei Ohtani', 'David Attenborough', 'Cate Blanchett',
    'Joaquin Phoenix', 'Pedro Pascal', 'Droupadi Murmu', 'Manmohan Singh',
    'Atal Bihari Vajpayee', 'C. V. Raman', 'Srinivasa Ramanujan', 'Sunil Chhetri',
    'Viswanathan Anand', 'P. V. Sindhu', 'Kittur Rani Chennamma', 'Basavanna',
    'Kuvempu', 'Girish Karnad', 'Prakash Padukone', 'Kiran Mazumdar-Shaw',
    'H. D. Deve Gowda', 'Raghu Dixit', 'Vijay Prakash', 'Prashanth Neel',
    'Ramesh Aravind', 'Ambareesh', 'Ravichandran'
  ]);

  const rawPeople = window.GUESSASAP_PEOPLE || [];

  // Normalize difficulty and cross-tag MrBeast into YouTubers
  const normalizedPeople = rawPeople.map((p) => {
    const categories = Array.isArray(p.categories) ? [...p.categories] : [p.category];
    if (p.name === 'MrBeast' && !categories.includes('YouTubers')) {
      categories.unshift('YouTubers');
    }
    const difficulty =
      p.difficulty === 'easy' || p.difficulty === 'hard'
        ? p.difficulty
        : HARD_LEGACY_NAMES.has(p.name)
        ? 'hard'
        : 'easy';
    return {
      ...p,
      category: categories[0],
      categories,
      difficulty
    };
  });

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
      { id: 'all', label: 'All' },
      { id: 'Actors', label: 'Actors' },
      { id: 'Footballers', label: 'Footballers' },
      { id: 'YouTubers', label: 'YouTubers' },
      { id: 'Billionaires', label: 'Billionaires' },
      { id: 'World Leaders', label: 'World Leaders' },
      { id: 'History', label: 'History' },
      { id: 'Celebrities', label: 'Celebrities' },
      { id: 'Indian', label: 'Indian' },
      { id: 'Kannada', label: 'Kannada' }
    ],

    DIFFICULTIES: [
      { id: 'all', label: 'All', hint: 'Famous & lesser-known' },
      { id: 'easy', label: 'Easy', hint: 'Famous icons' },
      { id: 'hard', label: 'Hard', hint: 'Not so famous' }
    ],

    PEOPLE: normalizedPeople
  };
})();
