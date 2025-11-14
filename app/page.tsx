"use client";

import { useMemo, useState } from "react";
import type { AdInput, Platform, Tone } from "@/lib/generate";

const DEFAULTS: AdInput = {
  marka: "Drewno&Ziele?",
  lokalizacja: "Mazowieckie",
  typMebli: ["sto?y ogrodowe", "?awki", "donice drewniane"],
  materialy: ["d?b", "modrzew", "stal ocynkowana"],
  styl: ["nowoczesny", "skandynawski"],
  unikalnaPropozycja: "Rzemie?lnicza jako??, projekty 3D i monta? w 14 dni",
  grupaDocelowa: "w?a?ciciele dom?w jednorodzinnych, 30?55 lat",
  platforma: "Facebook",
  tonKomunikacji: "Rzemie?lniczy",
  promocja: "-10% na zestawy do ko?ca miesi?ca",
  budzetMiesieczny: 3000,
};

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="card p-5">
      <h2 className="section-title mb-4">{title}</h2>
      {children}
    </section>
  );
}

export default function Page() {
  const [form, setForm] = useState<AdInput>(DEFAULTS);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);

  const asJSON = useMemo(() => (result ? JSON.stringify(result, null, 2) : ""), [result]);

  const update = (patch: Partial<AdInput>) => setForm((f) => ({ ...f, ...patch }));

  const toggleInArray = (key: keyof AdInput, value: string) => {
    setForm((f) => {
      const arr = new Set((f[key] as string[]) || []);
      if (arr.has(value)) arr.delete(value); else arr.add(value);
      return { ...f, [key]: Array.from(arr) } as AdInput;
    });
  };

  const submit = async () => {
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "B??d generowania");
      setResult(data);
      savePreset();
    } catch (e: any) {
      alert(e.message || "Wyst?pi? b??d");
    } finally {
      setLoading(false);
    }
  };

  const savePreset = () => {
    try {
      const presets = JSON.parse(localStorage.getItem("presets") || "[]");
      presets.unshift({ name: `${form.marka} ? ${new Date().toLocaleString("pl-PL")} `, form });
      localStorage.setItem("presets", JSON.stringify(presets).slice(0, 50_000));
    } catch {}
  };

  const loadPreset = (idx: number) => {
    const presets = JSON.parse(localStorage.getItem("presets") || "[]");
    const p = presets[idx];
    if (p?.form) setForm(p.form);
  };

  const copy = async (text: string) => {
    await navigator.clipboard.writeText(text);
  };

  const download = (filename: string, content: string, type: string) => {
    const blob = new Blob([content], { type });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6">
      <Section title="Konfiguracja kampanii">
        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="label">Marka</label>
            <input className="input" value={form.marka} onChange={(e) => update({ marka: e.target.value })} />
          </div>
          <div>
            <label className="label">Lokalizacja</label>
            <input className="input" value={form.lokalizacja} onChange={(e) => update({ lokalizacja: e.target.value })} />
          </div>
          <div>
            <label className="label">Unikalna propozycja (USP)</label>
            <input className="input" value={form.unikalnaPropozycja} onChange={(e) => update({ unikalnaPropozycja: e.target.value })} />
          </div>
          <div>
            <label className="label">Grupa docelowa</label>
            <input className="input" value={form.grupaDocelowa} onChange={(e) => update({ grupaDocelowa: e.target.value })} />
          </div>
          <div>
            <label className="label">Platforma</label>
            <select className="select" value={form.platforma} onChange={(e) => update({ platforma: e.target.value as Platform })}>
              {(["Facebook","Instagram","Google Ads","Allegro","OLX","LinkedIn"] as Platform[]).map(p => (
                <option key={p} value={p}>{p}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Ton komunikacji</label>
            <select className="select" value={form.tonKomunikacji} onChange={(e) => update({ tonKomunikacji: e.target.value as Tone })}>
              {(["Profesjonalny","Przyjazny","Premium","Rzemie?lniczy","Dynamiczny","Minimalistyczny"] as Tone[]).map(t => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label">Promocja</label>
            <input className="input" value={form.promocja || ''} onChange={(e) => update({ promocja: e.target.value })} placeholder="np. -10% do ko?ca miesi?ca" />
          </div>
          <div>
            <label className="label">Bud?et miesi?czny (PLN)</label>
            <input className="input" type="number" value={form.budzetMiesieczny || ''} onChange={(e) => update({ budzetMiesieczny: Number(e.target.value || 0) })} />
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-4 mt-4">
          <div>
            <label className="label">Typy mebli</label>
            <div className="flex flex-wrap gap-2">
              {["sto?y ogrodowe","?awki","krzes?a","pergole","donice","skrzynie","le?aki"].map((t) => (
                <button key={t} className={`px-3 py-1 rounded-lg text-sm border ${form.typMebli.includes(t) ? 'bg-brand-500 border-brand-500' : 'bg-neutral-800 border-white/10'}`} onClick={(e) => { e.preventDefault(); toggleInArray("typMebli", t); }}>{t}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Materia?y</label>
            <div className="flex flex-wrap gap-2">
              {["d?b","modrzew","sosna","termo-drewno","stal ocynkowana","aluminium"].map((t) => (
                <button key={t} className={`px-3 py-1 rounded-lg text-sm border ${form.materialy.includes(t) ? 'bg-brand-500 border-brand-500' : 'bg-neutral-800 border-white/10'}`} onClick={(e) => { e.preventDefault(); toggleInArray("materialy", t); }}>{t}</button>
              ))}
            </div>
          </div>
          <div>
            <label className="label">Styl</label>
            <div className="flex flex-wrap gap-2">
              {["nowoczesny","skandynawski","rustykalny","industrialny","minimalistyczny"].map((t) => (
                <button key={t} className={`px-3 py-1 rounded-lg text-sm border ${form.styl.includes(t) ? 'bg-brand-500 border-brand-500' : 'bg-neutral-800 border-white/10'}`} onClick={(e) => { e.preventDefault(); toggleInArray("styl", t); }}>{t}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex gap-3">
          <button className="btn-primary px-4 py-2" onClick={submit} disabled={loading}>{loading ? 'Generuj??' : 'Generuj reklam?'}</button>
          <button className="btn-secondary px-4 py-2" onClick={() => download("preset.json", JSON.stringify(form,null,2), 'application/json')}>Pobierz preset</button>
          <button className="btn-secondary px-4 py-2" onClick={() => loadPreset(0)}>Wczytaj ostatni preset</button>
        </div>
      </Section>

      {result && (
        <Section title="Wynik">
          <div className="grid md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="card p-4">
                <h3 className="font-semibold mb-2">Nag??wki</h3>
                <ul className="list-disc list-inside text-sm text-neutral-200 space-y-1">
                  {result.naglowki.map((h: string) => <li key={h}>{h}</li>)}
                </ul>
              </div>
              <div className="card p-4">
                <h3 className="font-semibold mb-2">Tekst g??wny</h3>
                <pre className="whitespace-pre-wrap text-sm text-neutral-200">{result.tekstGlowny}</pre>
              </div>
              <div className="card p-4">
                <h3 className="font-semibold mb-2">CTA</h3>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-sm text-neutral-200">{result.callToAction}</span>
                  <button className="btn-secondary px-3 py-1 text-xs" onClick={() => copy(result.callToAction)}>Kopiuj</button>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="card p-4">
                <h3 className="font-semibold mb-2">Hashtagi</h3>
                <div className="text-sm text-neutral-200 flex flex-wrap gap-2">
                  {result.hashtagi.map((h: string) => <span key={h} className="px-2 py-1 rounded bg-neutral-800">{h}</span>)}
                </div>
              </div>
              <div className="card p-4">
                <h3 className="font-semibold mb-2">S?owa kluczowe</h3>
                <ul className="list-disc list-inside text-sm text-neutral-200 space-y-1">
                  {result.slowaKluczowe.map((h: string) => <li key={h}>{h}</li>)}
                </ul>
              </div>
              <div className="card p-4">
                <h3 className="font-semibold mb-2">Grupy odbiorc?w</h3>
                <ul className="list-disc list-inside text-sm text-neutral-200 space-y-1">
                  {result.grupyOdbiorcow.map((h: string) => <li key={h}>{h}</li>)}
                </ul>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4 mt-4">
            <div className="card p-4">
              <h3 className="font-semibold mb-2">Propozycje kreacji i prompt?w</h3>
              <ul className="list-disc list-inside text-sm text-neutral-200 space-y-2">
                {result.propozycjeKreacji.map((k: any, idx: number) => (
                  <li key={idx}>
                    <div className="font-medium">{k.opis}</div>
                    <div className="text-xs text-neutral-400 break-words">{k.promptObrazu}</div>
                  </li>
                ))}
              </ul>
            </div>
            <div className="card p-4">
              <h3 className="font-semibold mb-2">Szkic wideo (15s)</h3>
              <ol className="list-decimal list-inside text-sm text-neutral-200 space-y-1">
                {result.szkicVideo.map((s: string, i: number) => <li key={i}>{s}</li>)}
              </ol>
            </div>
          </div>

          <div className="card p-4 mt-4">
            <h3 className="font-semibold mb-2">SEO i UTM</h3>
            <div className="text-sm text-neutral-200 space-y-1">
              <div><span className="text-neutral-400">Tytu?:</span> {result.meta.tytulSEO}</div>
              <div><span className="text-neutral-400">Opis:</span> {result.meta.opisSEO}</div>
              <div><span className="text-neutral-400">UTM:</span> {result.meta.utm}</div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button className="btn-secondary px-4 py-2" onClick={() => copy(asJSON)}>Kopiuj JSON</button>
            <button className="btn-secondary px-4 py-2" onClick={() => download("reklama.json", asJSON, 'application/json')}>Pobierz JSON</button>
            <button className="btn-secondary px-4 py-2" onClick={() => download("reklama.txt", `${result.naglowki.join('\n')}\n\n${result.tekstGlowny}\n\nCTA: ${result.callToAction}`, 'text/plain')}>Pobierz TXT</button>
          </div>
        </Section>
      )}
    </div>
  );
}
