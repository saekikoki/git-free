/**
 * viewTransition.js - ページを切り替えるときに、前の画面から次の画面へなめらかに切り替える（廉価版）
 *
 * ブラウザの View Transitions API（document.startViewTransition）を使う。
 *   - 対応していないブラウザでは、これまでどおり普通に切り替わる
 *   - 端末で「視差効果を減らす」が設定されているときは、アニメーションしない
 * 切り替えの見た目（速さ・動き）は src/styles/site-ui.css の ::view-transition-* で変えられる。
 *
 * 使い方:
 *   - リンク（src/i18n/LocalizedLink.jsx）が navigateWithTransition() で画面を切り替える
 *   - App.jsx で useViewTransitionCommit() を呼ぶ（新しい画面が描かれたことを知らせる）
 */
import { useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";

// 「新しい画面が描かれたら終わり」と知らせるための関数（切り替え中だけ入る）
let finish = null;

/** View Transitions を使えるか */
export function canUseViewTransition() {
  if (typeof document === "undefined" || typeof document.startViewTransition !== "function") return false;
  return !window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
}

/** なめらかな切り替えつきで、指定したパスへ移動する */
export function navigateWithTransition(navigate, to) {
  if (!canUseViewTransition()) {
    navigate(to);
    return;
  }
  document.startViewTransition(
    () =>
      new Promise((resolve) => {
        finish = resolve;
        navigate(to);
        // 新しい画面の読み込みが遅いときも、0.5秒で切り替えを終える（画面が止まって見えないように）
        setTimeout(() => {
          if (finish === resolve) {
            finish = null;
            resolve();
          }
        }, 500);
      })
  );
}

/** URL が変わって新しい画面が描かれたら、切り替えのアニメーションを始める（App.jsx で1回だけ呼ぶ） */
export function useViewTransitionCommit() {
  const { key } = useLocation();
  useLayoutEffect(() => {
    if (!finish) return;
    const done = finish;
    finish = null;
    done();
  }, [key]);
}
