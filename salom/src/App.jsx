import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [birthday, setBirthday] = useState("");
  const [random, setRandom] = useState(0);
  const [dark, setDark] = useState(false);

  // Prompt faqat bir marta ishlaydi
  useEffect(() => {
    let a = prompt("write your name");
    let b = +prompt("when is your birthday party");
    let math = Math.round(Math.random() * 100);

    setName(a);
    setBirthday(b);
    setRandom(math);
  }, []);

  // Dark mode toggle
  useEffect(() => {
    if (dark) {
      document.body.classList.add("darkmode");
    } else {
      document.body.classList.remove("darkmode");
    }
  }, [dark]);

  return (
    <>
      <button onClick={() => setDark(!dark)}>
        {dark ? "☀️ Light mode" : "🌙 Dark mode"}
      </button>

      <h1>Hello my name is: {name}</h1>
      <h1>This is the day: {birthday}</h1>
      <h1>A random number from 0 to 100:</h1>
      <h1>{random}</h1>   {/* 🔥 Endi random number alohida h1 chiqadi */}
    </>
  );
}

export default App;
