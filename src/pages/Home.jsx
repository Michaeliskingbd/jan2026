import Categories from "../components/Categories";
import Featured from "../components/Featured";
import Herosection from "../components/Herosection";
import Navbar from "../components/Navbar";

const Home = () => {
  return (
    <div>
      <Navbar />
      <Herosection />
      <Categories />
      <Featured />
    </div>
  );
};

export default Home;
