"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";
import Link from "next/link";
import AddBtn from "@/shared/components/AddBtn";
import ModalProjects from "@/shared/components/ModalProjects";
import useFromStorage from "@/shared/hooks/useFromStorage";
import DeleteProjectModal from "@/shared/components/DeleteProjectModal";
function Home() {
	const [isAddModalOpen, setIsAddModalOpen] = useState(false);
	const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
	const [projectToDelete, setProjectToDelete] = useState<number | null>(null);
	const { projects, setProjects } = useFromStorage();
	const t = useTranslations("");
	const handleDelete = () => {
		if (projectToDelete !== null) {
			setProjects(prev => prev.filter(p => p.id !== projectToDelete));
			setProjectToDelete(null);
			setIsDeleteModalOpen(false);
		}
	};
	return (
		<div className='px-4 sm:px-8 md:px-16 lg:px-32 py-6'>
			<div className='flex items-center justify-between mb-6 flex-wrap gap-y-3'>
				<h2 className='text-3xl font-semibold'>{t("projects")}</h2>
				<AddBtn text setIsOpenModal={setIsAddModalOpen} />
			</div>
			<div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3'>
				{projects.map(el => (
					<div
						key={el.id}
						className='border-2 py-3 px-3 rounded-xl flex justify-between items-center hover:shadow-sm transition'>
						<Link
							href={el.id.toString()}
							className='flex-1 truncate font-medium hover:underline'>
							{el.name}
						</Link>
						<button
							onClick={() => {
								setProjectToDelete(el.id);
								setIsDeleteModalOpen(true);
							}}
							className='pl-3 border-l hover:opacity-75 transition'>
							<i className='fi fi-rr-trash text-xl text-red-500'></i>
						</button>
					</div>
				))}
			</div>
			<DeleteProjectModal
				isOpen={isDeleteModalOpen}
				onClose={() => setIsDeleteModalOpen(false)}
				handleDeleteProject={handleDelete}
			/>
			<ModalProjects
				IsOpenModal={isAddModalOpen}
				setIsOpenModal={setIsAddModalOpen}
				setProjects={setProjects}
			/>
		</div>
	);
}
export default Home;
