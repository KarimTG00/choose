export const Header = () => {
  return (
    <>
      <header className="bg-white flex justify-between border-b-2 border-gray-200  w-full mx-auto itmes-center fixed top-0 z-1">
        <div className="flex ml-10">
          <span className="text-5xl text-fuchsia-800 p-3 font-medium">
            nØva
          </span>
          <div className="flex justify-center h-fit relative top-14 w-full gap-8"></div>
        </div>
        <div className="flex justify-center gap-8 mr-10 text-xl text-gray-700 items-center">
          <button className="h-fit text-fuchsia-800 font-medium cursor-pointer">
            Connexion
          </button>
          <button className="h-fit bg-fuchsia-800 p-3 rounded-3xl text-white font-medium cursor-pointer hover:bg-fuchsia-700">
            Commencer
          </button>
          <div></div>
        </div>
      </header>
    </>
  );
};
