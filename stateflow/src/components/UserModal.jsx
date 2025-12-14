const UserModal = ({ title, form, onChange, onClose, onSave }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative bg-[#15184c] text-white rounded-lg p-6 w-[500px] z-10">
        <h2 className="text-lg font-semibold mb-4">{title}</h2>

        <div className="flex flex-col gap-2 text-black">
          {["name","username","email","phone","city","company"].map((field) => (
            <input
              key={field}
              name={field}
              value={form[field]}
              onChange={onChange}
              placeholder={field}
              className="w-full p-2 rounded outline-none"
            />
          ))}
        </div>

        <div className="flex justify-end gap-2 mt-4">
          <button className="px-4 py-2 border rounded-md font-semibold" onClick={onClose}>
            Cancel
          </button>
          <button className="px-4 py-2 bg-gray-200 rounded-md text-black font-semibold" onClick={onSave}>
            Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserModal;
