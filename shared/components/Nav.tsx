import { useTranslations } from "next-intl";
import ChangeLanguage from "./ChangeLanguage";
import ChangeColorMode from "./ChangeColorMode";

function Nav() {
	const t = useTranslations("");
	return (
		<div className='flex items-center justify-between p-2.5'>
			<h1 className='text-3xl'>{t("toDo")}</h1>
			<div className='flex gap-x-1 items-center'>
				<ChangeColorMode />
				<ChangeLanguage />
			</div>
		</div>
	);
}

export default Nav;
