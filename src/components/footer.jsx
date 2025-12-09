export const Footer = () => {
  return (
    <>
      <footer className="flex bg-white -400 border-t-2 border-gray-300 flex-col ">
        <div className="p-10 grid grid-cols-3 sm:grid-cols-3 gap-15 text-2xl mx-10">
          <div className="flex flex-col gap-4 hover:[&>*:nth-child(2)]:flex">
            <h1 className="font-light text-center underline cursor-pointer">
              {" "}
              • A propos
            </h1>
            <p className="text-lg text-gray-500 text-justify tracking-widest hidden">
              Nova est une plateforme d'actualités personnalisée qui vous
              redonne le contrôle sur l'information que vous consommez. Fini les
              algorithmes qui décident pour vous. Avec Nova, vous choisissez
              manuellement vos centres d'intérêt et recevez uniquement les
              actualités qui vous correspondent vraiment. Notre mission : vous
              offrir une expérience de lecture autonome, sans bulle de filtrage,
              sans manipulation algorithmique. Juste vous et l'information qui
              compte pour vous. Nova agrège les meilleures sources d'actualités
              francophones pour vous proposer un fil d'information pertinent et
              diversifié.
            </p>
          </div>
          <div className="flex flex-col gap-4 hover:[&>*:nth-child(2)]:flex">
            <h1 className=" font-light text-center underline cursor-pointer">
              • Contact
            </h1>
            <p className="text-lg text-gray-500 text-justify tracking-widest hidden">
              Contactez-nous Une question ? Une suggestion ? Un bug à signaler ?
              Email : contact@nova-app.com Nous lisons tous les messages et
              faisons notre possible pour répondre sous 48h. Vous pouvez aussi
              nous suivre sur [réseaux sociaux] pour rester informé des
              nouvelles fonctionnalités. Nova est un projet en développement
              constant. Vos retours nous aident à améliorer l'expérience pour
              tous.
            </p>
          </div>
          <div className="hover:[&>*:nth-child(2)]:flex">
            <h1 className="font-light text-center underline cursor-pointer">
              • CGU
            </h1>
            <p className="text-lg text-gray-500 text-justify tracking-widest hidden">
              Politique de confidentialité Chez Nova, votre vie privée est
              importante. DONNÉES COLLECTÉES - Préférences de thèmes : stockées
              localement dans votre navigateur - Aucun compte utilisateur pour
              le moment - Aucun tracking publicitaire - Aucune revente de
              données COOKIES Nova utilise uniquement des cookies techniques
              nécessaires au fonctionnement du site (localStorage pour
              sauvegarder vos préférences). VOS DROITS Vous pouvez à tout moment
              effacer vos données en vidant le cache de votre navigateur ou en
              utilisant l'option "Réinitialiser mes préférences" dans
              l'application. CONTACT Pour toute question : contact@nova-app.com
            </p>
          </div>
        </div>
        <code className="mx-auto"> © 2024 Nova - Tous droits réservés </code>
      </footer>
    </>
  );
};
