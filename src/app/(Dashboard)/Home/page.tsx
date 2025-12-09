import  Links from "@/components/layout/Navbar";
import Products from "@/components/e-commerce/Card";
export default function Home() {
  return (
    <div>
        <div className="text-white">
        <h1>Inicio de los productos</h1>
        </div>
        <div>
        <Products />
        </div>
    </div>
  );
}