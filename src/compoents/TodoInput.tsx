import { useState } from "react";

function TodoInput() {
  const [text, setText] = useState("");

  const handleAdd = () => {
    console.log(text);
    setText("");
  };

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="할 일을 입력하세요"
      />
      <button onClick={handleAdd}>추가</button>
    </div>
  );
}

export default TodoInput;