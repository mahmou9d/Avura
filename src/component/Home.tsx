import Blog from "./Blog";
import Hero from "./Hero";
import HomeProduct from "./HomeProduct";

const Home = () => {
  return (
    <div className="bg-gradient-to-b from-[#2c1810] to-[#1a0f0a]">
      <Hero />
      <HomeProduct />
      <Blog />
    </div>
  );
};

export default Home;
