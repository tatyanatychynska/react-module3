import { useState } from "react";
import Modal from './Modal';
import css from './RenderModal.module.css';


export default function RenderModal() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  const openConfirm = () => setIsConfirmOpen(true);
  const closeConfirm = () => setIsConfirmOpen(false);

  return (
    <div className={css.buttons}>
      <h1>Main content of the page</h1>

      <button onClick={openModal}>Open modal</button>
      {isModalOpen && (
        <Modal onClose={closeModal}>
          <h2>Modal Title</h2>
          <p>This is some content inside the modal.</p>
        </Modal>
      )}

      <button onClick={openConfirm}>Delete item</button>
      {isConfirmOpen && (
        <Modal onClose={closeConfirm}>
          <h2>Are you sure?</h2>
          <p>This action cannot be undone.</p>
          <div className={css.actions}>
            <button className={css.btnCancel} onClick={closeConfirm}>Cancel</button>
            <button className={css.btnConfirm} onClick={() => { alert('Deleted!'); closeConfirm(); }}>Confirm</button>
          </div>
        </Modal>
      )}
    </div>
  );
}