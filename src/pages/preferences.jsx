import Logo from "../assets/Logo.png";
import { Theme } from "../components/themeCard";
import { useNavigate } from "react-router-dom";
import { tab } from "../components/tab";
import { useState, useEffect } from "react";

export const Preferences = () => {
  const [tasklist, setTasklist] = useState(tab);
  const [error, setError] = useState(false);
  const [attempted, setAttempted] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const hasActiveElement = tasklist.some((el) => el.actif === true);
    setError(!hasActiveElement);
  }, [tasklist]);

  async function handlePreference() {
    setAttempted(true);
    if (error) return;

    const preferences = tasklist.filter((el) => el.actif).map((el) => el.name);
    try {
      const res = await fetch("http://localhost:8080/preference", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(preferences),
      });
      const data = await res.json();
      navigate(`/feeds/${data.id}`);
    } catch (err) {
      console.error("Error submitting preferences", err);
    }
  }

  const editTask = (id, newStatus) => {
    setTasklist(
      tasklist.map((el) => (el.id === id ? { ...el, actif: newStatus } : el))
    );
  };

  function allActive() {
    setTasklist(tasklist.map((el) => ({ ...el, actif: !el.actif })));
  }

  return (
    <>
      <main className="min-h-screen w-full max-w-6xl mx-auto px-4 flex flex-col">
        {/* HEADER */}
        <header className="flex justify-between items-center py-4">
          <span className="text-4xl md:text-5xl text-fuchsia-800 font-medium">
            nØva
          </span>

          <div className="flex gap-2">
            <button className="p-2 px-3 md:px-4 bg-white rounded-xl text-base md:text-lg font-medium cursor-pointer text-fuchsia-800 border-2 border-fuchsia-800 hover:bg-fuchsia-50">
              Connexion
            </button>

            <button className="p-2 px-3 md:px-4 bg-white rounded-xl text-base md:text-lg font-medium cursor-pointer text-fuchsia-800 border-2 border-fuchsia-800 hover:bg-fuchsia-50">
              Inscription
            </button>
          </div>
        </header>

        {/* SECTION */}
        <section className="flex flex-col items-center pt-8 md:pt-12 w-full">
          <div className="flex flex-col gap-6 md:gap-8 w-full">
            <h1 className="text-2xl md:text-4xl text-center text-gray-900">
              S'il vous plaît, parlez-nous un peu de vous !
            </h1>

            <p className="text-lg md:text-2xl text-center text-gray-700">
              Quels sont vos centres d'intérêt ?
            </p>

            {/* LISTE DES THEMES */}
            <div className="w-full bg-white rounded-xl border-2 py-6 px-2">
              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                {tasklist.map((el) => (
                  <li
                    key={el.id}
                    onClick={() => editTask(el.id, !el.actif)}
                    className="cursor-pointer"
                  >
                    <Theme name={el.name} actif={el.actif} />
                  </li>
                ))}
              </ul>
            </div>

            {/* MESSAGE D'ERREUR */}
            {attempted && error && (
              <p className="text-red-600 text-lg md:text-xl text-center">
                Veuillez sélectionner au moins un centre d'intérêt.
              </p>
            )}

            {/* BOUTON "Tout sélectionner" */}
            <button
              className="text-lg md:text-xl underline cursor-pointer hover:text-fuchsia-800 ml-auto"
              onClick={allActive}
            >
              Tout sélectionner
            </button>

            {/* BOUTON CONTINUER */}
            <button
              className="p-3 bg-fuchsia-800 text-white rounded-3xl text-lg md:text-2xl px-10 md:px-40 mx-auto"
              onClick={handlePreference}
            >
              Continuez
            </button>
          </div>
        </section>
      </main>
    </>
  );
};
