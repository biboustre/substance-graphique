// import ScrollCircle from "./features/scrollCircle/ScrollCircle";

const Home: React.FC = () => {
  return (
    <>
      <section className="bg-state-700 h-screen z-0 flex justify-center items-center">
        <div>
          <h1 className="text-4xl">le laboratoire qui détient votre identité visuelle</h1>
          <p>l&apos;alchimie de l&apos;image</p>
        </div>
        {/* <ScrollCircle /> */}
      </section>
      <section id="section-2" className="bg-blue-900 h-screen">
        <div>
          <h1 className="text-4xl">Section 2</h1>
        </div>
      </section>
      <section className="bg-state-400 h-screen">
        <div>
          <h1 className="text-4xl">Section 3</h1>
        </div>
      </section>
    </>
  );
};

export default Home;