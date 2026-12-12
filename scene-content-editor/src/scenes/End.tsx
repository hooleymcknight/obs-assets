import './styles/Start.css';

export default function Start () {
    //

    return (
        <div className="page-container"> 
            {/* replace top bar */}
            <div className="top-bar">
                <div className="identity">
                    <div className="mission-patch">
                        <svg xmlns="http://www.w3.org/2000/svg" xmlns-xlink="http://www.w3.org/1999/xlink" viewBox="-60 -45 1020 895" width="120" role="img" aria-label="hollyngrade mission patch">
                            <defs>
                                <clipPath id="patch-inside">
                                    <polygon points="450,211 740,715 160,715" />
                                </clipPath>

                                <path id="patch-left"   d="M 95,752 L 450,135" />
                                <path id="patch-right"  d="M 450,135 L 805,752" />
                                <path id="patch-bottom" d="M 95,752 L 805,752" />
                            </defs>

                            <path
                                d="M -18,783
                                L 420,22   Q 450,-30 480,22
                                L 918,783  Q 948,835 888,835
                                L 12,835   Q -48,835 -18,783 Z"
                                fill="#000000"
                                stroke="#4A1A1E"
                                stroke-width="6"
                            />

                            <image
                                href="./assets/patch/patch-lines.png"
                                x="250px" y="370px" width="420" height="420"
                                clip-path="url(#patch-inside)"
                            />

                            <g fill="none" stroke="#F7E8E4" stroke-linejoin="round">
                                <polygon points="450,60 870,790 30,790" stroke-width="14" />
                                <polygon points="450,211 740,715 160,715" stroke-width="10" />
                            </g>

                            <g
                                font-family="'Barlow Condensed', sans-serif"
                                font-weight="700"
                                font-size="48"
                                letter-spacing="8"
                                fill="#F7E8E4"
                                text-anchor="middle"
                                dominant-baseline="middle"
                            >
                                <text><textPath href="#patch-left"   startOffset="50%"><tspan dy="10">HOLLYN</tspan></textPath></text>
                                <text><textPath href="#patch-right"  startOffset="50%"><tspan dy="10">BOOTH</tspan></textPath></text>
                                <text><textPath href="#patch-bottom" startOffset="50%"><tspan dy="10">HOLLYNGRADE</tspan></textPath></text>
                            </g>
                        </svg>
                    </div>
                    <div className="identity-text">
                        <span className="eyebrow">Mission Control</span>
                        <span className="channel-name">hollyngrade</span>
                    </div>
                </div>

                <div className="status-indicator">
                    <div className="light"></div>
                    <span className="eyebrow text-white">Pre-Launch</span>
                </div>
            </div>

            <main>
                {/* remove left column */}
                <div className="left-column">
                    <div className="program-info boxed">
                        <div className="program-block">
                            <span className="eyebrow">Program</span>
                            <span className="block-title">
                                The Six Campaigns
                            </span>
                            <span className="block-desc">
                                Complete 6 campaigns in 2026.

                                <ul className="tags full-highlight">
                                    <li className="completed"><span>CONTROL</span></li>
                                    <li className="completed"><span>CONTROL: RESONANT</span></li>
                                    <li className="completed"><span>Eternal Threads</span></li>
                                    <li className="completed"><span>The Last Campfire</span></li>
                                    <li className="in-progress"><span>Shadow of the Colossus</span></li>
                                    <li><span>The Quarry</span></li>
                                </ul>
                            </span>
                        </div>

                        <hr/>

                        <div className="program-block" style={{ marginTop: '20px' }}>
                            <span className="eyebrow">Objectives</span>
                            <span className="block-desc">

                                <ul className="tags full-highlight list-wrap">
                                    <li className="completed"><span>Valus</span></li>
                                    <li className="completed"><span>Quadratus</span></li>
                                    <li className="completed"><span>Gaius</span></li>
                                    <li className="in-progress"><span>Phaedra</span></li>
                                    <li><span>Avion</span></li>
                                    <li><span>Barba</span></li>
                                    <li><span>Hydrus</span></li>
                                    <li><span>Kuromori</span></li>
                                    <li><span>Basaran</span></li>
                                    <li><span>Dirge</span></li>
                                    <li><span>Celosia</span></li>
                                    <li><span>Pelagia</span></li>
                                    <li><span>Phalanx</span></li>
                                    <li><span>Cenobia</span></li>
                                    <li><span>Argus</span></li>
                                    <li><span>Malus</span></li>
                                </ul>
                            </span>
                        </div>
                    </div>
                </div>

                <div className="center-column">
                    <span className="eyebrow">Landing</span>
                    <span className="countdown">Stream's over.</span>
                    <span className="countdown-caption">Running pre-flight checks<span className="dot-dot-dot">...</span></span>

                    <div className="mission-info boxed">
                        <span className="eyebrow">Today's Mission</span>
                        <span className="game-title">[Game!!!]</span>
                        <span className="sub-info"></span>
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