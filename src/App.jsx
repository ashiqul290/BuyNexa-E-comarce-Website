import { useContext, useState } from "react";
import Navbar from "./Components/Navbar";
import Banner from "./Components/Banner";
import QuickDeal from "./Components/QuickDeal";
import Cetagory from "./Components/Cetagory";
import Footer from "./Components/Footer";
import AllDetailsProdect from "./Components/ForYouProdect";

function App() {
  const [count, setCount] = useState(0);
  return (
    <>
      <Navbar />
      <Banner />
      <QuickDeal />
      <Cetagory />
      <AllDetailsProdect />
      <Footer />
    </>
  );
}

export default App;
