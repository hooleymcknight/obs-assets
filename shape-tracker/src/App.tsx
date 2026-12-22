import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

function App() {
    const [greetMsg, setGreetMsg] = useState("");
    const [name, setName] = useState("");
    const [innerSides, setInnerSides] = useState(3);
    const [outerSides, setOuterSides] = useState(6);

    async function greet() {
        // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
        setGreetMsg(await invoke("greet", { name }));
    }

    return (
        <main className="container">
            <h1>Two-Part Shape Tracker</h1>

            <form
                className="col"
                onSubmit={(e) => {
                e.preventDefault();
                greet();
                }}
            >
                <div className="row">
                    <div className="col">
                        <label htmlFor="outer-tracker">Outer Tracker</label>
                        <input name="outer-tracker" id="outer-tracker" type="range" min="3" max="8" value={outerSides} />
                        <span id="outer-tracker--num">{outerSides}</span>
                    </div>
                    <div className="col">
                        <label htmlFor="inner-tracker">Inner Tracker</label>
                        <input name="inner-tracker" id="inner-tracker" type="range" min="3" max="6" value={innerSides} />
                        <span id="inner-tracker--num">{innerSides}</span>
                    </div>
                </div>
                <button type="submit">Greet</button>
            </form>
                
            <p>{greetMsg}</p>
        </main>
    );
}

export default App;
