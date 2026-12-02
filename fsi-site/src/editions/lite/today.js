/**
 * today.js - 「今日の日付（日本時間）」を返す（廉価版）
 *
 * 事前HTML化したページと、ブラウザでの最初の表示が食い違わないよう、
 *   - 事前HTML化のとき・ブラウザで HTML を引き継ぐとき … ビルドした日（BUILD_DATE）
 *   - そのあと                                         … ブラウザの今日の日付
 * を使う（useToday）。
 */
import { useSyncExternalStore } from "react";

/* global __BUILD_DATE__ */
// ビルドした日（vite.config.js の define で埋め込む。日本時間の YYYY-MM-DD）
export const BUILD_DATE = typeof __BUILD_DATE__ === "string" ? __BUILD_DATE__ : "1970-01-01";

/** 今の日本時間の日付（YYYY-MM-DD） */
export function todayJst() {
  return new Date(Date.now() + 9 * 3600 * 1000).toISOString().slice(0, 10);
}

const subscribe = () => () => {};

/** 今日の日付。事前HTML化と最初の表示ではビルドした日、そのあとはブラウザの日付 */
export function useToday() {
  return useSyncExternalStore(subscribe, todayJst, () => BUILD_DATE);
}
