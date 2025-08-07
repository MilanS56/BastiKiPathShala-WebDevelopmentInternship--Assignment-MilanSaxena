
import Footer from "./Components/Footer";
import Navbar from "./Components/Navbar";
import "./globals.css";

export const metadata = {
  title: "Web-Dev-Internship-BastiKiPathshala",
  description: "Web Development Internship Assignment for BastiKiPathshala by Milan Saxena",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Navbar/>
        <div>
          {children}
        </div>
        <Footer/> 
      </body>
    </html>
  );
}
