import { Companies } from "./components/companies";
import { Header } from "./components/header";
import { Hero } from "./components/hero";

function App() {
  return (
    <main className="space-y-[70px]">
      <Header />
      <Hero />
      <Companies />

      <div className="px-[100px] flex gap-10 py-20">
        <div className="text-[40px] font-medium bg-brand-green w-fit px-2 rounded-lg">
          Services
        </div>
        <p className="text-lg max-w-xl">
          At our digital marketing agency, we offer a range of services to help
          businesses grow and succeed online. These services include:
        </p>
      </div>
    </main>
  );
}

export default App;
