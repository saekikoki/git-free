/**
 * estimate.js - 警備料金の概算を計算する（画面を持たない計算だけの関数）
 *
 * 単価は src/content/pricing.js の ESTIMATE。
 * 計算の考え方:
 *   時間単価の警備 … (単価 × 通常の時間 + 単価 × 深夜の時間 × 深夜割増) × 人数
 *                    + 検定合格警備員の加算 × その人数
 *                    を1日分とし、平日の日数分と、土日祝（割増）の日数分を足す
 *   巡回警備       … 単価 × 回数（夜間は深夜割増）を1日分とし、同じく日数分を足す
 */
import { ESTIMATE } from "../../content/pricing";

const toInt = (v, min, max) => {
  const n = Math.floor(Number(v));
  if (!Number.isFinite(n)) return min;
  return Math.min(max, Math.max(min, n));
};

/** 入力値を、使える範囲に直す（画面の入力欄にも使う） */
export function normalizeInput(input, cfg = ESTIMATE) {
  const svc = cfg.services[input.service] || null;
  const slots = svc?.slots || [];
  const guards = toInt(input.guards, 1, cfg.maxGuards);
  return {
    service: svc ? input.service : "",
    slot: slots.includes(input.slot) ? input.slot : slots[0] || "",
    guards,
    qualifiedCount: svc?.qualified ? toInt(input.qualifiedCount, 0, guards) : 0,
    weekdays: toInt(input.weekdays, 0, cfg.maxDays),
    holidays: toInt(input.holidays, 0, cfg.maxDays),
    visits: toInt(input.visits, 1, cfg.maxVisits),
    nightVisit: Boolean(input.nightVisit),
  };
}

/**
 * 概算を計算する。計算できない入力（警備の種類が未選択、日数が0）なら null。
 * @returns {{ subtotal: number, tax: number, total: number, perDay: number, days: number, unit: string } | null}
 */
export function calcEstimate(rawInput, cfg = ESTIMATE) {
  const input = normalizeInput(rawInput, cfg);
  const svc = cfg.services[input.service];
  const days = input.weekdays + input.holidays;
  if (!svc || days === 0) return null;

  let perDay;
  if (svc.unit === "visit") {
    perDay = svc.price * (input.nightVisit ? cfg.nightRate : 1) * input.visits;
  } else {
    const slot = cfg.slots[input.slot];
    const perGuard = svc.price * (slot.hours - slot.night) + svc.price * slot.night * cfg.nightRate;
    perDay = perGuard * input.guards + cfg.qualifiedPerDay * input.qualifiedCount;
  }

  const subtotal = Math.round(perDay * input.weekdays + perDay * cfg.holidayRate * input.holidays);
  const tax = Math.floor(subtotal * cfg.taxRate);
  return { subtotal, tax, total: subtotal + tax, perDay: Math.round(perDay), days, unit: svc.unit };
}
