import { useState } from "react";
import reactLogo from "./assets/react.svg";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";
import "./tracker.css";
import Shape from "./components/Shape";

function App() {
    const [innerSides, setInnerSides] = useState(3);
    const [outerSides, setOuterSides] = useState(6);
    const [innerSidesCompleted, setInnerSidesCompleted] = useState(0);
    const [outerSidesCompleted, setOuterSidesCompleted] = useState(0);

    const [outerColor, setOuterColor] = useState('gold');
    const [innerColor, setInnerColor] = useState('gold');

    return (
        <main className="container">
            <h1>Two-Part Shape Tracker</h1>

            <form
                className="col shape-tracker-form"
                onSubmit={(e) => {
                    e.preventDefault();
                }}
            >
                <div className="row" style={{ gap: 40, margin: '24px auto' }}>
                    <div className="col">
                        <label className="input-label" htmlFor="outer-tracker">Outer Tracker</label>
                        <div className="input-and-value">
                            <input name="outer-tracker" id="outer-tracker" type="range"
                                min="3" max="8" value={outerSides}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {setOuterSides(Number(e.target.value))}}
                            />
                            <span className="input-value" id="outer-tracker--num">{outerSides}</span>
                        </div>

                        <input type="text" id="outer-color"
                            value={outerColor}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                setOuterColor(e.target.value);
                            }}
                        />
                    </div>
                    <div className="col">
                        <label className="input-label" htmlFor="inner-tracker">Inner Tracker</label>
                        <div className="input-and-value">
                            <input name="inner-tracker" id="inner-tracker" type="range"
                                min="3" max="6" value={innerSides}
                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {setInnerSides(Number(e.target.value))}}
                            />
                            <span className="input-value" id="inner-tracker--num">{innerSides}</span>
                        </div>

                        <input type="text" id="inner-color"
                            value={innerColor}
                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => { 
                                setInnerColor(e.target.value);
                             }}
                        />
                    </div>
                </div>
            </form>

            <div className="shapes-container" style={{ background: 'green' }}>
                <Shape sides={outerSides} size={300} completedSides={outerSidesCompleted} color={outerColor} />
                <Shape sides={innerSides} size={180} completedSides={innerSidesCompleted} color={innerColor} />
            </div>

            <div className="plus-btns">
                <button type="button"
                    onClick={() => {
                        if (outerSidesCompleted >= outerSides) {
                            setOuterSidesCompleted(0);
                        }
                        else {
                            setOuterSidesCompleted(outerSidesCompleted + 1);
                        }
                    }}
                >
                    Outer++
                </button>

                <button type="button"
                    onClick={() => {
                        if (innerSidesCompleted >= innerSides) {
                            setInnerSidesCompleted(0);
                        }
                        else {
                            setInnerSidesCompleted(innerSidesCompleted + 1);
                        }
                    }}
                >
                    Inner++
                </button>
            </div>
        </main>
    );
}

export default App;
