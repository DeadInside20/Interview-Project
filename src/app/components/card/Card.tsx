"use client";

import Image from "next/image";
import styles from "./Card.module.css";
import { Game } from "@/app/interfaces";
import { useRouter } from "next/navigation";

type GameProps = {
	game: Game;
};

export default function Card({ game }: GameProps) {
	const router = useRouter();
	return (
		<div className={styles["game-container"]}>
			<Image
				src={`http:${game.game_thumbnail}`}
				alt={game.slug}
				width={200}
				height={270}
				loading="lazy"
				style={{
					width: "200px",
					height: "270px",
					objectFit: "contain",
					backgroundImage: `url(${game.game_background})`,
					backgroundSize: "cover",
				}}
			/>
			<div
				className={styles["play-game-overlay"]}
				onClick={() => router.push(`/games/${game.slug}`)}
			>
				<p className={styles["play-game"]}>Play Game</p>
			</div>
		</div>
	);
}
