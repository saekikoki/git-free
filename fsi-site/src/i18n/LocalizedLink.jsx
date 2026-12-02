/**
 * LocalizedLink.jsx - 現在の言語に合わせてリンク先を切り替える <Link>
 *
 * 英語ページ（/en/...）の中では、to="/company" が自動で "/en/company" になる。
 * 使い方は react-router-dom の <Link> と同じ。
 *
 * 廉価版（config.js の FEATURES.viewTransitions がオン）では、ページを切り替えるときに
 * なめらかに切り替わるアニメーションを付ける（src/components/layout/viewTransition.js）。
 * 新しいタブで開く操作（Ctrl・Shift・⌘ を押しながらのクリック）や、ページ内のリンク（#...）はそのまま。
 */
import { Link, useLocation, useNavigate } from "react-router-dom";
import { FEATURES } from "@edition/config";
import { localizePath, useLang } from "./lang";
import { navigateWithTransition } from "../components/layout/viewTransition";

export default function LocalizedLink({ to, onClick, ...props }) {
  const lang = useLang();
  const navigate = useNavigate();
  const { pathname, search } = useLocation();
  const href = localizePath(to, lang);

  const handleClick = (e) => {
    onClick?.(e);
    if (!FEATURES.viewTransitions || e.defaultPrevented) return;
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (props.target || props.reloadDocument || props.download) return;
    if (typeof href !== "string" || !href.startsWith("/") || href.includes("#")) return;
    if (href === pathname + search) return; // 今と同じページ
    e.preventDefault();
    navigateWithTransition(navigate, href);
  };

  return <Link to={href} onClick={handleClick} {...props} />;
}
