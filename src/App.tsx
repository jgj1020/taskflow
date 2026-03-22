import { useState } from "react";
import "./App.css";

type Screen = "input" | "category" | "result";

function App() {
  const [screen, setScreen] = useState<Screen>("input");
  const [name, setName] = useState("");
  const [birth, setBirth] = useState("");
  const [result, setResult] = useState("");

  const fortunes: Record<string, string[]> = {
    연애: [
      "오늘은 평소보다 감정이 풍부해지는 날입니다. 작은 말 한마디에도 의미가 커질 수 있으니, 상대방에게 따뜻한 표현을 건네보세요. 예상치 못한 설렘이 찾아올 수도 있습니다.",
      "기다리던 연락이 올 가능성이 높은 하루입니다. 다만, 너무 기대만 하기보다는 먼저 다가가는 용기가 좋은 결과를 만들 수 있습니다.",
      "과거 인연이 다시 떠오를 수 있습니다. 그 인연이 새로운 시작이 될지, 정리의 기회가 될지는 당신의 선택에 달려 있습니다."
    ],
    금전: [
      "오늘은 예상하지 못했던 지출이 생길 수 있지만, 동시에 작은 기회도 함께 찾아옵니다. 충동적인 소비만 피한다면 오히려 좋은 흐름으로 이어질 수 있습니다.",
      "금전 운이 서서히 상승하는 흐름입니다. 지금은 큰 결정보다는 작은 절약과 계획이 미래의 안정으로 이어질 수 있습니다.",
      "주변 사람과의 금전 관계에서 신중함이 필요한 하루입니다. 사소한 약속 하나가 나중에 큰 영향을 줄 수 있습니다."
    ],
    미래: [
      "지금 하고 있는 선택이 앞으로의 방향을 크게 바꿀 수 있는 시기입니다. 고민이 된다면, 가장 후회하지 않을 선택을 기준으로 결정해보세요.",
      "새로운 기회가 천천히 다가오고 있습니다. 아직 눈에 보이지 않더라도 준비하는 사람에게 먼저 찾아옵니다.",
      "변화를 두려워하지 않는다면 예상보다 빠르게 성장할 수 있는 시기입니다. 작은 도전 하나가 큰 결과로 이어질 수 있습니다."
    ]
  };

  const handleStart = () => {
    if (!name || !birth) {
      alert("이름과 생일 입력 ㄱ");
      return;
    }
    setScreen("category");
  };

  const handleCategory = (cat: string) => {
    setScreen("result");
    setResult("운세를 불러오는 중...");

    setTimeout(() => {
      const list = fortunes[cat];
      const pick = list[Math.floor(Math.random() * list.length)];

      setResult(`${name}님의 ${cat} 운세 ✨\n\n${pick}`);
    }, 1200);
  };

  const goBack = () => {
    setName("");
    setBirth("");
    setScreen("input");
  };

  return (
    <div className="container">
      <div className="card">

        {screen === "input" && (
          <>
            <h1>🔮 오늘의 운세</h1>
            <input
              placeholder="이름"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="date"
              value={birth}
              onChange={(e) => setBirth(e.target.value)}
            />
            <button onClick={handleStart}>운세 보기</button>
          </>
        )}

        {screen === "category" && (
          <>
            <h2>카테고리 선택</h2>
            <button className="love" onClick={() => handleCategory("연애")}>연애</button>
            <button className="money" onClick={() => handleCategory("금전")}>금전</button>
            <button className="future" onClick={() => handleCategory("미래")}>미래</button>
          </>
        )}

        {screen === "result" && (
          <>
            <div className="result">
              {result.split("\n").map((line, i) => (
                <p key={i}>{line}</p>
              ))}
            </div>
            <button onClick={goBack}>다시하기</button>
          </>
        )}

      </div>
    </div>
  );
}

export default App;