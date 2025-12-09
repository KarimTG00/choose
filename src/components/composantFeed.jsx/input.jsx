export const Input = () => {
  return (
    <div className="flex gap-4">
      <input
        type="text"
        placeholder="recherchez..."
        className="border border-fuchsia-800 bg-white p-2 rounded-2xl focus:outline-none text-xl"
      />
      <button className="text-lg bg-fuchsia-800 text-white p-1 px-2 rounded-xl border border-fuchsia-800  font-medium hover:bg-fuchsia-700 cursor-pointer">
        Envoyer
      </button>
    </div>
  );
};
