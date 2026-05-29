
/*
import Sidebar
from "./Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (

    <div
      className="
      min-h-screen
      bg-[#f5f5f5]
    "
    >

  

      <div
        className="
        fixed
        top-0
        left-0
        w-[290px]
        h-screen
        z-50
      "
      >

        <Sidebar />

      </div>

      

      <main
         className="
  ml-[300px]
  px-10
  py-10
      "
      >

       

        <div
           className="
  ml-[300px]
  px-10
  py-10
        "
        >

          {children}

        </div>

      </main>

    </div>
  );
}*/

// ======================================
// src/components/layout/DashboardLayout.tsx
// ======================================

import Sidebar
from "./Sidebar";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {

  return (

    <div
      className="
      min-h-screen
      bg-[#f5f5f5]
    "
    >

      {/* SIDEBAR */}

      <Sidebar />

      {/* MAIN CONTENT */}

      <main
        className="
        w-full

        md:ml-[280px]

        px-4
        md:px-10

        py-6
        md:py-10
      "
      >

        {children}

      </main>

    </div>
  );
}