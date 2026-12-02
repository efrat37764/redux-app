import { useSelector } from "react-redux";
import Settings from "./settings/Settings";
import Button from "./common/Button";
import List from "./common/List";
import './App.css';

function App() {

  const { theme } = useSelector((state) => state.settings);
  const isDark = theme === "dark";

  const style = {
    backgroundColor: isDark ? "#111" : "#fff",
    color: isDark ? "#fff" : "#222",
    minHeight: "100vh",
    width: "100%",
    padding: "20px",
  };

  return (
    <div style={style}>
      <Settings />
      <Button hebrewText="לחצי כאן" englishText="Click me" onClick={() => alert("Clicked!")} />
      <List hebrewItems={["תפוח", "בננה", "ענבים"]} englishItems={["Apple", "Banana", "Grapes"]} />
    </div>
  );
}

export default App;