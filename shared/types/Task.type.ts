import { Priority } from "./Priority.type";

export type Task = {
	id: number;
	name: string;
	priority: Priority;
	completed: boolean;
};
