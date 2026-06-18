import frontpage from "../../assets/frontpage.png";

function Home() {
  return (
    <main className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <img
          src={frontpage}
          alt="TRG Bananas Banner"
          className="w-full max-h-[650px] object-cover rounded-3xl shadow-xl"
        />
      </div>
    </main>
  );
}

export default Home;