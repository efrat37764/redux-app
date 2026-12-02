import { useSelector } from "react-redux";

function List({ englishItems, hebrewItems }) {

    const { language, theme, fontSize } = useSelector((state) => state.settings);
    const isDark = theme === "dark";
    const items = language === "he" ? hebrewItems : englishItems;

    const style = {
        color: isDark ? "#fff" : "#222",
        fontSize: `${fontSize}px`,
    };

    return (
        <ul style={style}>
            {items.map((item, index) => (
                <li key={index}>{item}</li>
            ))}
        </ul>
    );
}

export default List;