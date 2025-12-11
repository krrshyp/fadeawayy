import { useState, type FormEvent } from "react";

type PasswordScreenProps = {
    onUnlock: () => void;
};

export function PasswordScreen({ onUnlock }: PasswordScreenProps) {
    const [password, setPassword] = useState("");
    const [error, setError] = useState(false);

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (password === "wehatem^2") {
            onUnlock();
        } else {
            setError(true);
            setPassword("");
        }
    };

    return (
        <div className="password-screen">
            <form onSubmit={handleSubmit} className="password-form">
                <h2 className="password-title">Enter Secret Code</h2>
                <input
                    type="password"
                    value={password}
                    onChange={(e) => {
                        setPassword(e.target.value);
                        setError(false);
                    }}
                    placeholder="Password..."
                    className="password-input"
                    autoFocus
                />
                {error && <p className="password-error">Incorrect password</p>}
                <button type="submit" className="password-button">
                    Unlock
                </button>
            </form>
        </div>
    );
}
