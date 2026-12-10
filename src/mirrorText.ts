const segmenter = new Intl.Segmenter("en", { granularity: "grapheme" });

export function mirrorText(str: string): string {
    return [...segmenter.segment(str)]
        .map((s) => MIRROR_MAP[s.segment] || s.segment)
        .reverse()
        .join("");
}

const MIRROR_MAP: { [key: string]: string } = {
    "(": ")",
    ")": "(",
    "[": "]",
    "]": "[",
    "{": "}",
    "}": "{",
    "<": ">",
    ">": "<",
    "/": "\\",
    "\\": "/",
    "«": "»",
    "»": "«",
    "‹": "›",
    "›": "‹",
    "⟨": "⟩",
    "⟩": "⟨",
    "⟪": "⟫",
    "⟫": "⟪",
    "⁅": "⁆",
    "⁆": "⁅",
};
