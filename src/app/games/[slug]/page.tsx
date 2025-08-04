"use client";
import Image from "next/image";
import { gameService } from "@/app/services/game.service";
import { notFound } from "next/navigation";
import React, { useEffect, useState } from "react";
import styles from "./page.module.css";
import { Game } from "@/app/interfaces";

export default function GamePage({
	params,
}: {
	params: Promise<{ slug: string }>;
}) {
	const { slug } = React.use(params);
	const [selectedSlug, setSlug] = useState<Game | undefined>(undefined);

	useEffect(() => {
		gameService.getGameBySlug(slug).then((slugGame) => setSlug(slugGame));
	}, [slug]);

	if (!slug) {
		return notFound();
	}

	if (selectedSlug) {
		return (
			<div className={styles["game-container"]}>
				<Image
					src={`http:${selectedSlug.game_background}`}
					alt={""}
					width={500}
					height={0}
					loading="lazy"
					style={{
						width: "90%",
						height: "auto",
						maxWidth: "600px",
					}}
				/>
				<div className={styles.content}>
					<span
						dangerouslySetInnerHTML={{ __html: selectedSlug.content }}
					></span>
				</div>
			</div>
		);
	}

	if (!gameService.getLoaded()) {
		if (!gameService.getLoaded()) {
			return (
				<p className={styles["game-loading"]}>
					The elves are working hard on getting your games. Leave out some
					cookies so they can work faster
				</p>
			);
		}
	}

	return (
		<div>
			<p className={styles["game-not-found"]}>
				There has been a problem getting your game. Please refresh or go back to
				the main menu and select a new game
			</p>
		</div>
	);
}
