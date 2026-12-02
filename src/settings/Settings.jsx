import { useDispatch, useSelector } from "react-redux";
import { changeLanguage, changeTheme, changeFontSize, reset } from "./settingsSlice";

function Settings() {

    const dispatch = useDispatch();
    const { language, theme, fontSize } = useSelector((state) => state.settings);

    return (
        <div>
            <h2>Settings</h2>

            <div>
                <p>שפה נוכחית: {language === "he" ? "עברית" : "English"}</p>
                <button onClick={() => dispatch(changeLanguage())}>החלפת שפה</button>
            </div>

            <div>
                <p>ערכת עיצוב נוכחית: {theme}</p>
                <button onClick={() => dispatch(changeTheme())}>החלפת ערכת עיצוב</button>
            </div>

            <div>
                <p>גודל כתב: {fontSize}</p>
                <input
                    type="range"
                    min="10"
                    max="30"
                    value={fontSize}
                    onChange={(e) => dispatch(changeFontSize(e.target.value))}
                />
            </div>

            <button onClick={() => dispatch(reset())}>איפוס הגדרות</button>
        </div>
    );
}

export default Settings;