/**
 * EstimatePage.jsx - 警備料金シミュレーター（/estimate/）
 *
 * 警備の種類・時間帯・人数・日数を選ぶと、料金の目安をその場で計算する（サーバーは使わない）。
 * 下の欄にお名前などを入れると、条件と概算を本文に入れた「見積もり依頼メール」の下書きができる。
 *
 *   単価・割増率   … src/content/pricing.js の ESTIMATE
 *   計算のしかた   … ./estimate.js
 *   画面の文言     … src/content/{ja,en}/tools.js の estimate
 * /estimate/?service=traffic-security のように開くと、その警備を選んだ状態で始まる（診断の結果から使う）。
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
import { ESTIMATE, formatYen } from "../../content/pricing";
import { calcEstimate, normalizeInput } from "./estimate";
import { mailLines } from "./mail";
import MailComposer from "./MailComposer";
import { FEATURES } from "@edition/config";

const INITIAL = { service: "", slot: "", guards: "1", qualifiedCount: "0", weekdays: "5", holidays: "0", visits: "2", nightVisit: false };
const CONTACT = { company: "", name: "", phone: "", place: "", startDate: "", note: "" };

/** 数を入れる欄（ラベル・単位つき） */
function NumberField({ label, unit, value, min, max, onChange, hint }) {
  const id = useId();
  return (
    <div className="tool-field">
      <label htmlFor={id} className="tool-label">{label}</label>
      <div className="tool-number">
        <input
          id={id}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-describedby={hint ? `${id}-hint` : undefined}
        />
        <span className="tool-unit">{unit}</span>
      </div>
      {hint && <p id={`${id}-hint`} className="tool-hint">{hint}</p>}
    </div>
  );
}

/** 文字を入れる欄 */
function TextField({ label, value, onChange, type = "text", multiline = false, autoComplete }) {
  const id = useId();
  return (
    <div className="tool-field">
      <label htmlFor={id} className="tool-label">{label}</label>
      {multiline ? (
        <textarea id={id} className="tool-input" rows={3} value={value} onChange={(e) => onChange(e.target.value)} />
      ) : (
        <input id={id} className="tool-input" type={type} value={value} autoComplete={autoComplete} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

export default function EstimatePage() {
  const lang = useLang();
  const all = useContent();
  const t = all.tools.estimate;
  const hydrated = useHydrated();
  const [params] = useSearchParams();
  const [form, setForm] = useState(INITIAL);
  const [contact, setContact] = useState(CONTACT);
  const set = (key) => (value) => setForm((f) => ({ ...f, [key]: value }));
  const setC = (key) => (value) => setContact((c) => ({ ...c, [key]: value }));

  // 料金表にある警備だけを選択肢にする
  const services = all.services.items.filter((s) => ESTIMATE.services[s.slug]);

  // ?service=... で開いたときは、その警備を選んだ状態にする（事前HTML化のときは URL の値が分からないので、表示後に反映）
  // （描画中に1回だけ反映する。React の「描画中に state を合わせる」書き方）
  const requested = hydrated ? params.get("service") : null;
  const [applied, setApplied] = useState(null);
  if (requested && requested !== applied && ESTIMATE.services[requested]) {
    setApplied(requested);
    setForm((f) => ({ ...f, service: requested, slot: "" }));
  }

  const input = normalizeInput(form);
  const svc = ESTIMATE.services[input.service];
  const result = calcEstimate(form);
  const yen = (v) => formatYen(v, lang);
  const serviceTitle = services.find((s) => s.slug === input.service)?.title || "";

  // 見積もり依頼メールの本文
  const conditionRows = svc
    ? [
        [t.service, serviceTitle],
        ...(svc.unit === "visit"
          ? [[t.visits, `${input.visits}${t.visitsUnit}`], [t.nightVisit, input.nightVisit ? "○" : "—"]]
          : [
              [t.slot, t.slotNames[input.slot]],
              [t.guards, `${input.guards}${t.guardsUnit}`],
              ...(svc.qualified ? [[t.qualifiedCount, `${input.qualifiedCount}${t.guardsUnit}`]] : []),
            ]),
        [t.weekdays, `${input.weekdays}${t.daysUnit}`],
        [t.holidays, `${input.holidays}${t.daysUnit}`],
      ]
    : [];
  const body = [
    t.mailIntro,
    "",
    t.mailConditions,
    mailLines(conditionRows, t.blank),
    "",
    t.mailEstimate,
    result ? mailLines([[t.subtotal, yen(result.subtotal)], [t.total, yen(result.total)]], t.blank) : t.blank,
    "",
    t.mailContact,
    mailLines(
      [
        [t.company, contact.company],
        [t.name, contact.name],
        [t.phone, contact.phone],
        [t.place, contact.place],
        [t.startDate, contact.startDate],
        [t.note, contact.note],
      ],
      t.blank
    ),
  ].join("\n");

  return (
    <div className="corp tools-page">
      <PageHead
        title={t.title}
        description={t.description}
        jsonLd={breadcrumbJsonLd([
          { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
          { name: t.title, path: localizePath("/estimate", lang) },
        ])}
      />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Breadcrumb items={[{ name: t.title }]} />

      <section className="corp-section">
        <div className="corp-container tool-layout">
          <form className="tool-form" onSubmit={(e) => e.preventDefault()} aria-labelledby="estimate-form-title">
            <h2 id="estimate-form-title" className="tool-h2">{t.formTitle}</h2>

            <div className="tool-field">
              <label htmlFor="estimate-service" className="tool-label">{t.service}</label>
              <select
                id="estimate-service"
                className="tool-input"
                value={input.service}
                onChange={(e) => setForm((f) => ({ ...f, service: e.target.value, slot: "" }))}
              >
                <option value="">{t.servicePlaceholder}</option>
                {services.map((s) => (
                  <option key={s.slug} value={s.slug}>{s.title}</option>
                ))}
              </select>
              {svc && (
                <p className="tool-hint">
                  {svc.unit === "visit" ? t.unitVisit(yen(svc.price)) : t.unitHour(yen(svc.price))}
                </p>
              )}
            </div>

            {svc?.unit === "hour" && (
              <>
                <fieldset className="tool-field tool-radios">
                  <legend className="tool-label">{t.slot}</legend>
                  {svc.slots.map((slot) => (
                    <label key={slot} className={`tool-radio ${input.slot === slot ? "is-checked" : ""}`}>
                      <input type="radio" name="slot" value={slot} checked={input.slot === slot} onChange={() => set("slot")(slot)} />
                      <span>{t.slotNames[slot]}</span>
                    </label>
                  ))}
                </fieldset>
                <div className="tool-grid">
                  <NumberField label={t.guards} unit={t.guardsUnit} value={form.guards} min={1} max={ESTIMATE.maxGuards} onChange={set("guards")} />
                  {svc.qualified && (
                    <NumberField
                      label={t.qualifiedCount}
                      unit={t.guardsUnit}
                      value={form.qualifiedCount}
                      min={0}
                      max={input.guards}
                      onChange={set("qualifiedCount")}
                      hint={t.qualifiedHint}
                    />
                  )}
                </div>
              </>
            )}

            {svc?.unit === "visit" && (
              <div className="tool-grid">
                <NumberField label={t.visits} unit={t.visitsUnit} value={form.visits} min={1} max={ESTIMATE.maxVisits} onChange={set("visits")} />
                <label className="tool-check">
                  <input type="checkbox" checked={form.nightVisit} onChange={(e) => set("nightVisit")(e.target.checked)} />
                  <span>{t.nightVisit}</span>
                </label>
              </div>
            )}

            <div className="tool-grid">
              <NumberField label={t.weekdays} unit={t.daysUnit} value={form.weekdays} min={0} max={ESTIMATE.maxDays} onChange={set("weekdays")} />
              <NumberField label={t.holidays} unit={t.daysUnit} value={form.holidays} min={0} max={ESTIMATE.maxDays} onChange={set("holidays")} />
            </div>

            {FEATURES.diagnosis && (
              <p className="tool-aside">
                {t.toDiagnosis} <Link to="/diagnosis">{t.toDiagnosisLink} →</Link>
              </p>
            )}
          </form>

          {/* 計算結果（入力に合わせて自動で更新。読み上げソフトにも変化を伝える） */}
          <aside className="tool-result" aria-labelledby="estimate-result-title">
            <h2 id="estimate-result-title" className="tool-h2">{t.resultTitle}</h2>
            <div aria-live="polite">
              {result ? (
                <>
                  <p className="tool-result-total">
                    <span className="tool-result-label">{t.total}</span>
                    <span className="tool-result-value">{yen(result.total)}</span>
                  </p>
                  <dl className="tool-result-rows">
                    <div><dt>{t.subtotal}</dt><dd>{yen(result.subtotal)}</dd></div>
                    <div><dt>{t.tax(ESTIMATE.taxRate)}</dt><dd>{yen(result.tax)}</dd></div>
                    <div><dt>{t.perDay}</dt><dd>{yen(result.perDay)}</dd></div>
                    <div><dt>{serviceTitle}</dt><dd>{t.days(result.days)}</dd></div>
                  </dl>
                </>
              ) : (
                <p className="tool-result-empty">{t.resultEmpty}</p>
              )}
            </div>
            <ul className="tool-notes">
              {t.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
          </aside>
        </div>
      </section>

      <section className="corp-section corp-section--gray">
        <div className="corp-container svc-narrow">
          <div className="corp-section-head">
            <h2 className="corp-h2">{t.mailTitle}</h2>
            <p className="corp-section-sub">{t.mailLead}</p>
          </div>
          <div className="tool-grid tool-contact">
            <TextField label={t.company} value={contact.company} onChange={setC("company")} autoComplete="organization" />
            <TextField label={t.name} value={contact.name} onChange={setC("name")} autoComplete="name" />
            <TextField label={t.phone} value={contact.phone} onChange={setC("phone")} type="tel" autoComplete="tel" />
            <TextField label={t.startDate} value={contact.startDate} onChange={setC("startDate")} type="date" />
          </div>
          <TextField label={t.place} value={contact.place} onChange={setC("place")} />
          <TextField label={t.note} value={contact.note} onChange={setC("note")} multiline />
          <MailComposer to={profile.email} subject={t.mailSubject(serviceTitle)} body={body} />
        </div>
      </section>
    </div>
  );
}
