"use client";

import { routing } from "@/lib/i18n/routing";
import { usePathname, useRouter } from "next/navigation";

const languages = routing.locales;

const ChangeLanguage: React.FC = () => {
	const router = useRouter();
	const pathname = usePathname();

	const currentLanguage = pathname.split("/")[1] || "en";

	const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
		const newLang = e.target.value;

		const newPath = pathname.replace(/^\/[^/]+/, `/${newLang}`);
		router.push(newPath);
	};

	return (
		<select
			aria-label='Select Language'
			className='outline-none cursor-pointer ColorsTransition'
			value={currentLanguage}
			onChange={handleChange}>
			{languages.map(code => (
				<option key={code} value={code}>
					{code.toUpperCase()}
				</option>
			))}
		</select>
	);
};

export default ChangeLanguage;
