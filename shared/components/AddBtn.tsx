"use client";
import { useTranslations } from "next-intl";

function AddBtn({
	setIsOpenModal,
	text = false,
}: {
	setIsOpenModal: React.Dispatch<React.SetStateAction<boolean>>;
	text?: boolean;
}) {
	const t = useTranslations("");
	return (
		<div
			className='flex items-center gap-x-0.5 cursor-pointer hover:opacity-70 transition-opacity duration-200'
			onClick={() => setIsOpenModal(true)}>
			<i className='fi fi-rr-plus-small size-5 text-xl'></i>
			{text && <p className='uppercase'>{t("add")}</p>}
		</div>
	);
}

export default AddBtn;
