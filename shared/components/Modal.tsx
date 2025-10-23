import { ModalProps } from "../types";

function Modal({ isOpen, onClose, children }: ModalProps) {
	if (!isOpen) return null;

	return (
		<div
			className='fixed inset-0 z-50 flex items-center justify-center bg-black/50'
			onClick={() => onClose()}>
			<div
				className='BG p-2.5 rounded-2xl shadow-lg min-w-[300px] relative'
				onClick={e => e.stopPropagation()}>
				<button
					onClick={onClose}
					className='absolute top-1 right-2 hover:opacity-70 cursor-pointer'>
					<i className='fi fi-rr-circle-xmark'></i>
				</button>
				{children}
			</div>
		</div>
	);
}

export default Modal;
