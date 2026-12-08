import type { Lang } from "@/lib/i18n";

export type VoiceId = "ml-female" | "ml-male" | "en-female" | "en-male";

export type VoiceOption = {
  id: VoiceId;
  name: string;
  gender: "female" | "male";
};

/**
 * Neural voices used for the quiz read-aloud. The short names are Azure/Edge
 * neural voices, so Malayalam is spoken as Malayalam instead of being read by
 * whatever regional voice happens to be installed on the visitor's device.
 */
export const voiceNames: Record<VoiceId, string> = {
  "ml-female": "ml-IN-SobhanaNeural",
  "ml-male": "ml-IN-MidhunNeural",
  "en-female": "en-IN-NeerjaNeural",
  "en-male": "en-IN-PrabhatNeural",
};

export const voicesByLang: Record<Lang, VoiceOption[]> = {
  ml: [
    { id: "ml-female", name: "Sobhana", gender: "female" },
    { id: "ml-male", name: "Midhun", gender: "male" },
  ],
  en: [
    { id: "en-female", name: "Neerja", gender: "female" },
    { id: "en-male", name: "Prabhat", gender: "male" },
  ],
};

export function defaultVoiceFor(lang: Lang): VoiceId {
  return lang === "ml" ? "ml-female" : "en-female";
}
