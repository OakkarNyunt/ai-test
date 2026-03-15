// app/page.tsx
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";

export default function Home() {
  return (
    <div className="flex h-screen bg-slate-950 text-white">
      {/* Sidebar */}
      <aside className="w-64 border-r border-slate-800 p-4">
        <h2 className="font-bold text-xl mb-6">AI မြန်မာ</h2>
        <div className="space-y-2">
          <Button variant="ghost" className="w-full justify-start">
            ယခင်မေးခွန်းများ
          </Button>
        </div>
      </aside>

      {/* Main Chat Area */}
      <main className="flex-1 flex flex-col p-6">
        <div className="flex-1 overflow-y-auto mb-4">
          <Card className="p-4 bg-slate-900 border-slate-800">
            <p>AI: မင်္ဂလာပါ! ကျွန်တော့်ကို မြန်မာလို မေးမြန်းနိုင်ပါတယ်...</p>
          </Card>
        </div>

        {/* Input Area */}
        <div className="flex gap-2">
          <Input
            className="bg-slate-900 border-slate-800"
            placeholder="စာသားရိုက်ထည့်ပါ..."
          />
          <Button>ပေးပို့မည်</Button>
        </div>
      </main>
    </div>
  );
}
