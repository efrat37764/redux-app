import Settings from "./settings/Settings";
import Button from "./common/Button";
import './App.css';

function App() {
  return (
    <div>
      <Settings />
      <Button hebrewText="לחצי כאן" englishText="Click me" onClick={() => alert("Clicked!")} />
    </div>
  );
}

export default App;