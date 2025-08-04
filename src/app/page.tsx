/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";
import { useEffect, useState } from "react";
import CardGrid from "./components/card-grid/CardGrid";
import styles from "./page.module.css";
import { useSearchParams, useRouter } from "next/navigation";

export default function Home() {
	const [searchText, setSearchText] = useState("");
	const router = useRouter();
	const params = useSearchParams();

	const setParam = (searchQuery: string) => {
		const newParams = new URLSearchParams(params.toString());
		newParams.set("search", searchQuery);
		router.push(`?${newParams.toString()}`);
	};

	useEffect(() => {
		const search = params.get("search") ?? "";
		setSearchText(search);
	}, [params]);

	return (
		<div className={styles.container}>
			<h1 className={styles.title}>Nathan Falzon&apos;s Interview Project</h1>
			<input
				className={styles.input}
				value={searchText}
				onInput={(event) => {
					const value = (event.target as any).value;
					setSearchText(value);
					setParam(value);
				}}
			></input>
			<div>
				<CardGrid key={searchText} title={searchText} />
			</div>
		</div>
	);
}
