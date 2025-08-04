import { Game } from "../interfaces";

class GameService {
	private allGames: Record<string, Game> = {};
	private fetchPromise: Promise<Record<string, Game>> | null = null;
	private storageName = "gameList";

	private static instance: GameService;
	private constructor() {}

	static getInstance(): GameService {
		if (!GameService.instance) {
			GameService.instance = new GameService();
		}
		return GameService.instance;
	}

	async getGames() {
		if (Object.keys(this.allGames).length > 0) {
			return this.allGames;
		}

		const storedGames = localStorage.getItem(this.storageName);

		if (storedGames) {
			const gameObj = JSON.parse(storedGames);
			this.allGames = gameObj;
			return this.allGames;
		}

		if (this.fetchPromise) {
			return this.fetchPromise;
		}

		this.fetchPromise = fetch("/data/games.json")
			.then((res) => res.json())
			.then((data) => {
				this.allGames = data as Record<string, Game>;
				localStorage.setItem(this.storageName, JSON.stringify(this.allGames));
				return this.allGames;
			});

		return this.fetchPromise;
	}

	getLoaded() {
		if (Object.keys(this.allGames).length === 0 || this.fetchPromise !== null)
			return false;
		return true;
	}

	async getGameBySlug(slug: string): Promise<Game | undefined> {
		if (Object.keys(this.allGames).length === 0 || this.fetchPromise !== null) {
			await this.getGames();
		}

		const game = Object.entries(this.allGames).find(
			([, entry]) => entry.slug === slug
		);

		return game ? game[1] : undefined;
	}

	async getGameByTitle(
		title: string | undefined
	): Promise<Record<string, Game> | void> {
		if (Object.keys(this.allGames).length === 0 || this.fetchPromise !== null) {
			await this.getGames();
		}

		if (!title) {
			return this.allGames;
		}

		return Object.fromEntries(
			Object.entries(this.allGames).filter(([, entries]) =>
				entries.title.toLowerCase().includes(title.toLowerCase())
			)
		);
	}
}

export const gameService = GameService.getInstance();
