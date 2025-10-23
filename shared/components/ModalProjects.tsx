"use client";
import { useTranslations } from "next-intl";
import Modal from "./Modal";
import { useState } from "react";
import { Project } from "../types";

function ModalProjects({
	IsOpenModal,
	setIsOpenModal,
	setProjects,
}: {
	IsOpenModal: boolean;
	setIsOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
	setProjects: React.Dispatch<React.SetStateAction<Project[]>>;
}) {
	const t = useTranslations("");
	const [Value, setValue] = useState<{ name: string; date: string }>({
		name: "",
		date: "",
	});

	const handleSave = () => {
		setProjects(prev => [
			...prev,
			{
				id: prev.length + 1,
				name: Value.name,
				date: Value.date,
				tasks: [],
			},
		]);
		setIsOpenModal(false);
		setValue({ name: "", date: "" });
	};
	const onClose = () => {
		setIsOpenModal(false);
		setValue({ name: "", date: "" });
	};
	return (
		<Modal isOpen={IsOpenModal} onClose={onClose}>
			<div className='flex flex-col items-center gap-y-2.5'>
				<h3 className='uppercase'>
					{t("add")} {t("project")}
				</h3>
				<input
					type='text'
					name=''
					id=''
					value={Value.name}
					onChange={e => setValue({ ...Value, name: e.target.value })}
					className='text-center border py-0.5 rounded-lg'
					placeholder={t("project_name")}
				/>
				<input
					type='date'
					name=''
					id=''
					value={Value.date}
					onChange={e => setValue({ ...Value, date: e.target.value })}
					className='text-center border py-0.5 rounded-lg'
				/>
				<button
					className='border w-1/2 py-0.5 rounded-xl cursor-pointer'
					onClick={handleSave}>
					{t("save")}
				</button>
			</div>
		</Modal>
	);
}

export default ModalProjects;
