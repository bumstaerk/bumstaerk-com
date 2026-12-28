// Generated pixel art for the bumstaerk mascot. Each path is [fill, d] on a 38×36 pixel grid.
export type PixelPath = readonly [fill: string, d: string];

export const MASCOT_WIDTH = 38;
export const MASCOT_HEIGHT = 36;

export const MASCOT_BASE: readonly PixelPath[] = [
	[
		"#11111b",
		"M4 4h29v1h-29zM32 5h1v1h-1zM32 6h3v1h-3zM4 5h1v22h-1zM4 27h3v1h-3zM34 7h1v22h-1zM6 28h1v1h-1zM28 29h7v1h-7zM6 29h4v1h-4zM28 30h1v1h-1zM9 30h1v1h-1zM9 31h20v1h-20z"
	],
	[
		"#cba6f7",
		"M6 6h26v1h-26zM6 7h1v15h-1zM30 7h2v15h-2zM6 22h26v1h-26zM14 23h18v1h-18zM6 23h1v2h-1zM10 23h1v2h-1zM29 24h3v1h-3zM14 24h14v1h-14zM6 25h26v2h-26zM10 30h18v1h-18z"
	],
	[
		"#e2cdfb",
		"M5 5h27v1h-27zM5 6h1v21h-1zM10 29h18v1h-18z"
	],
	[
		"#a585d9",
		"M11 23h3v2h-3zM7 23h3v2h-3zM14 27h10v2h-10z"
	],
	[
		"#8462bd",
		"M32 7h2v20h-2zM24 27h10v2h-10zM7 27h7v2h-7z"
	],
	[
		"#11111b",
		"M7 7h23v1h-23zM7 8h1v13h-1zM29 8h1v13h-1zM7 21h23v1h-23z"
	],
	[
		"#1e1e2e",
		"M8 8h21v13h-21z"
	],
	[
		"#f9e2af",
		"M28 24h1v1h-1z"
	]
];

export const MASCOT_SCREENS: readonly { name: string; paths: readonly PixelPath[] }[] = [
	{
		"name": "happy",
		"paths": [
			[
				"#a6e3a1",
				"M22 12h1v1h-1zM13 12h1v1h-1zM14 13h1v1h-1zM23 13h1v1h-1zM12 13h1v1h-1zM21 13h1v1h-1zM11 14h1v1h-1zM20 14h1v1h-1zM15 14h1v1h-1zM24 14h1v1h-1zM15 16h6v1h-6z"
			],
			[
				"#fab387",
				"M26 12h2v5h-2z"
			]
		]
	},
	{
		"name": "blink",
		"paths": [
			[
				"#a6e3a1",
				"M20 14h5v1h-5zM11 14h5v1h-5zM15 16h6v1h-6z"
			],
			[
				"#fab387",
				"M26 12h2v5h-2z"
			]
		]
	},
	{
		"name": "happy2",
		"paths": [
			[
				"#a6e3a1",
				"M22 12h1v1h-1zM13 12h1v1h-1zM14 13h1v1h-1zM23 13h1v1h-1zM12 13h1v1h-1zM21 13h1v1h-1zM11 14h1v1h-1zM20 14h1v1h-1zM15 14h1v1h-1zM24 14h1v1h-1zM15 16h6v1h-6z"
			]
		]
	},
	{
		"name": "wink",
		"paths": [
			[
				"#a6e3a1",
				"M13 12h1v1h-1zM14 13h1v1h-1zM12 13h1v1h-1zM11 14h1v1h-1zM20 14h5v1h-5zM15 14h1v1h-1zM15 16h6v1h-6zM21 17h1v1h-1z"
			]
		]
	},
	{
		"name": "wow",
		"paths": [
			[
				"#1e1e2e",
				"M22 12h2v2h-2zM12 12h2v2h-2z"
			],
			[
				"#a6e3a1",
				"M21 11h4v1h-4zM11 11h4v1h-4zM11 12h1v2h-1zM24 12h1v2h-1zM14 12h1v2h-1zM21 12h1v2h-1zM21 14h4v1h-4zM11 14h4v1h-4zM17 16h2v3h-2z"
			]
		]
	},
	{
		"name": "grin",
		"paths": [
			[
				"#f5c2e7",
				"M16 17h4v2h-4z"
			],
			[
				"#a6e3a1",
				"M22 12h1v1h-1zM13 12h1v1h-1zM14 13h1v1h-1zM23 13h1v1h-1zM12 13h1v1h-1zM21 13h1v1h-1zM11 14h1v1h-1zM20 14h1v1h-1zM15 14h1v1h-1zM24 14h1v1h-1zM15 16h6v1h-6z"
			]
		]
	},
	{
		"name": "progress",
		"paths": [
			[
				"#1e1e2e",
				"M21 14h5v3h-5z"
			],
			[
				"#f5e0dc",
				"M14 10h1v1h-1zM12 10h1v1h-1zM10 10h1v1h-1zM10 13h17v1h-17zM10 14h1v3h-1zM26 14h1v3h-1zM10 17h17v1h-17z"
			],
			[
				"#f9e2af",
				"M11 14h1v3h-1zM14 14h2v3h-2zM18 14h2v3h-2z"
			],
			[
				"#fab387",
				"M16 14h2v3h-2zM20 14h1v3h-1zM12 14h2v3h-2z"
			]
		]
	},
	{
		"name": "code",
		"paths": [
			[
				"#cba6f7",
				"M20 10h1v2h-1zM19 12h1v2h-1zM18 14h1v2h-1zM17 16h1v2h-1zM16 18h1v1h-1z"
			],
			[
				"#a6e3a1",
				"M23 11h1v1h-1zM13 11h1v1h-1zM12 12h1v1h-1zM24 12h1v1h-1zM11 13h1v1h-1zM25 13h1v1h-1zM10 14h1v1h-1zM26 14h1v1h-1zM11 15h1v1h-1zM25 15h1v1h-1zM12 16h1v1h-1zM24 16h1v1h-1zM23 17h1v1h-1zM13 17h1v1h-1z"
			]
		]
	},
	{
		"name": "heart",
		"paths": [
			[
				"#f5e0dc",
				"M16 12h1v1h-1z"
			],
			[
				"#f5c2e7",
				"M16 11h2v1h-2zM19 11h2v1h-2zM17 12h5v1h-5zM15 12h1v1h-1zM15 13h7v1h-7zM16 14h5v1h-5zM17 15h3v1h-3zM18 16h1v1h-1z"
			]
		]
	}
];
