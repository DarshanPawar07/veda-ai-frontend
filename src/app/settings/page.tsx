import DashboardLayout
from "@/components/layout/DashboardLayout";

export default function SettingsPage() {

  return (

    <DashboardLayout>

      <div
        className="
        bg-white
        rounded-[32px]
        border
        p-10
      "
      >

        <p
          className="
          text-sm
          uppercase
          tracking-[0.25em]
          text-gray-500
          mb-4
        "
        >
          Settings
        </p>

        <h1
          className="
          text-5xl
          font-black
          tracking-[-0.05em]
          mb-6
        "
        >
          Application Settings
        </h1>

        <p
          className="
          text-lg
          text-gray-600
          leading-8
        "
        >
          Settings page coming soon.
        </p>

      </div>

    </DashboardLayout>
  );
}