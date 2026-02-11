const containsBlockedWord = async (text) => {
  if (!text) return false;

  const words = [
    "fuck",
    "fucking",
    "shit",
    "bullshit",
    "asshole",
    "bitch",
    "bastard",
    "damn",
    "dumb",
    "idiot",
    "moron",
    "stupid",
    "jerk",
    "crap",
    "piss",
    "pissed",
    "loser",
    "trash",
    "scum",
    "sucks",
    "wtf",
    "hell",
    "bloody",
    "nonsense",
    "screw",
    "screwed",
    "ugly",
    "lazy",
    "pathetic",
    "fool",
    "annoying",
    "hate",
    "shame",
    "dirty",
    "evil",
    "toxic",
    "nasty",
    "gross",
    "mad",
    "crazy",
    "fake",
    "liar",
    "cheater",
    "rude",
    "spam",
  ];

  const lowerText = text.toLowerCase();

  // Check for whole words only
  return words.some((word) => {
    const regex = new RegExp(`\\b${word}\\b`, "i"); // \b = word boundary, i = case-insensitive
    return regex.test(lowerText);
  });
};

export default containsBlockedWord;
