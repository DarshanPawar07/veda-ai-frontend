/*
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  {
    label: "Dashboard",
    href: "/",
    icon: "ti ti-layout-grid",
  },
  {
    label: "Recent Papers",
    href: "/assignments",
    icon: "ti ti-file-text",
  },
  {
    label: "Settings",
    href: "/settings",
    icon: "ti ti-settings",
  },
];

export default function Sidebar() {

  const pathname =
    usePathname();

  return (

    <aside
      className="
      w-[280px]
      h-screen
      bg-white
      border-r
      border-[#ebebeb]
      fixed
      left-0
      top-0
      flex
      flex-col
      justify-between
      px-6
      py-8
    "
    >

   
      <div>

       

        <div className="mb-10">

          <h1
            style={{
    marginTop: "30px",
    marginLeft:"10px",
  }}
            className="
            
            text-[42px]
            font-black
            tracking-[-0.08em]
            leading-none
          "
          >
            VedaAI
          </h1>

        </div>

     

        <div
          style={{
    marginTop: "40px",
     marginLeft:"10px",
  }}
  className="
  flex
  flex-col
  gap-2
        "
        >

          {
            items.map((item) => {

              const active =
                pathname === item.href;

              return (

                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex
                    items-center
                    gap-4
                    h-[58px]
                    px-5
                    rounded-2xl
                    text-[16px]
                    font-semibold
                    transition-all

                    ${
                      active
                        ? "bg-black text-white shadow-sm border border-black"
                        : "text-black hover:bg-[#f5f5f5]"
                    }
                  `}
                >

                  <i
                    className={`
                    ${item.icon}
                    text-[20px]
                  `}
                  />

                  <span
                    className={`
                      ${
                        active
                          ? "text-white"
                          : "text-black"
                      }
                    `}
                  >
                    {item.label}
                  </span>

                </Link>

              );
            })
          }

        </div>

      </div>


      <div
        className="
        flex
        items-center
        gap-3
        px-2
      "
      >

        <div
          className="
          w-[42px]
          h-[42px]
          rounded-full
          bg-black
          text-white
          flex
          items-center
          justify-center
          text-[18px]
          font-semibold
        "
        >
          N
        </div>

        <div>

          <p
            className="
            text-[14px]
            font-semibold
            leading-none
          "
          >
            User
          </p>

          <p
            className="
            text-[12px]
            text-[#666]
            mt-1
          "
          >
            Veda AI
          </p>

        </div>

      </div>

    </aside>
  );
}*/

// ===============================
// src/components/layout/Sidebar.tsx
// ===============================

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items = [
  {
    label: "Dashboard",
    href: "/",
    icon: "ti ti-layout-grid",
  },
  {
    label: "Recent Papers",
    href: "/assignments",
    icon: "ti ti-file-text",
  },

];

export default function Sidebar() {

  const pathname = usePathname();

  return (

    <aside
      className="
      w-full
      md:w-[280px]

      h-auto
      md:h-screen

      bg-white
      border-b
      md:border-b-0
      md:border-r

      border-[#ebebeb]

      relative
      md:fixed

      left-0
      top-0

      flex
      flex-col
      justify-between

      px-5
      py-6
    "
    >

      <div>

        {/* LOGO */}

        <div className="mb-6 md:mb-10">

          <h1
            style={{
              marginTop: "10px",
              marginLeft: "10px",
            }}
            className="
            text-[34px]
            md:text-[42px]
            font-black
            tracking-[-0.08em]
            leading-none
          "
          >
            VedaAI
          </h1>

        </div>

        {/* NAVIGATION */}

        <div
          style={{
            marginTop: "20px",
            marginLeft: "10px",
          }}
          className="
          flex
          flex-row
          md:flex-col
          gap-3
          overflow-x-auto
        "
        >

          {
            items.map((item) => {

              const active =
                pathname === item.href;

              return (

                <Link
                  key={item.href}
                  href={item.href}
                  className={`
                    flex
                    items-center
                    gap-3

                    min-w-fit

                    h-[54px]
                    px-5

                    rounded-2xl

                    text-[15px]
                    md:text-[16px]

                    font-semibold
                    transition-all

                    ${
                      active
                        ? "bg-black text-white shadow-sm border border-black"
                        : "text-black hover:bg-[#f5f5f5]"
                    }
                  `}
                >

                  <i
                    className={`
                    ${item.icon}
                    text-[20px]
                  `}
                  />

                  <span
                    className={`
                      ${
                        active
                          ? "text-white"
                          : "text-black"
                      }
                    `}
                  >
                    {item.label}
                  </span>

                </Link>

              );
            })
          }

        </div>

      </div>

      {/* PROFILE */}

      <div
        className="
        hidden
        md:flex

        items-center
        gap-3
        px-2
      "
      >

        <div
          className="
          w-[42px]
          h-[42px]
          rounded-full
          bg-black
          text-white

          flex
          items-center
          justify-center

          text-[18px]
          font-semibold
        "
        >
          N
        </div>

        <div>

          <p
            className="
            text-[14px]
            font-semibold
            leading-none
          "
          >
            User
          </p>

          <p
            className="
            text-[12px]
            text-[#666]
            mt-1
          "
          >
            Veda AI
          </p>

        </div>

      </div>

    </aside>
  );
}