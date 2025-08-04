import { useEffect, useState } from "react";
import Card from "../card/Card";
import styles from "./CardGrid.module.css";
import { Game } from "@/app/interfaces";
import { gameService } from "@/app/services/game.service";

type GameGridProps = {
	title: string | undefined;
};

export default function CardGrid({ title }: GameGridProps) {
	const [selectedGame, setSelectedGame] = useState<Record<string, Game> | null>(
		null
	);

	useEffect(() => {
		gameService
			.getGameByTitle(title)
			.then((titledGame) => setSelectedGame(titledGame ?? null));
	}, [title]);

	const renderSortedGames = () => {
		if (selectedGame && Object.entries(selectedGame).length > 0) {
			return Object.entries(selectedGame).map(([field, entries]) => (
				<Card key={field} game={entries} />
			));
		}

		if (!gameService.getLoaded()) {
			return (
				<p className={styles["game-loading"]}>
					The elves are working hard on getting your games. Leave out some
					cookies so they can work faster
				</p>
			);
		}

		return (
			<p className={styles["game-not-found"]}>
				Im sorry it appears the game you&apos;re searching for is not available.
				Please make sure that you have spelt the game correctly
			</p>
		);
	};

	return <div className={styles["game-entries"]}>{renderSortedGames()}</div>;
}
