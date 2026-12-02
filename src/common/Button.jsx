import { useSelector } from "react-redux";

function Button({ englishText, hebrewText, onClick }) {
    
    const { language, theme, fontSize } = useSelector((state) => state.settings);
    const isDark = theme === "dark";

    const style = {
        backgroundColor: isDark ? "#222" : "#fff",
        color: isDark ? "#fff" : "#222",
        border: "1px solid #888",
        fontSize: `${fontSize}px`,
    };

    return (
        <button style={style} onClick={onClick}>
            {language === "he" ? hebrewText : englishText}
        </button>
    );
}

export default Button;