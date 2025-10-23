"use client";

import { useEffect, useState } from "react";
import { Project } from "../types";

function useFromStorage() {
	const [projects, setProjects] = useState<Project[]>([]);
	const [isLoaded, setIsLoaded] = useState(false);

	useEffect(() => {
		const saved = localStorage.getItem("projects");
		if (saved) {
			setProjects(JSON.parse(saved));
		}
		setIsLoaded(true);
	}, []);

	useEffect(() => {
		if (isLoaded) {
			localStorage.setItem("projects", JSON.stringify(projects));
		}
	}, [projects, isLoaded]);

	return { projects, setProjects };
}

export default useFromStorage;
