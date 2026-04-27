import { ToolsTabs } from "@/components/tools-tabs";
import { ThemeToggle } from "@/components/theme-toggle";

export default function Home() {
  return (
    <main className="min-h-dvh grid place-items-center p-6">
      <ThemeToggle />
      <ToolsTabs />
    </main>
  );
}
