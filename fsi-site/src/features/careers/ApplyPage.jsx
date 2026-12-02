/**
 * ApplyPage.jsx - 応募メールの作成（/recruit/apply/。廉価版のみ）
 *
 * 職種・希望の勤務エリア・勤務の希望などを選ぶと、応募メールの下書きを作る。
 * 入力内容はこのサイトに送信・保存しない（利用者のメールソフトから送ってもらう）。
 *   宛先   … src/content/company-profile.js の recruitEmail
 *   職種   … src/content/{ja,en}/recruit.js の jobs.items
 *   エリア … src/content/{ja,en}/areas.js の items
 *   文言   … src/content/{ja,en}/careers.js の apply
 * /recruit/apply/?job=facility-guard のように開くと、その職種を選んだ状態で始まる（職種の詳細ページから使う）。
 */
import { useId, useState } from "react";
import { useSearchParams } from "react-router-dom";
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import PageHero from "../../components/layout/PageHero";
import Breadcrumb from "../../components/layout/Breadcrumb";
import useHydrated from "../../components/ui/useHydrated";
import { breadcrumbJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import profile from "../../content/company-profile";
import { mailLines } from "../tools/mail";
import MailComposer from "../tools/MailComposer";

function Field({ label, children }) {
  const id = useId();
  return (
    <div className="tool-field">
      <label htmlFor={id} className="tool-label">{label}</label>
      {children(id)}
    </div>
  );
}

function Choice({ label, name, options, value, onChange }) {
  return (
    <fieldset className="tool-field tool-radios">
      <legend className="tool-label">{label}</legend>
      {options.map((opt) => (
        <label key={opt} className={`tool-radio ${value === opt ? "is-checked" : ""}`}>
          <input type="radio" name={name} value={opt} checked={value === opt} onChange={() => onChange(opt)} />
          <span>{opt}</span>
        </label>
      ))}
    </fieldset>
  );
}

const INITIAL = { job: "", hiringType: "", name: "", kana: "", phone: "", area: "", shift: "", start: "", license: false, message: "" };

export default function ApplyPage() {
  const lang = useLang();
  const all = useContent();
  const t = all.careers.apply;
  const jobs = all.recruit.jobs.items;
  const areas = all.areas.items;
  const quals = all.careers.qualifications.items.map((q) => q.name);
  const hydrated = useHydrated();
  const [params] = useSearchParams();
  const [form, setForm] = useState(INITIAL);
  const [held, setHeld] = useState([]);
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));

  // ?job=... で開いたときは、その職種を選んだ状態にする（表示後に1回だけ反映）
  const requested = hydrated ? params.get("job") : null;
  const [applied, setApplied] = useState(null);
  if (requested && requested !== applied && jobs.some((j) => j.slug === requested)) {
    setApplied(requested);
    setForm((f) => ({ ...f, job: requested }));
  }

  const job = jobs.find((j) => j.slug === form.job);
  const areaName = form.area === "any" ? t.areaAny : areas.find((a) => a.slug === form.area)?.name || "";
  const qualText = [...held, ...(form.license ? [t.driverLicense] : [])].join(" / ") || t.none;
  const ready = form.name.trim() !== "" && form.phone.trim() !== "";

  const body = [
    t.mailIntro,
    "",
    mailLines(
      [
        [t.job, job?.title || ""],
        [t.hiringType, form.hiringType],
        [t.name, form.name],
        [t.kana, form.kana],
        [t.phone, form.phone],
        [t.area, areaName],
        [t.shift, form.shift],
        [t.start, form.start],
        [t.qualifications, qualText],
      ].map(([label, value]) => [label.replace(/（必須）|\s*\(required\)|\s*\(optional\)/, ""), value]),
      t.blank
    ),
    "",
    `${t.message.replace(/（.*）/, "")}:`,
    form.message || t.blank,
  ].join("\n");

  const toggleQual = (name) => setHeld((list) => (list.includes(name) ? list.filter((n) => n !== name) : [...list, name]));

  return (
    <div className="corp tools-page">
      <PageHead
        title={t.title}
        description={t.description}
        jsonLd={breadcrumbJsonLd([
          { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
          { name: all.recruit.title, path: localizePath("/recruit", lang) },
          { name: t.title, path: localizePath("/recruit/apply", lang) },
        ])}
      />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Breadcrumb items={[{ name: all.recruit.title, to: "/recruit" }, { name: t.title }]} />

      <section className="corp-section">
        <div className="corp-container svc-narrow">
          <form className="tool-form" onSubmit={(e) => e.preventDefault()} aria-labelledby="apply-form-title">
            <h2 id="apply-form-title" className="tool-h2">{t.formTitle}</h2>

            <div className="tool-grid">
              <Field label={t.job}>
                {(id) => (
                  <select id={id} className="tool-input" value={form.job} onChange={(e) => set("job")(e.target.value)}>
                    <option value="">{t.jobPlaceholder}</option>
                    {jobs.map((j) => <option key={j.slug} value={j.slug}>{j.title}</option>)}
                  </select>
                )}
              </Field>
              <Field label={t.area}>
                {(id) => (
                  <select id={id} className="tool-input" value={form.area} onChange={(e) => set("area")(e.target.value)}>
                    <option value="">{t.jobPlaceholder}</option>
                    {areas.map((a) => <option key={a.slug} value={a.slug}>{a.name}</option>)}
                    <option value="any">{t.areaAny}</option>
                  </select>
                )}
              </Field>
            </div>

            <Choice label={t.hiringType} name="hiringType" options={all.recruit.jobs.filters.types} value={form.hiringType} onChange={set("hiringType")} />

            <div className="tool-grid">
              <Field label={t.name}>
                {(id) => <input id={id} className="tool-input" required autoComplete="name" value={form.name} onChange={(e) => set("name")(e.target.value)} />}
              </Field>
              <Field label={t.kana}>
                {(id) => <input id={id} className="tool-input" value={form.kana} onChange={(e) => set("kana")(e.target.value)} />}
              </Field>
              <Field label={t.phone}>
                {(id) => <input id={id} className="tool-input" type="tel" required autoComplete="tel" value={form.phone} onChange={(e) => set("phone")(e.target.value)} />}
              </Field>
            </div>

            <Choice label={t.shift} name="shift" options={t.shiftOptions} value={form.shift} onChange={set("shift")} />
            <Choice label={t.start} name="start" options={t.startOptions} value={form.start} onChange={set("start")} />

            <fieldset className="tool-field">
              <legend className="tool-label">{t.qualifications}</legend>
              <div className="tool-checks">
                {quals.map((q) => (
                  <label key={q} className="tool-check">
                    <input type="checkbox" checked={held.includes(q)} onChange={() => toggleQual(q)} />
                    <span>{q}</span>
                  </label>
                ))}
                <label className="tool-check">
                  <input type="checkbox" checked={form.license} onChange={(e) => set("license")(e.target.checked)} />
                  <span>{t.driverLicense}</span>
                </label>
              </div>
            </fieldset>

            <Field label={t.message}>
              {(id) => <textarea id={id} className="tool-input" rows={4} value={form.message} onChange={(e) => set("message")(e.target.value)} />}
            </Field>
          </form>

          {!ready && <p className="tool-warn">{t.required}</p>}
          <MailComposer to={profile.recruitEmail} subject={t.mailSubject(job?.title, form.name)} body={body} disabled={!ready} />
          <p className="tool-hint">
            {t.privacy} <Link to="/privacy">{t.privacyLink}</Link>
          </p>
        </div>
      </section>
    </div>
  );
}
