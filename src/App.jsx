import Header from "./components/Header";
import About from "./components/About";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

const user = {
  name: "Ashfaq Haider Khan",
  interest: "Frontend Development, React, UI/UX",
};

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header name={user.name} />
      <main className="container mx-auto px-4 py-8 flex-1">
        <About name={user.name} interest={user.interest} />
        <Projects />
      </main>
      <Footer name={user.name}/>
    </div>
  );
}
