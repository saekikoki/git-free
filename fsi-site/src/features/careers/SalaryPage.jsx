/**
 * SalaryPage.jsx - 給与シミュレーター（/recruit/salary/。廉価版のみ）
 *
 * 日勤・夜勤・24時間勤務の1か月の回数と手当から、月収・年収の目安を計算する（サーバーは使わない）。
 *   金額   … src/content/pricing.js の PAY
 *   文言   … src/content/{ja,en}/careers.js の salary
 */
import { useId, useState } from "react";
import Link from "../../i18n/LocalizedLink";
import PageHead from "../../components/layout/PageHead";
import PageHero from "../../components/layout/PageHero";
import Breadcrumb from "../../components/layout/Breadcrumb";
import { breadcrumbJsonLd } from "../../components/layout/seo";
import { localizePath, useLang } from "../../i18n/lang";
import { useContent } from "../../content";
import { PAY, formatYen } from "../../content/pricing";

const toInt = (v, max) => Math.min(max, Math.max(0, Math.floor(Number(v)) || 0));

/** 給与の目安を計算する */
function calcSalary(input) {
  const counts = Object.fromEntries(Object.keys(PAY.shifts).map((k) => [k, toInt(input.shifts[k], PAY.maxShifts)]));
  const shiftPay = Object.entries(counts).reduce((sum, [k, n]) => sum + PAY.shifts[k] * n, 0);
  const allowancePay =
    toInt(input.qualification, PAY.maxQualifications) * PAY.allowances.qualification +
    (input.leader ? PAY.allowances.leader : 0) +
    (input.family ? PAY.allowances.family : 0);
  const shiftCount = counts.day + counts.night + counts.full;
  // 24時間勤務は2日分の勤務として数える
  const shiftUnits = counts.day + counts.night + counts.full * 2;
  const monthly = shiftPay + allowancePay;
  return { shiftPay, allowancePay, monthly, yearly: monthly * 12, shiftCount, tooMany: shiftUnits > PAY.warnShifts };
}

function CountField({ label, hint, unit, value, max, onChange }) {
  const id = useId();
  return (
    <div className="tool-field">
      <label htmlFor={id} className="tool-label">{label}</label>
      <div className="tool-number">
        <input id={id} type="number" inputMode="numeric" min={0} max={max} value={value} onChange={(e) => onChange(e.target.value)} aria-describedby={`${id}-hint`} />
        <span className="tool-unit">{unit}</span>
      </div>
      <p id={`${id}-hint`} className="tool-hint">{hint}</p>
    </div>
  );
}

export default function SalaryPage() {
  const lang = useLang();
  const all = useContent();
  const t = all.careers.salary;
  const yen = (v) => formatYen(v, lang);
  const [shifts, setShifts] = useState({ day: "12", night: "6", full: "0" });
  const [extra, setExtra] = useState({ qualification: "0", leader: false, family: false });
  const r = calcSalary({ shifts, ...extra });

  return (
    <div className="corp tools-page">
      <PageHead
        title={t.title}
        description={t.description}
        jsonLd={breadcrumbJsonLd([
          { name: all.common.breadcrumbTop, path: localizePath("/", lang) },
          { name: all.recruit.title, path: localizePath("/recruit", lang) },
          { name: t.title, path: localizePath("/recruit/salary", lang) },
        ])}
      />
      <PageHero eyebrow={t.eyebrow} title={t.title} lead={t.lead} />
      <Breadcrumb items={[{ name: all.recruit.title, to: "/recruit" }, { name: t.title }]} />

      <section className="corp-section">
        <div className="corp-container tool-layout">
          <form className="tool-form" onSubmit={(e) => e.preventDefault()} aria-labelledby="salary-form-title">
            <h2 id="salary-form-title" className="tool-h2">{t.formTitle}</h2>
            <div className="tool-grid tool-grid--3">
              {Object.keys(PAY.shifts).map((k) => (
                <CountField
                  key={k}
                  label={t.shifts[k]}
                  hint={t.perShift(yen(PAY.shifts[k]))}
                  unit={t.countUnit}
                  value={shifts[k]}
                  max={PAY.maxShifts}
                  onChange={(v) => setShifts((s) => ({ ...s, [k]: v }))}
                />
              ))}
            </div>

            <fieldset className="tool-field">
              <legend className="tool-label">{t.allowancesTitle}</legend>
              {t.allowances.map((a) =>
                a.type === "count" ? (
                  <CountField
                    key={a.id}
                    label={a.label}
                    hint={a.hint(yen(PAY.allowances[a.id]))}
                    unit={a.unit}
                    value={extra[a.id]}
                    max={PAY.maxQualifications}
                    onChange={(v) => setExtra((x) => ({ ...x, [a.id]: v }))}
                  />
                ) : (
                  <label key={a.id} className="tool-check">
                    <input type="checkbox" checked={extra[a.id]} onChange={(e) => setExtra((x) => ({ ...x, [a.id]: e.target.checked }))} />
                    <span>{a.label} <small className="tool-hint-inline">{a.hint(yen(PAY.allowances[a.id]))}</small></span>
                  </label>
                )
              )}
            </fieldset>
          </form>

          <aside className="tool-result" aria-labelledby="salary-result-title">
            <h2 id="salary-result-title" className="tool-h2">{t.resultTitle}</h2>
            <div aria-live="polite">
              {r.shiftCount > 0 ? (
                <>
                  <p className="tool-result-total">
                    <span className="tool-result-label">{t.monthly}</span>
                    <span className="tool-result-value">{yen(r.monthly)}</span>
                  </p>
                  <dl className="tool-result-rows">
                    <div><dt>{t.yearly}</dt><dd>{yen(r.yearly)}</dd></div>
                    <div><dt>{t.shiftPay}</dt><dd>{yen(r.shiftPay)}</dd></div>
                    <div><dt>{t.allowancePay}</dt><dd>{yen(r.allowancePay)}</dd></div>
                    <div><dt>{t.shiftCount(r.shiftCount)}</dt><dd /></div>
                  </dl>
                  {r.tooMany && <p className="tool-warn" role="alert">{t.tooMany}</p>}
                </>
              ) : (
                <p className="tool-result-empty">{t.empty}</p>
              )}
            </div>
            <ul className="tool-notes">
              {t.notes.map((n) => <li key={n}>{n}</li>)}
            </ul>
            <div className="tool-result-actions">
              <Link to="/recruit/apply" className="hero-v2-btn hero-v2-btn-primary">{t.toApply}</Link>
              <Link to="/recruit" className="contact-mail-btn">{t.toJobs}</Link>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
