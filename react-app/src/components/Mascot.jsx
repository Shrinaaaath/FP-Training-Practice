// "Nex", the NEXORA robot mascot. Drawn as inline SVG (no image files),
// animated with CSS (see the "Mascot" block at the end of styles.css).
//
//   <Mascot variant="home" />                cheers with both arms up
//   <Mascot variant="courses" />             searches with a magnifying glass
//   <Mascot variant="details" />             graduation cap and a thumbs-up
//   <Mascot variant="learning" />            holds a trophy
//   <Mascot variant="profile" />             waves hello
//   <Mascot variant="login" covering look /> follows the typing, covers its eyes
//
// It is purely decorative, so it is hidden from screen readers.

const NAVY = "#211E4D";
const CYAN = "#0EB3D0";
const GOLD = "#F5B83D";
const PINK = "#FF8FB1";

// A four-point sparkle (same shape idea as the NEXORA logo)
function Sparkle({ x, y, size, className, fill = CYAN }) {
    const s = size;
    return (
        <path
            className={className}
            fill={fill}
            d={
                "M" + x + " " + (y - s) +
                " Q" + (x + s * 0.2) + " " + (y - s * 0.2) + " " + (x + s) + " " + y +
                " Q" + (x + s * 0.2) + " " + (y + s * 0.2) + " " + x + " " + (y + s) +
                " Q" + (x - s * 0.2) + " " + (y + s * 0.2) + " " + (x - s) + " " + y +
                " Q" + (x - s * 0.2) + " " + (y - s * 0.2) + " " + x + " " + (y - s) + "Z"
            }
        />
    );
}

// One arm: rotates from the shoulder (0 = hanging straight down)
function Arm({ x, angle, className = "mascot-arm", thumb = false }) {
    return (
        <g transform={"translate(" + x + " 154)"}>
            <g className={className} style={{ transform: "rotate(" + angle + "deg)" }}>
                <rect x="-5.5" y="0" width="11" height="72" rx="5.5" fill="url(#nx-arm)" />
                <circle cx="0" cy="0" r="9" fill="#4D43B8" />
                <circle cx="-2" cy="-2" r="3" fill="#FFFFFF" opacity="0.35" />
                <rect x="-7.5" y="55" width="15" height="9" rx="4" fill={NAVY} />
                {thumb && (
                    <>
                        <line x1="0" y1="74" x2="13" y2="85" stroke={NAVY} strokeWidth="13" strokeLinecap="round" />
                        <line x1="0" y1="74" x2="13" y2="85" stroke="#FFFFFF" strokeWidth="6.5" strokeLinecap="round" />
                    </>
                )}
                <circle cx="0" cy="75" r="12" fill="#FFFFFF" stroke={NAVY} strokeWidth="3.5" />
                <circle cx="-3.5" cy="71" r="3.5" fill="#E4E7FF" />
            </g>
        </g>
    );
}

function Mascot({ variant = "login", covering = false, look = { x: 0, y: 0 } }) {
    // Arm angles in degrees. The left arm swings one way, the right arm is its mirror image.
    let leftAngle = 18;
    let rightAngle = -18;
    let leftClass = "mascot-arm";
    let rightClass = "mascot-arm";

    if (variant === "learning") rightAngle = -125;
    if (variant === "courses") rightAngle = -125;
    if (variant === "details") rightAngle = -128;
    if (variant === "profile") {
        rightAngle = -125;
        rightClass = "mascot-arm mascot-arm-wave";
    }
    if (variant === "home") {
        leftAngle = 125;
        rightAngle = -125;
        leftClass = "mascot-arm mascot-arm-cheer-left";
        rightClass = "mascot-arm mascot-arm-cheer-right";
    }
    if (covering) {
        leftAngle = 194;
        rightAngle = -194;
        leftClass = "mascot-arm";
        rightClass = "mascot-arm";
    }

    const closedSmile = variant === "login";
    const withSparkles = variant === "login" || variant === "learning" || variant === "courses" || variant === "home";

    return (
        <div className={"mascot mascot-" + variant} aria-hidden="true">
            <svg viewBox="-10 0 230 250" xmlns="http://www.w3.org/2000/svg" focusable="false">

                <defs>
                    <linearGradient id="nx-head" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#FFFFFF" />
                        <stop offset="1" stopColor="#E3E6FF" />
                    </linearGradient>
                    <linearGradient id="nx-body" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#8A7DF7" />
                        <stop offset="1" stopColor="#5446C9" />
                    </linearGradient>
                    <linearGradient id="nx-arm" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0" stopColor="#7366EA" />
                        <stop offset="1" stopColor="#4D43B8" />
                    </linearGradient>
                    <linearGradient id="nx-screen" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#332E7C" />
                        <stop offset="1" stopColor="#16143A" />
                    </linearGradient>
                    <radialGradient id="nx-eye" cx="0.5" cy="0.4" r="0.75">
                        <stop offset="0" stopColor="#8DEEFF" />
                        <stop offset="1" stopColor={CYAN} />
                    </radialGradient>
                    <linearGradient id="nx-flame" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stopColor="#8DEEFF" stopOpacity="0.95" />
                        <stop offset="1" stopColor={CYAN} stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* soft shadow on the "ground" */}
                <ellipse className="mascot-shadow" cx="100" cy="240" rx="46" ry="6" fill={NAVY} opacity="0.12" />

                <g className="mascot-bob">

                    {/* floating sparkles */}
                    {withSparkles && (
                        <>
                            <Sparkle x={26} y={52} size={9} className="mascot-twinkle" />
                            <Sparkle x={178} y={40} size={6} className="mascot-twinkle mascot-twinkle-late" />
                        </>
                    )}

                    {/* confetti for the cheering Home robot */}
                    {variant === "home" && (
                        <>
                            <rect className="mascot-twinkle" x="6" y="36" width="7" height="7" rx="2" fill={GOLD} />
                            <circle className="mascot-twinkle mascot-twinkle-late" cx="194" cy="22" r="4" fill={PINK} />
                            <circle className="mascot-twinkle" cx="-2" cy="78" r="3.5" fill={CYAN} />
                            <rect className="mascot-twinkle mascot-twinkle-late" x="200" y="68" width="6" height="6" rx="2" fill={GOLD} />
                            <circle className="mascot-twinkle mascot-twinkle-late" cx="44" cy="8" r="3" fill={PINK} />
                            <rect className="mascot-twinkle" x="150" y="4" width="6" height="6" rx="2" fill={CYAN} />
                        </>
                    )}

                    {/* trophy for the My Learning robot (held in the raised hand) */}
                    {variant === "learning" && (
                        <g transform="translate(29 14)">
                            <g className="mascot-trophy">
                                <path d="M163 58h24v14a12 12 0 0 1-24 0z" fill={GOLD} stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
                                <path d="M163 62h-6a6 6 0 0 0 6 10M187 62h6a6 6 0 0 1-6 10" fill="none" stroke={NAVY} strokeWidth="3" strokeLinecap="round" />
                                <rect x="170" y="84" width="10" height="6" fill={GOLD} stroke={NAVY} strokeWidth="3" />
                                <rect x="164" y="90" width="22" height="6" rx="2" fill={NAVY} />
                                <path d="M168 63 Q168 70 172 73" fill="none" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
                            </g>
                        </g>
                    )}

                    {/* magnifying glass for the Courses robot (held in the raised hand) */}
                    {variant === "courses" && (
                        <g transform="translate(0 6)">
                            <g className="mascot-trophy">
                                <line x1="201" y1="98" x2="213" y2="82" stroke={NAVY} strokeWidth="9" strokeLinecap="round" />
                                <circle cx="219" cy="68" r="17" fill="#CFF5FF" fillOpacity="0.55" stroke={NAVY} strokeWidth="4" />
                                <path d="M210 66 Q211 58 218 56" fill="none" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
                            </g>
                        </g>
                    )}

                    {/* thruster glow under the body */}
                    <path className="mascot-flame" d="M91 206 Q100 238 109 206Z" fill="url(#nx-flame)" />
                    <rect x="87" y="200" width="26" height="8" rx="4" fill={NAVY} />

                    {/* body */}
                    <rect x="62" y="136" width="76" height="68" rx="28" fill="url(#nx-body)" />
                    <path d="M71 160 Q71 144 87 141" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" opacity="0.4" />
                    <rect x="80" y="152" width="40" height="38" rx="15" fill="#FFFFFF" opacity="0.16" />
                    <g className="mascot-chest">
                        <Sparkle x={100} y={171} size={13} />
                    </g>

                    {/* neck */}
                    <rect x="88" y="124" width="24" height="16" rx="5" fill={NAVY} />

                    {/* antenna (the Details robot wears a cap instead) */}
                    {variant !== "details" && (
                        <>
                            <line x1="100" y1="32" x2="100" y2="14" stroke={NAVY} strokeWidth="5" strokeLinecap="round" />
                            <circle className="mascot-antenna" cx="100" cy="10" r="7" fill={CYAN} />
                            <circle cx="98" cy="8" r="2.2" fill="#FFFFFF" opacity="0.9" />
                        </>
                    )}

                    {/* head */}
                    <rect x="38" y="30" width="124" height="100" rx="32" fill="url(#nx-head)" stroke={NAVY} strokeWidth="6" />
                    {/* ear pieces */}
                    <rect x="27" y="64" width="12" height="30" rx="6" fill={CYAN} />
                    <rect x="161" y="64" width="12" height="30" rx="6" fill={CYAN} />
                    <rect x="30" y="70" width="3" height="14" rx="1.5" fill="#FFFFFF" opacity="0.6" />
                    <rect x="167" y="70" width="3" height="14" rx="1.5" fill="#FFFFFF" opacity="0.6" />
                    {/* face screen */}
                    <rect x="52" y="46" width="96" height="68" rx="24" fill="url(#nx-screen)" />
                    <rect x="52" y="46" width="96" height="68" rx="24" fill="none" stroke={CYAN} strokeOpacity="0.35" strokeWidth="1.5" />
                    <path d="M66 55 Q80 49 98 51" fill="none" stroke="#FFFFFF" strokeOpacity="0.2" strokeWidth="4" strokeLinecap="round" />

                    {/* eyes (the outer group moves them, the inner group blinks) */}
                    <g className="mascot-look" style={{ transform: "translate(" + look.x + "px, " + look.y + "px)" }}>
                        <g className="mascot-eyes">
                            <ellipse cx="80" cy="78" rx="10" ry="12" fill="url(#nx-eye)" />
                            <ellipse cx="120" cy="78" rx="10" ry="12" fill="url(#nx-eye)" />
                            <circle cx="83.5" cy="73.5" r="3.6" fill="#FFFFFF" />
                            <circle cx="123.5" cy="73.5" r="3.6" fill="#FFFFFF" />
                            <circle cx="77" cy="83" r="1.6" fill="#FFFFFF" opacity="0.8" />
                            <circle cx="117" cy="83" r="1.6" fill="#FFFFFF" opacity="0.8" />
                        </g>
                        <path d="M71 60 Q80 55 89 59" fill="none" stroke={CYAN} strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" />
                        <path d="M111 59 Q120 55 129 60" fill="none" stroke={CYAN} strokeOpacity="0.75" strokeWidth="3" strokeLinecap="round" />
                    </g>

                    {/* cheeks and smile */}
                    <circle cx="65" cy="98" r="6.5" fill={PINK} opacity="0.6" />
                    <circle cx="135" cy="98" r="6.5" fill={PINK} opacity="0.6" />
                    {closedSmile ? (
                        <path d="M89 98 Q100 108 111 98" fill="none" stroke={CYAN} strokeWidth="4.5" strokeLinecap="round" />
                    ) : (
                        <>
                            <path d="M88 95 Q100 116 112 95Z" fill={CYAN} stroke={CYAN} strokeWidth="2" strokeLinejoin="round" />
                            <ellipse cx="100" cy="102" rx="4.5" ry="2.6" fill={PINK} />
                        </>
                    )}

                    {/* graduation cap for the Details robot */}
                    {variant === "details" && (
                        <g>
                            <path d="M72 34 v12 Q100 58 128 46 v-12Z" fill="#332C91" />
                            <path d="M42 28 L100 6 L158 28 L100 48Z" fill={NAVY} stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
                            <path d="M62 27 L100 13" stroke="#FFFFFF" strokeOpacity="0.25" strokeWidth="3" strokeLinecap="round" />
                            <circle cx="100" cy="27" r="4.5" fill={GOLD} />
                            <g className="mascot-tassel">
                                <line x1="100" y1="27" x2="146" y2="33" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
                                <line x1="146" y1="33" x2="146" y2="56" stroke={GOLD} strokeWidth="3" strokeLinecap="round" />
                                <rect x="142" y="52" width="8" height="13" rx="3" fill={GOLD} />
                            </g>
                        </g>
                    )}

                    {/* arms: drawn after the head, so they can cover the eyes (rotated from the shoulder with CSS) */}
                    <Arm x={62} angle={leftAngle} className={leftClass} />
                    <Arm x={138} angle={rightAngle} className={rightClass} thumb={variant === "details" && !covering} />

                    {/* "Hi!" bubble for the Profile robot */}
                    {variant === "profile" && (
                        <g className="mascot-bubble">
                            <rect x="138" y="2" width="56" height="32" rx="14" fill="#FFFFFF" stroke={NAVY} strokeWidth="3" />
                            <path d="M148 33 L144 44 L158 34Z" fill="#FFFFFF" stroke={NAVY} strokeWidth="3" strokeLinejoin="round" />
                            <path d="M146 31.5 L156 31.5" stroke="#FFFFFF" strokeWidth="5" />
                            <text x="166" y="24" textAnchor="middle" fontSize="17" fontWeight="800" fill={NAVY} fontFamily="Inter, Segoe UI, sans-serif">Hi!</text>
                        </g>
                    )}

                </g>
            </svg>
        </div>
    );
}

export default Mascot;
