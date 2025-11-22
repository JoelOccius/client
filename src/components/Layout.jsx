import Header from "./Header";
import Footer from "./Footer";

export default function Layout({ children }) {
  return (
    <div className="flex flex-col min-h-screen bg-light text-dark font-sans">
      {/* <Header /> */}
      <main className="flex-1 container mx-auto px-6 py-8">
        {children}
      </main>
      {/* <Footer /> */}
    </div>
  );
}
