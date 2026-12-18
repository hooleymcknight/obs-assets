import { writeTextFile, BaseDirectory, exists, readTextFile, mkdir } from '@tauri-apps/plugin-fs';
import { useState, useEffect, useRef } from 'react';
import TopBar from './components/topBar';
import './styles/Start.css';

import boothCam from '../../public/assets/Booth-preflight.mp4';
import data from './data/start.json';

const MAX_OBJECTIVES = 16;
const DEFAULT_COUNTDOWN_MINS = 10;

type StartData = {
    mission: {
        title: string;
        subtitle: string;
    };
    program: {
        title: string;
        description: string;
        checkpoints: ProgramCheckpoint[];
    }
}

type Objective = {
    item: string;
    done: boolean;
    in_progress: boolean;
}

type ProgramCheckpoint = {
    item: string;
    done: boolean;
    in_progress: boolean;
    objectives: Objective[];
}

const countdownMs = (mins: number) => mins * 60 * 1000;
// const getMins = (ms: number) => Math.floor(ms / 1000 / 60);
// const getSecs = (ms: number) => Math.floor(ms / 1000) % 60;

const formatTime = (ms: number) => {
  const totalSeconds = Math.ceil(Math.max(0, ms) / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;

  const formattedMins = minutes.toString().padStart(2, '0');
  const formattedSecs = seconds.toString().padStart(2, '0');

  return `${formattedMins}:${formattedSecs}`;
}

export default function Start () {
    const [missionData, setMissionData] = useState<StartData>(data);
    const [editing, setEditing] = useState<boolean>(true);
    const [customObjective, setCustomObjective] = useState<string>('');
    const [countdownMins, setCountdownMins] = useState<number>(DEFAULT_COUNTDOWN_MINS);
    const [remainingTime, setRemainingTime] = useState<number>(countdownMs(countdownMins));
    const streamStartTime = useRef<number>(0);

    const selectedProgramCheckpoint = missionData.program.checkpoints.filter(x => !x.done && x.in_progress)?.[0] || null;

    const updateCheckpoint = (checkpointIdx: number, fieldToChange: "item"|"done"|"in_progress", newFieldValue: string|boolean) => {
        setMissionData((prev: StartData) => ({
            ...prev, program: {
                ...prev.program,
                checkpoints: prev.program.checkpoints.map((checkpoint, index) => {
                    if (index === checkpointIdx) {
                        return { ...checkpoint, [fieldToChange]: newFieldValue };
                    }
                    return checkpoint;
                })
            }
        }));
    }

    const updateObjectives = (checkpointIdx: number, objectiveIdx: number, fieldToChange: "item"|"done"|"in_progress", newFieldValue: string|boolean) => {
        setMissionData((prev: StartData) => ({
            ...prev, program: {
                ...prev.program,
                checkpoints: prev.program.checkpoints.map((checkpoint, index) => {
                    if (index === checkpointIdx) {
                        const updatedObjectives = checkpoint.objectives.map((objective, oIndex) => {
                            if (oIndex === objectiveIdx) {
                                return { ...objective, [fieldToChange]: newFieldValue };
                            }
                            return objective;
                        });

                        return { ...checkpoint, objectives: updatedObjectives };
                    }
                    return checkpoint;
                })
            }
        }));
    }

    const saveDataGoLive = async (): Promise<void> => {
        await mkdir('', { baseDir: BaseDirectory.AppData, recursive: true });
        const jsonText: string = JSON.stringify(missionData, null, 4);
        await writeTextFile('start.json', jsonText, { baseDir: BaseDirectory.AppData });
        setEditing(false);
    }

    useEffect(() => {
        const loadSavedData = async (): Promise<void> => {
            const fileExists: boolean = await exists('start.json', { baseDir: BaseDirectory.AppData });
            if (!fileExists) return;

            const jsonText: string = await readTextFile('start.json', { baseDir: BaseDirectory.AppData });
            setMissionData(JSON.parse(jsonText) as StartData);
        }

        loadSavedData();
    }, []);

    useEffect(() => {
        if (!editing) {
            streamStartTime.current = (new Date()).getTime() + (countdownMs(countdownMins));

            const timer = setInterval(() => {
                setRemainingTime(streamStartTime.current - Date.now());
            }, 250);

            document.querySelector('video')?.play();

            return () => {
                clearInterval(timer);
            }
        }
    }, [editing]);

    return (
        <div className={"page-container" + (editing ? ' editing' : '')}>
            <TopBar status="Pre-Launch" editing={editing} startScene={() => { saveDataGoLive(); }} />

            <main>

                <div className="left-column">
                    <div className="program-info boxed">
                        <div className="program-block">
                            <span className="eyebrow">Program</span>
                            <span className="block-title">
                                { editing ? 
                                    <input
                                        id="data-program-title"
                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                            setMissionData((prev: StartData) => ({
                                                ...prev, program: { ...prev.program, title: e.target.value } 
                                            }))
                                        }}
                                        placeholder="Program name"
                                        value={missionData.program.title || ''}
                                    />
                                :
                                    <>{missionData.program.title}</>
                                }
                            </span>
                            <span className="block-desc">
                                { editing ?
                                    <>
                                        <input
                                            id="data-program-description"
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                            setMissionData((prev: StartData) => ({
                                                ...prev, program: { ...prev.program, description: e.target.value } 
                                            }))
                                        }}
                                            placeholder="Program description"
                                            value={missionData.program.description || ''}
                                        />

                                        <ul className="tags full-highlight">
                                            {missionData.program.checkpoints.map((checkpoint, idx) =>
                                            <li key={idx}>
                                                <div className="input-group">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#fff" d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
                                                    <input type="checkbox"
                                                        className="done-check" checked={checkpoint.done}
                                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                            updateCheckpoint(idx, 'done', e.target.checked);
                                                        }}
                                                    />
                                                </div>
                                                <div className="input-group">
                                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#fff" d="M512 320C512 214 426 128 320 128L320 512C426 512 512 426 512 320zM64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320z"/></svg>
                                                    <input type="checkbox"
                                                        className="in-progress-check" checked={checkpoint.in_progress}
                                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                            updateCheckpoint(idx, 'in_progress', e.target.checked);
                                                        }}
                                                    />
                                                </div>
                                                
                                                <input type="text"
                                                    id={`data-program-checkpoints-${idx}`}
                                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                        updateCheckpoint(idx, 'item', e.target.value);
                                                    }}
                                                    placeholder="Program checkpoint"
                                                    value={checkpoint.item}
                                                />
                                            </li>
                                            )}
                                        </ul>
                                    </>
                                :
                                    <>
                                        {missionData.program.description}

                                        <ul className="tags full-highlight">
                                            {missionData.program.checkpoints.map((checkpoint, idx) => 
                                                <li key={idx} className={checkpoint.done ? "completed" : checkpoint.in_progress ? "in-progress" : ""}>
                                                    <span>{checkpoint.item}</span>
                                                </li>
                                            )}
                                        </ul>
                                    </>
                                }
                                
                            </span>
                        </div>

                        <hr/>

                        <div className="program-block" style={{ marginTop: '20px' }}>
                            <span className="eyebrow">Objectives</span>
                            <span className="block-desc">

                                { !selectedProgramCheckpoint ? 
                                    editing ?
                                        <input type="text"
                                            id={`data-custom-objective`} value={customObjective}
                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                setCustomObjective(e.target.value);
                                            }}
                                        />
                                    :
                                        <p>{customObjective.length ? customObjective : 'No objectives have been selected for today\'s mission.'}</p>
                                : null }

                                <ul className="tags full-highlight list-wrap">
                                    { !editing && selectedProgramCheckpoint ? 
                                        <>
                                            { selectedProgramCheckpoint.objectives.filter((x, idx) => idx <= (MAX_OBJECTIVES - 2)).map((objective, idx) => 
                                                <li key={idx} className={objective.done ? "completed" : objective.in_progress ? "in-progress" : ""}>
                                                    <span>{objective.item}</span>
                                                </li>
                                            )}
                                            { selectedProgramCheckpoint.objectives.length > MAX_OBJECTIVES ?
                                                <li><span>. . .</span></li>
                                            :
                                                selectedProgramCheckpoint.objectives.filter((x, idx) => idx === (MAX_OBJECTIVES - 1)).map((objective, idx) => 
                                                    <li key={idx} className={objective.done ? "completed" : objective.in_progress ? "in-progress" : ""}>
                                                        <span>{objective.item}</span>
                                                    </li>
                                                )
                                            }
                                        </>

                                    : editing && selectedProgramCheckpoint ?
                                        <>
                                            { selectedProgramCheckpoint.objectives.filter((x, idx) => idx <= (MAX_OBJECTIVES - 1)).map((objective, idx) => 
                                                <li key={idx} className={objective.done ? "completed" : objective.in_progress ? "in-progress" : ""}>
                                                    <div className="input-group">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#fff" d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
                                                        <input type="checkbox"
                                                            className="done-check" checked={objective.done}
                                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                                updateObjectives(missionData.program.checkpoints.indexOf(selectedProgramCheckpoint), idx, 'done', e.target.checked);
                                                            }}
                                                        />
                                                    </div>
                                                    <div className="input-group">
                                                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#fff" d="M512 320C512 214 426 128 320 128L320 512C426 512 512 426 512 320zM64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320z"/></svg>
                                                        <input type="checkbox"
                                                            className="in-progress-check" checked={objective.in_progress}
                                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                                updateObjectives(missionData.program.checkpoints.indexOf(selectedProgramCheckpoint), idx, 'in_progress', e.target.checked);
                                                            }}
                                                        />
                                                    </div>
                                                    
                                                    <input type="text"
                                                        id={`data-objectives-${idx}`} value={objective.item}
                                                        onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                            updateObjectives(missionData.program.checkpoints.indexOf(selectedProgramCheckpoint), idx, 'item', e.target.value);
                                                        }}
                                                    />
                                                </li>
                                            )}

                                            { (Array(MAX_OBJECTIVES - selectedProgramCheckpoint.objectives.length)).map((objective, idx) => 
                                                    <li key={idx} className={objective.done ? "completed" : objective.in_progress ? "in-progress" : ""}>
                                                        <div className="input-group">
                                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#fff" d="M530.8 134.1C545.1 144.5 548.3 164.5 537.9 178.8L281.9 530.8C276.4 538.4 267.9 543.1 258.5 543.9C249.1 544.7 240 541.2 233.4 534.6L105.4 406.6C92.9 394.1 92.9 373.8 105.4 361.3C117.9 348.8 138.2 348.8 150.7 361.3L252.2 462.8L486.2 141.1C496.6 126.8 516.6 123.6 530.9 134z"/></svg>
                                                            <input type="checkbox"
                                                                className="done-check" checked={objective.done}
                                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                                    updateObjectives(missionData.program.checkpoints.indexOf(selectedProgramCheckpoint), idx, 'done', e.target.checked);
                                                                }}
                                                            />
                                                        </div>
                                                        <div className="input-group">
                                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><path fill="#fff" d="M512 320C512 214 426 128 320 128L320 512C426 512 512 426 512 320zM64 320C64 178.6 178.6 64 320 64C461.4 64 576 178.6 576 320C576 461.4 461.4 576 320 576C178.6 576 64 461.4 64 320z"/></svg>
                                                            <input type="checkbox"
                                                                className="in-progress-check" checked={objective.in_progress}
                                                                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                                    updateObjectives(missionData.program.checkpoints.indexOf(selectedProgramCheckpoint), idx, 'in_progress', e.target.checked);
                                                                }}
                                                            />
                                                        </div>

                                                        <input type="text"
                                                            id={`data-objectives-${idx}`} value={""}
                                                            onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                                                updateObjectives(missionData.program.checkpoints.indexOf(selectedProgramCheckpoint), idx, 'item', e.target.value);
                                                            }}
                                                        />
                                                    </li>
                                                )
                                            }
                                        </>
                                    : null }
                                </ul>
                            </span>
                        </div>
                    </div>
                </div>

                <div className="center-column">
                    <span className="eyebrow">T-Minus</span>
                    <span className="countdown">
                        { !editing ? 
                            <span id="countdown--min">{formatTime(remainingTime)}</span>
                        :
                            <span>
                                <input type="text" id="countdown--min"
                                    value={countdownMins}
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => { setCountdownMins(Number(e.target.value))}}
                                />
                            </span>
                        }
                    </span>
                    <span className="countdown-caption">Running pre-flight checks<span className="dot-dot-dot">...</span></span>

                    <div className="mission-info boxed">
                        <span className="eyebrow">Today's Mission</span>
                        <span className="game-title">
                            { editing ? 
                                <input
                                    id="data-mission-title"
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                        setMissionData((prev: StartData) => ({
                                            ...prev, mission: { ...prev.mission, title: e.target.value } 
                                        }))
                                    }}
                                    placeholder="Stream title"
                                    value={missionData.mission.title || ''}
                                />
                            :
                                <>{missionData.mission.title}</>
                            }
                        </span>
                        <span className="sub-info">
                            { editing ? 
                                <input
                                    id="data-mission-subtitle"
                                    onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                                        setMissionData((prev: StartData) => ({
                                            ...prev, mission: { ...prev.mission, subtitle: e.target.value } 
                                        }))
                                    }}
                                    placeholder="Stream subtitle"
                                    value={missionData.mission.subtitle || ''}
                                />
                            :
                                <>{missionData.mission.subtitle}</>
                            }
                        </span>
                    </div>

                </div>

                <div className="right-column">
                    <div className="crew-section boxed">
                        <div className="crew-top">
                            <span>Crew Monitor · Cam 02</span>
                            <div className="crew-live">
                                <div className="light"></div>
                                LIVE
                            </div>
                        </div>

                        <div className="crew-cam">
                            <video loop width="505" height="505">
                                <source src={boothCam} type="video/mp4" />
                                Your browser does not support the video tag.
                            </video>
                        </div>

                        <div className="crew-bottom">
                            <span>Co-pilot</span>
                            <div className="crew-label">
                                BOOTH
                            </div>
                        </div>
                    </div>
                </div>

            </main>

            <footer>
                <span className="eyebrow">All systems go</span>
                <span className="separator">·</span>
                <span className="eyebrow text-white">Stream starting soon</span>
            </footer>
        </div>
    );
}