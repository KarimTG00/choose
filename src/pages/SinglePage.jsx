import { useParams } from "react-router-dom";
import Actus from "../components/mock";

export const Single = () => {
  function Params() {
    const { id } = useParams();
    return id;
  }
  console.log(Params());

  return (
    <>
      <div className=" text-black mt-18 bg-white min-h-screen">
        <div className="flex gap-10 justify-center w-full overflow-y-scroll bg-white pt-20">
          {Actus.map(
            (el) =>
              el.id == Params() && (
                <div key={el.id} className="w-[50%] bg-white  ">
                  <div className="flex flex-col">
                    <h1 className="text-4xl font-medium pt-4">{el.titre}</h1>
                    <div className="flex gap-5 text-lg text-gray-500 font-light py-2">
                      <span>il y'a {el.date}</span>
                      <span> • Le monde</span>
                    </div>
                  </div>

                  <div>
                    <img
                      src={el.img}
                      alt=""
                      className="h-100 object-cover w-full rounded-2xl"
                    />
                  </div>
                  <p className="text-2xl mt-10  border-b border-gray-300 pb-10 mb-2 ">
                    {el.contenu}
                  </p>
                  <div className="flex gap-2 text-gray-500 font-light mb-10">
                    <span>il y'a {el.date}</span>•
                    <span className="underline cursor-pointer">
                      {el.source}
                    </span>
                  </div>
                </div>
              )
          )}
          <div className="pt-20">
            <div className="bg-gray-100 p-4 rounded-2xl">
              {Actus.map(
                (el) =>
                  el.id != Params() && (
                    <div
                      key={el.id}
                      className="flex items-center mb-4 bg-white p-1 rounded-lg hover:bg-gray-200 cursor-pointer"
                    >
                      <img
                        src={el.img}
                        alt=""
                        className="h-full w-30 rounded-xl object-cover mr-4 "
                      />
                      <div className="flex flex-col justify-between">
                        <div className="flex gap-2 text-gray-500 font-light mb-3">
                          <span>il y'a {el.date}</span>•
                          <span className="underline cursor-pointer">
                            {el.source}
                          </span>
                        </div>
                        <h2 className="text-xl">{el.titre}</h2>
                      </div>
                    </div>
                  )
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
