/* ==========================================================================
   GuessASAP — Dataset Manifest & Section Metadata
   Aggregates all modular people packs loaded into window.GUESSASAP_PEOPLE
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
    { id: 'all', label: 'All' },
    { id: 'Actors', label: 'Actors' },
    { id: 'Footballers', label: 'Footballers' },
    { id: 'Billionaires', label: 'Billionaires' },
    { id: 'World Leaders', label: 'World Leaders' },
    { id: 'History', label: 'History' },
    { id: 'Celebrities', label: 'Celebrities' },
    { id: 'Indian', label: 'Indian' },
    { id: 'Kannada', label: 'Kannada' }
  ],

  PEOPLE: window.GUESSASAP_PEOPLE || []
};
