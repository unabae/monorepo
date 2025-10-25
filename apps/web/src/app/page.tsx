import Image from "next/image";
import { WelcomeContent } from "@/components/WelcomeContent";

export default function Home() {
  return (
    <div className="my-6 px-4 max-w-md mx-auto">
      <WelcomeContent />
    </div>
  );
}
