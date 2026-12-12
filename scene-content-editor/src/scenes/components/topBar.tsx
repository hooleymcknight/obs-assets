export default function TopBar(props: {status: string}) {
    return (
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
                <span className="eyebrow text-white">{props.status}</span>
            </div>
        </div>
    )
}