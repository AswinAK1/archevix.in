import { NextResponse } from "next/server";
import { MsEdgeTTS, OUTPUT_FORMAT } from "msedge-tts";
import { voiceNames, type VoiceId } from "@/lib/voices";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const MAX_TEXT = 1200;
const RATE_LIMIT = 40;
const WINDOW_MS = 60_000;

const hits = new Map<string, { count: number; reset: number }>();

function withinLimit(key: string) {
  const now = Date.now();
  const entry = hits.get(key);

  if (!entry || entry.reset < now) {
    hits.set(key, { count: 1, reset: now + WINDOW_MS });
    return true;
  }

  if (entry.count >= RATE_LIMIT) return false;
  entry.count += 1;
  return true;
}

function escapeXml(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;")
    .replace(/[\u0000-\u001f]/g, " ");
}

export async function POST(request: Request) {
  const ip =
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    request.headers.get("x-real-ip") ||
    "local";

  if (!withinLimit(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let payload: { text?: unknown; voice?: unknown };
  try {
    payload = (await request.json()) as { text?: unknown; voice?: unknown };
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const text = typeof payload.text === "string" ? payload.text.trim().slice(0, MAX_TEXT) : "";
  const voice = typeof payload.voice === "string" ? (payload.voice as VoiceId) : null;

  if (!text) {
    return NextResponse.json({ error: "Missing text" }, { status: 400 });
  }

  const voiceName = voice ? voiceNames[voice] : null;
  if (!voiceName) {
    return NextResponse.json({ error: "Unknown voice" }, { status: 400 });
  }

  try {
    const tts = new MsEdgeTTS({ connectionTimeoutMs: 8000, synthesisTimeoutMs: 25000 });
    await tts.setMetadata(voiceName, OUTPUT_FORMAT.AUDIO_24KHZ_48KBITRATE_MONO_MP3);
    const { audioStream } = tts.toStream(escapeXml(text));

    const chunks: Buffer[] = [];
    for await (const chunk of audioStream) {
      chunks.push(Buffer.from(chunk));
    }
    tts.close();

    const audio = Buffer.concat(chunks);
    if (audio.length === 0) {
      throw new Error("Synthesis returned no audio");
    }

    return new NextResponse(new Uint8Array(audio), {
      status: 200,
      headers: {
        "Content-Type": "audio/mpeg",
        "Content-Length": String(audio.length),
        "Cache-Control": "private, max-age=1800",
      },
    });
  } catch (error) {
    console.error("[speech] synthesis failed", error);
    return NextResponse.json({ error: "Speech synthesis failed" }, { status: 502 });
  }
}
