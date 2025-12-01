import { SignUp } from "@clerk/nextjs";
import Image from "next/image";

export default function Page() {
  return (
    <div className="min-h-screen relative flex items-center justify-center overflow-hidden font-sans">
      <Image
        width={600}
        height={600}
        src="https://images.unsplash.com/photo-1599661046289-e31897846e41?q=80&w=1920&auto=format&fit=crop"
        alt="Indian Heritage Background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-linear-to-br from-orange-900/60 via-black/70 to-black/90"></div>
      <div className="absolute top-0 right-0 w-2/3 h-full bg-orange-500/10 blur-[120px] rounded-l-full pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-md p-4 flex flex-col items-center">
        <div className="text-center mb-8 animate-in slide-in-from-top-4 duration-700">
          <p className="text-white text-xl border-2 px-8 py-2 rounded-full bg-orange-600/30 border-orange-600 mt-1 flex items-center justify-center gap-2">
            Begin your cultural journey
          </p>
        </div>
        <SignUp />
      </div>
    </div>
  );
}
