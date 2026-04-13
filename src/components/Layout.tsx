import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const Layout = ({ children }: { children: React.ReactNode }) => (
  <>
    <Navbar />
    <main className="min-h-[calc(100vh-5rem)]">{children}</main>
    <Footer />
  </>
);

export default Layout;
