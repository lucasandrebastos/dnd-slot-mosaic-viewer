import { createContext, useContext, useState, ReactNode } from "react";

type SlotCount = "1" | "4" | "9" | "16";

interface SlotContextType {
  slotCount: SlotCount;
  setSlotCount: (count: SlotCount) => void;
}

const SlotContext = createContext<SlotContextType | undefined>(undefined);

export function SlotProvider({ children }: { children: ReactNode }) {
  const [slotCount, setSlotCount] = useState<SlotCount>("1");

  return (
    <SlotContext.Provider value={{ slotCount, setSlotCount }}>
      {children}
    </SlotContext.Provider>
  );
}

export function useSlotContext() {
  const context = useContext(SlotContext);
  if (context === undefined) {
    throw new Error("useSlotContext must be used within a SlotProvider");
  }
  return context;
}
