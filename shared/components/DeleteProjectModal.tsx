import { useTranslations } from "next-intl";
import Modal from "./Modal";

function DeleteProjectModal({
	isOpen,
	onClose,
	handleDeleteProject,
}: {
	isOpen: boolean;
	onClose: () => void;
	handleDeleteProject: () => void;
}) {
	const t = useTranslations("");
	return (
		<Modal isOpen={isOpen} onClose={() => onClose()}>
			<div className='flex flex-col items-center gap-y-4 text-center'>
				<h3 className='text-lg font-semibold text-red-600'>
					{t("delete_project")}
				</h3>
				<p>{t("delete_project_confirm")}</p>
				<div className='flex gap-x-3'>
					<button
						onClick={() => onClose()}
						className='border rounded-lg px-4 py-1 hover:bg-muted transition'>
						{t("cancel")}
					</button>
					<button
						onClick={handleDeleteProject}
						className='border border-red-500 text-red-500 rounded-lg px-4 py-1 hover:bg-red-500 hover:text-white transition'>
						{t("delete")}
					</button>
				</div>
			</div>
		</Modal>
	);
}

export default DeleteProjectModal;
