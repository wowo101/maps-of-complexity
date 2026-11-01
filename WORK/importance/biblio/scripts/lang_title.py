"""The language a judged work is read in, for the language bar (top_bar.py; Wolfgang, 2026-10-22).

OpenAlex's `language` is detected from the record's text and misfires on short or formula-laden titles (Physical
Review papers labelled Latvian, English monographs labelled German). A work is read in OpenAlex's language only where
its title agrees: the title is in a non-Latin script that language uses, or it holds more of that language's
function words than of English ones (a word both languages use counts for neither, an English possessive counts as
English), or as many with a letter that language uses and English does not; where the title cannot decide, the
abstract's function words do, and where neither can, OpenAlex's label stands. Every other work is read as English, the
all-language bar it had. A work OpenAlex labels English is read as English.
"""
import re

EN = {"the", "of", "and", "in", "for", "with", "on", "to", "from", "by", "an", "is", "are", "as", "at", "its", "into",
      "toward", "towards", "between", "through", "what", "how", "why", "under", "beyond", "about", "their", "this",
      "that", "new", "or", "not", "can", "does", "do", "be", "after", "within", "without", "over"}
FUNCTION = {
    "de": {"der", "die", "das", "und", "des", "den", "dem", "im", "in", "zur", "zum", "zu", "von", "vom", "mit", "als",
           "für", "über", "eine", "ein", "einer", "eines", "einem", "oder", "auf", "aus", "bei", "nach", "wie", "ist",
           "sind", "nicht", "durch", "wir", "bis", "so", "unter", "gegen", "ohne", "um", "am", "beim", "wo", "warum"},
    "fr": {"le", "la", "les", "des", "de", "du", "et", "en", "un", "une", "pour", "dans", "sur", "par", "au", "aux",
           "à", "est", "sans", "entre", "vers", "ou", "l", "d", "qui", "que", "comme", "leur", "leurs", "ce", "cette"},
    "es": {"el", "la", "los", "las", "de", "del", "y", "en", "un", "una", "para", "por", "con", "sobre", "como", "al",
           "desde", "entre", "su", "sus", "que", "o", "e", "hacia", "lo", "frente", "sin", "es"},
    "pt": {"o", "a", "os", "as", "de", "do", "da", "dos", "das", "e", "em", "no", "na", "nos", "nas", "um", "uma",
           "para", "por", "com", "sobre", "como", "ao", "à", "entre", "sua", "seu", "que", "sob", "pela", "pelo"},
    "it": {"il", "lo", "la", "i", "gli", "le", "di", "del", "della", "dei", "delle", "e", "in", "un", "una", "per",
           "con", "su", "tra", "fra", "che", "come", "al", "alla", "nel", "nella"},
    "nl": {"de", "het", "een", "en", "van", "in", "op", "voor", "met", "aan", "als", "bij", "naar", "uit", "over",
           "tot", "door", "is", "zijn", "of"},
    "da": {"og", "i", "af", "til", "en", "et", "den", "det", "de", "på", "med", "for", "som", "om", "fra"},
    "no": {"og", "i", "av", "til", "en", "et", "den", "det", "de", "på", "med", "for", "som", "om", "fra"},
    "sv": {"och", "i", "av", "till", "en", "ett", "den", "det", "de", "på", "med", "för", "som", "om", "från"},
    "pl": {"i", "w", "z", "na", "do", "o", "od", "po", "dla", "jako", "oraz", "się", "nie", "przez"},
    "hu": {"a", "az", "és", "egy", "ban", "ben", "nak", "nek", "hogy", "mint"},
}
# letters a language uses and English does not
MARKS = {"de": "äöüß", "fr": "éèêàçùâîôûëïœ", "es": "ñáéíóúü¿¡", "pt": "ãõçáéíóúâêô", "it": "àèéìòù",
         "nl": "ëï", "da": "æøå", "no": "æøå", "sv": "åäö", "pl": "ąćęłńóśźż", "hu": "áéíóöőúüű"}
# scripts: a title mostly in one of these is in a language that uses it
SCRIPTS = {"Cyrillic": (0x0400, 0x04FF), "Greek": (0x0370, 0x03FF), "Hangul": (0xAC00, 0xD7AF),
           "CJK": (0x4E00, 0x9FFF), "Kana": (0x3040, 0x30FF), "Arabic": (0x0600, 0x06FF), "Hebrew": (0x0590, 0x05FF)}
USES = {"ru": {"Cyrillic"}, "uk": {"Cyrillic"}, "sr": {"Cyrillic"}, "bg": {"Cyrillic"}, "el": {"Greek"},
        "ko": {"Hangul"}, "ja": {"CJK", "Kana"}, "zh": {"CJK"}, "ar": {"Arabic"}, "fa": {"Arabic"}, "he": {"Hebrew"}}


def script_share(title, names):
    letters = [c for c in title if c.isalpha()]
    if not letters:
        return 0.0
    rng = [SCRIPTS[n] for n in names]
    return sum(any(a <= ord(c) <= b for a, b in rng) for c in letters) / len(letters)


CONTRACTED = {"it", "that", "there", "here", "what", "who", "he", "she", "let", "where"}  # 's after these is "is" or "us"


def votes(text, lang):
    """(the language's function words, English ones) in a text. A word both lists hold is evidence for neither; an
    English possessive ('s after a word that is not contracted with it) is an English one."""
    text = (text or "").lower()
    words = re.findall(r"[^\W\d_]+", text)
    own_set = FUNCTION.get(lang, set())
    possessive = sum(m.group(1) not in CONTRACTED for m in re.finditer(r"([^\W\d_]+)['’]s\b", text))
    return sum(w in own_set and w not in EN for w in words), sum(w in EN and w not in own_set for w in words) + possessive


def reading(title, lang, abstract=None):
    """The language a work is read in: OpenAlex's where the title agrees with it, else 'en'. The title decides by its
    script, or by its function words, or, where they tie, by a letter of the language; where it cannot decide, the
    abstract's function words; where neither can, OpenAlex's label stands."""
    if not lang or lang == "en":
        return "en"
    t = (title or "").lower()
    if lang in USES:
        return lang if script_share(t, USES[lang]) >= 0.3 else "en"
    own, en = votes(t, lang)
    if own != en:
        return lang if own > en else "en"
    if any(c in MARKS.get(lang, "") for c in t):
        return lang
    own, en = votes(abstract, lang)
    return "en" if en > own else lang
