const Modal = ({ isOpen, onClose }) => {

  // If modal is closed, render nothing
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">

      <div className="bg-white p-8 rounded-2xl w-[400px]">

        <h2 className="text-2xl font-bold mb-4">
          Modal Component
        </h2>

        <p className="mb-4">
          This is a reusable modal.
        </p>

        <button
          onClick={onClose}
          className="bg-black text-white px-4 py-2 rounded-xl"
        >
          Close
        </button>
      </div>
    </div>
  )
}

export default Modal