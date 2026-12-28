import {
	MASCOT_BASE,
	MASCOT_HEIGHT,
	MASCOT_SCREENS,
	MASCOT_WIDTH,
	type PixelPath,
} from "./mascot-data";

/** Seconds each screen stays on the monitor. Keep in sync with `mascot-show` in app.css. */
const SCREEN_SECONDS = 1.3;

function PixelArt({ paths }: { paths: readonly PixelPath[] }) {
	return (
		<svg
			viewBox={`0 0 ${MASCOT_WIDTH} ${MASCOT_HEIGHT}`}
			shapeRendering="crispEdges"
			aria-hidden="true"
		>
			{paths.map(([fill, d]) => (
				<path key={fill} fill={fill} d={d} />
			))}
		</svg>
	);
}

/** The bumstaerk mascot: a pixel-art monitor whose screen cycles through faces. */
export function Mascot() {
	return (
		<div
			className="mascot"
			role="img"
			aria-label="The bumstaerk mascot: a small pixel-art monitor whose screen cycles through happy faces"
			style={{ "--mascot-cycle": `${MASCOT_SCREENS.length * SCREEN_SECONDS}s` } as React.CSSProperties}
		>
			<PixelArt paths={MASCOT_BASE} />
			{MASCOT_SCREENS.map((screen, i) => (
				<div
					key={screen.name}
					className="mascot-screen"
					style={{ animationDelay: `${(i * SCREEN_SECONDS).toFixed(1)}s` }}
				>
					<PixelArt paths={screen.paths} />
				</div>
			))}
		</div>
	);
}
