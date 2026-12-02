/**
 * Quiz.jsx - 質問に1問ずつ答えて、点数のいちばん高い候補を出す「診断」の部品
 *
 * 警備プラン診断（/diagnosis/）と、向いている職種診断（/recruit/diagnosis/）で使う。
 *
 *   <Quiz
 *     questions={[{ id, q: "質問", options: [{ label: "選択肢", scores: { 候補のキー: 点数 } }] }]}
 *     keys={["候補1", "候補2", ...]}   // 同点のときは、この並びの先にあるものを上にする
 *     t={{ progress: (n, total) => "...", back: "前の質問へ" }}
 *     renderResult={({ ranking, totals, answers, restart }) => <結果の画面 />}
 *   />
 */
import { useEffect, useRef, useState } from "react";

/** 回答から候補ごとの合計点を出し、点数の高い順に並べる */
function rankScores(questions, answers, keys) {
  const totals = Object.fromEntries(keys.map((k) => [k, 0]));
  answers.forEach((optionIndex, qi) => {
    const option = questions[qi]?.options[optionIndex];
    if (!option) return;
    for (const [key, point] of Object.entries(option.scores || {})) {
      if (key in totals) totals[key] += point;
    }
  });
  // sort は同点の並びを変えないので、同点なら keys の順のまま
  const ranking = [...keys].sort((a, b) => totals[b] - totals[a]);
  return { ranking, totals };
}

export default function Quiz({ questions, keys, t, renderResult }) {
  const [answers, setAnswers] = useState([]);
  // 一度でも答えたか（最初の表示ではフォーカスを動かさないため）
  const [touched, setTouched] = useState(false);
  const boxRef = useRef(null);
  const step = answers.length;

  // 次の質問に進んだら、キーボード・読み上げソフトの利用者のために質問へフォーカスを移す
  useEffect(() => {
    if (touched) boxRef.current?.focus();
  }, [step, touched]);

  const answer = (index) => {
    setTouched(true);
    setAnswers((prev) => [...prev, index]);
  };
  const back = () => {
    setTouched(true);
    setAnswers((prev) => prev.slice(0, -1));
  };
  const restart = () => {
    setTouched(true);
    setAnswers([]);
  };

  if (step >= questions.length) {
    const { ranking, totals } = rankScores(questions, answers, keys);
    return (
      <div ref={boxRef} tabIndex={-1} className="quiz-result-wrap">
        {renderResult({ ranking, totals, answers, restart })}
      </div>
    );
  }

  const q = questions[step];
  return (
    <div ref={boxRef} tabIndex={-1} className="quiz">
      <p className="quiz-progress">{t.progress(step + 1, questions.length)}</p>
      <div className="quiz-bar" aria-hidden="true">
        <span style={{ width: `${(step / questions.length) * 100}%` }} />
      </div>
      <fieldset className="quiz-question">
        <legend className="quiz-q">{q.q}</legend>
        <div className="quiz-options">
          {q.options.map((o, i) => (
            <button key={o.label} type="button" className="quiz-option" onClick={() => answer(i)}>
              {o.label}
            </button>
          ))}
        </div>
      </fieldset>
      {step > 0 && (
        <button type="button" className="quiz-back" onClick={back}>{t.back}</button>
      )}
    </div>
  );
}
