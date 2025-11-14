import { NextResponse } from "next/server";
import { generateAd, type AdInput } from "@/lib/generate";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as Partial<AdInput>;

    const required = ["marka","lokalizacja","typMebli","materialy","styl","unikalnaPropozycja","grupaDocelowa","platforma","tonKomunikacji"] as const;
    for (const key of required) {
      if (!body[key] || (Array.isArray(body[key]) && (body[key] as unknown[]).length === 0)) {
        return NextResponse.json({ error: `Brak pola: ${key}` }, { status: 400 });
      }
    }

    const result = generateAd(body as AdInput);
    return NextResponse.json(result);
  } catch (e) {
    return NextResponse.json({ error: "Nieprawid?owy JSON" }, { status: 400 });
  }
}
