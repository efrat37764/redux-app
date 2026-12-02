function Settings() {
    return (
        <div>
            <h2>Settings</h2>

            <div>
                <button>עברית</button>
                <button>English</button>
            </div>

            <div>
                <button>Light</button>
                <button>Dark</button>
            </div>

            <div>
                <input type="number" min="10" max="30" defaultValue="16" />
            </div>
        </div>
    );
}

export default Settings;