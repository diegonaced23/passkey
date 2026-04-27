// 256-word list for passphrase generation.
// 256 = 2^8, so each word adds exactly 8 bits of entropy and index selection
// with (rand % 256) on a Uint32 value has zero modular bias.
// Words are short (3-8 chars), unambiguous, and easy to type/remember.
// We intentionally avoid the EFF 2048-word list (11 bits/word) to keep
// the bundle small and passphrases short enough to be practical.

export const WORDLIST: readonly string[] = [
  "able","acid","aged","also","area","army","away","baby","back","ball",
  "band","bank","base","bath","bear","beat","been","bell","best","bike",
  "bird","bite","blue","boat","body","bold","bone","book","born","both",
  "bowl","bulk","burn","busy","cake","call","calm","came","camp","card",
  "care","cart","case","cash","cast","cave","chef","chip","city","clam",
  "clay","clip","club","clue","coal","coat","code","coil","cold","comb",
  "come","cook","cool","cope","copy","cord","core","corn","cost","cozy",
  "crab","crew","crop","cube","cure","curl","cyan","dark","dart","data",
  "dawn","days","dead","deal","dean","dear","deck","deep","deer","deny",
  "desk","dial","dice","diet","disk","dive","dock","dome","done","door",
  "dose","down","draw","drew","drip","drop","drum","dual","dune","dust",
  "duty","each","earn","ease","east","edge","else","emit","epic","even",
  "ever","exam","face","fact","fail","fair","fall","farm","fast","fate",
  "feed","feel","feet","fell","felt","fern","file","fill","film","find",
  "fire","fish","fist","flat","flew","flip","flow","foam","fold","folk",
  "fond","font","food","fool","ford","form","fort","frog","from","fuel",
  "full","fund","fuse","gain","game","gate","gave","gear","gene","glow",
  "glue","goal","gold","golf","gone","good","grab","grad","gray","grew",
  "grid","grin","grip","grow","gulf","gust","half","hall","hand","hang",
  "hard","harm","harp","hash","have","head","heap","heat","heel","help",
  "herb","herd","hero","hide","high","hill","hint","hold","hole","home",
  "hood","hook","hope","horn","host","huge","hull","hunt","hurl","hurt",
  "icon","idea","into","iris","item","join","joke","jump","just","keen",
  "keep","kind","king","kiss","knot","lake","lamp","land","lane","last",
  "late","lead","leaf","lean","left","lens","lift","like","lime","link",
  "lion","list","live","load","lock","loft",
] as const;
