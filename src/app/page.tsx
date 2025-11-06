import React from "react";
import { TextRoll } from "@/components/ui/skiper-ui/skiper58";
import { Backpack, Ban } from "lucide-react"; // ✅ use correct icon name
// 'BanIcon' doesn’t exist in lucide-react, it’s just 'Ban'

const Page = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-black">
      <TextRoll className="text-2xl font-bold text-white flex items-center gap-2">
        {/* <Backpack className="animate-spin" />  */}
        Hello ;/
      </TextRoll>
    </div>
  );
};

export default Page;
