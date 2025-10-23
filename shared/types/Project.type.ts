import { Task } from "./Task.type";

export type Project = {
	id: number;
	name: string;
	date: string;
	tasks: Task[];
};
