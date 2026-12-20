import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function PageFrame({ children, title, intro }) {
  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header />
      <main
        id="main-content"
        className="page-container inner-page"
        tabIndex="-1"
      >
        <header className="inner-page-heading">
          <p className="eyebrow">Alston Dsouza</p>
          <h1>{title}</h1>
          {intro && <p>{intro}</p>}
        </header>
        {children}
      </main>
      <Footer />
    </>
  );
}
