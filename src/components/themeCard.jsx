export const Theme = ({ name, actif }) => {
  return (
    <>
      <div
        className={`
        mt-6 
        text-lg sm:text-xl md:text-2xl 
        py-2 sm:py-3 
        px-4 sm:px-6 
        w-full sm:w-fit 
        text-center 
        rounded-2xl 
        border border-gray-300 
        cursor-pointer 
        transition 
        hover:bg-fuchsia-800 hover:text-white 
        ${actif ? "bg-fuchsia-800 text-white" : "bg-gray-100"}
      `}
      >
        <h1>{name}</h1>
      </div>
    </>
  );
};
