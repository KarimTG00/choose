import { useParams } from "react-router-dom";
import { Artcile } from "../components/artcileCard";
import { Input } from "../components/composantFeed.jsx/input";
import Actus from "../components/mock";
import { useEffect } from "react";

export const Feeds = () => {
  const { id } = useParams();
  useEffect(() => {
    async () => {
      try {
        const res = fetch(`http://localhost:8080/feeds/`, {
          method: "POST",
          body: JSON.stringify({ id }),
          headers: {
            "Content-Type": "application/json",
          },
        });
        console.log("dnans le fetch");
        if (!res.ok) {
          const data = await res.text();
          return console.log("voici l'erreur", data);
        }

        const ArticleContent = await res.json();
        console.log("voici l'article content", ArticleContent);
      } catch (err) {
        console.error("Error fetching preferences", err);
      }
    };
  }, []);

  return (
    <>
      <div className=" w-full mb-4  bg-gray-50 from-white min-h-screen mx-auto">
        <div className="bg-gray-300 p-8 text-gray-900 font-medium flex mt-18">
          <div className="relative left-105 my-2">
            <h1 className="text-5xl">Actualités</h1>
          </div>
        </div>
        <div className="max-w-[1284px] mx-auto h-full pt-10">
          <div className="flex items-center justify-between mr-16">
            <p className="text-2xl px-10 font-medium text-fuchsia-800 py-4">
              Sur la base de vos interets
            </p>
            <Input />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 max-w-7xl mx-auto gap-6 px-10 py-2">
            {Actus.map((actu) => (
              <Artcile
                key={actu.id}
                titre={actu.titre}
                desc={actu.desc}
                img={actu.img}
                src={actu.source}
                date={actu.date}
                id={actu.id}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  );
};
