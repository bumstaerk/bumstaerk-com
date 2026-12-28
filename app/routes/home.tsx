import type { Route } from "./+types/home";
import { Mascot } from "../components/mascot";

export function meta({}: Route.MetaArgs) {
	return [
		{ title: "bumstaerk — under construction" },
		{
			name: "description",
			content: "Something new is being built here. Come back soon.",
		},
	];
}

export default function Home() {
	return (
		<div className="page">
			<main className="hero">
				<Mascot />
				<h1 className="wordmark">
					<span>bumstaerk</span>
					<span className="cursor" aria-hidden="true" />
				</h1>
				<div className="status">
					<p className="status-tag">under construction</p>
					<p className="status-text">
						Something new is being built here. Come back soon.
					</p>
				</div>
			</main>
			<div className="tape" aria-hidden="true" />
			<footer className="footer">
				<span>bumstaerk.com</span>
				<span>~ $ npm run build</span>
			</footer>
		</div>
	);
}
