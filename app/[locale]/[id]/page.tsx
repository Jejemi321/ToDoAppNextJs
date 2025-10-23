"use client";
import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import AddBtn from "@/shared/components/AddBtn";
import Modal from "@/shared/components/Modal";
import useFromStorage from "@/shared/hooks/useFromStorage";
import { Priority, Task } from "@/shared/types";
import DeleteProjectModal from "@/shared/components/DeleteProjectModal";
function IdProject() {
	const { id } = useParams();
	const router = useRouter();
	const t = useTranslations("");
	const { projects, setProjects } = useFromStorage();
	const project = projects.find(p => p.id === Number(id));
	const [isAddModalOpen, setIsAddModalOpen] = useState(false);
	const [isEditing, setIsEditing] = useState(false);
	const [isEditProjectModalOpen, setIsEditProjectModalOpen] = useState(false);
	const [isDeleteProjectModalOpen, setIsDeleteProjectModalOpen] =
		useState(false);
	const [editedProjectName, setEditedProjectName] = useState("");
	const [task, setTask] = useState<Task>({
		id: Date.now(),
		name: "",
		priority: "low",
		completed: false,
	});
	const handleSave = () => {
		if (!task.name.trim()) return;
		const updatedProjects = projects.map(p =>
			p.id === Number(id)
				? {
						...p,
						tasks: isEditing
							? p.tasks.map(t => (t.id === task.id ? task : t))
							: [...p.tasks, task],
				  }
				: p
		);
		setProjects(updatedProjects);
		localStorage.setItem("projects", JSON.stringify(updatedProjects));
		setIsAddModalOpen(false);
		setIsEditing(false);
		setTask({
			id: Date.now(),
			name: "",
			priority: "low",
			completed: false,
		});
	};
	const toggleCompleted = (taskId: number) => {
		const updatedProjects = projects.map(p =>
			p.id === Number(id)
				? {
						...p,
						tasks: p.tasks.map(t =>
							t.id === taskId ? { ...t, completed: !t.completed } : t
						),
				  }
				: p
		);
		setProjects(updatedProjects);
		localStorage.setItem("projects", JSON.stringify(updatedProjects));
	};
	const handleDelete = (taskId: number) => {
		const updatedProjects = projects.map(p =>
			p.id === Number(id)
				? { ...p, tasks: p.tasks.filter(t => t.id !== taskId) }
				: p
		);
		setProjects(updatedProjects);
		localStorage.setItem("projects", JSON.stringify(updatedProjects));
	};
	const handleEdit = (task: Task) => {
		setTask(task);
		setIsEditing(true);
		setIsAddModalOpen(true);
	};
	const handleEditProject = () => {
		if (!editedProjectName.trim()) return;
		const updatedProjects = projects.map(p =>
			p.id === Number(id) ? { ...p, name: editedProjectName } : p
		);
		setProjects(updatedProjects);
		localStorage.setItem("projects", JSON.stringify(updatedProjects));
		setIsEditProjectModalOpen(false);
	};
	const handleDeleteProject = () => {
		const updatedProjects = projects.filter(p => p.id !== Number(id));
		setProjects(updatedProjects);
		localStorage.setItem("projects", JSON.stringify(updatedProjects));
		setIsDeleteProjectModalOpen(false);
		router.push("/");
	};
	const sortedTasks = project?.tasks
		? [...project.tasks].sort(
				(a, b) => Number(a.completed) - Number(b.completed)
		  )
		: [];
	return (
		<div className='px-4 sm:px-8 md:px-16 lg:px-32 py-6'>
			<div className='flex flex-wrap justify-between items-center border-b pb-3 mb-5 gap-y-3'>
				<h2 className='text-2xl font-semibold'>{project?.name}</h2>
				<div className='flex gap-x-3'>
					<AddBtn
						setIsOpenModal={() => {
							setIsAddModalOpen(true);
							setIsEditing(false);
							setTask({
								id: Date.now(),
								name: "",
								priority: "low",
								completed: false,
							});
						}}
					/>
					<i
						className='fi fi-rr-pencil cursor-pointer hover:text-yellow-500'
						onClick={() => {
							setEditedProjectName(project?.name || "");
							setIsEditProjectModalOpen(true);
						}}
					/>
					<i
						className='fi fi-rr-trash cursor-pointer hover:text-red-500'
						onClick={() => setIsDeleteProjectModalOpen(true)}
					/>
				</div>
			</div>
			<div className='flex flex-col gap-2.5'>
				{sortedTasks.map((el, i) => (
					<div
						key={el.id}
						className={`p-3 border rounded-lg flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 transition ${
							el.completed ? "opacity-60" : ""
						}`}>
						<p className={`${el.completed && "line-through"}`}>
							{el.name || `Task ${i + 1}`}
						</p>
						<div className='flex gap-x-3 items-center'>
							<span
								className={`${
									el.priority === "low"
										? "text-green-500"
										: el.priority === "medium"
										? "text-yellow-500"
										: "text-red-500"
								}`}>
								{t(el.priority)}
							</span>
							<div
								onClick={() => toggleCompleted(el.id)}
								className={`size-5 border-2 rounded-full cursor-pointer transition ${
									el.completed
										? "bg-foreground dark:bg-dark-foreground"
										: "hover:bg-muted"
								}`}
							/>
							<i
								onClick={() => handleEdit(el)}
								className='fi fi-rr-pencil cursor-pointer hover:text-yellow-500'
							/>
							<i
								onClick={() => handleDelete(el.id)}
								className='fi fi-rr-trash cursor-pointer hover:text-red-500'
							/>
						</div>
					</div>
				))}
			</div>
			<Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)}>
				<div className='flex flex-col items-center gap-y-3'>
					<h3 className='uppercase font-semibold'>
						{isEditing ? t("edit") : t("add")} {t("task")}
					</h3>
					<input
						type='text'
						value={task.name}
						onChange={e => setTask({ ...task, name: e.target.value })}
						className='text-center border py-1 px-2 rounded-lg w-full'
						placeholder={t("task")}
					/>
					<div className='flex gap-x-2 items-center'>
						<p>{t("priority")}:</p>
						<select
							value={task.priority}
							onChange={e =>
								setTask({ ...task, priority: e.target.value as Priority })
							}
							className='border rounded-lg px-2 py-1'>
							<option value='low'>{t("low")}</option>
							<option value='medium'>{t("medium")}</option>
							<option value='high'>{t("high")}</option>
						</select>
					</div>
					<button
						className='border w-1/2 py-1 rounded-xl hover:bg-muted transition'
						onClick={handleSave}>
						{t("save")}
					</button>
				</div>
			</Modal>
			<Modal
				isOpen={isEditProjectModalOpen}
				onClose={() => setIsEditProjectModalOpen(false)}>
				<div className='flex flex-col items-center gap-y-3'>
					<h3 className='uppercase font-semibold'>{t("edit_project")}</h3>
					<input
						type='text'
						value={editedProjectName}
						onChange={e => setEditedProjectName(e.target.value)}
						className='text-center border py-1 px-2 rounded-lg w-full'
						placeholder={t("project_name")}
					/>
					<button
						className='border w-1/2 py-1 rounded-xl hover:bg-muted transition'
						onClick={handleEditProject}>
						{t("save")}
					</button>
				</div>
			</Modal>
			<DeleteProjectModal
				isOpen={isDeleteProjectModalOpen}
				onClose={() => setIsDeleteProjectModalOpen(false)}
				handleDeleteProject={handleDeleteProject}
			/>
		</div>
	);
}
export default IdProject;
