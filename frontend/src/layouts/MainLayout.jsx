import { Outlet } from "react-router-dom";
import FoodpandaHeader from "../components/Header";

export default function MainLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <FoodpandaHeader />
      <main className="flex-1 container mx-auto p-4">
        <Outlet />
      </main>
      <footer className="bg-gray-100 p-4 text-center text-sm">
        © {new Date().getFullYear()} Foodpanda Clone. All rights reserved.
      </footer>
    </div>
  );
}
