import { useSlotContext } from "@/contexts/SlotContext";

export function LayoutViewer() {
  const { slotCount } = useSlotContext();
  const count = parseInt(slotCount);

  // Define grid layout based on slot count
  const getGridCols = () => {
    switch (count) {
      case 1:
        return "grid-cols-1";
      case 4:
        return "grid-cols-2";
      case 9:
        return "grid-cols-3";
      case 16:
        return "grid-cols-4";
      default:
        return "grid-cols-1";
    }
  };

  const getGridRows = () => {
    switch (count) {
      case 1:
        return "grid-rows-1";
      case 4:
        return "grid-rows-2";
      case 9:
        return "grid-rows-3";
      case 16:
        return "grid-rows-4";
      default:
        return "grid-rows-1";
    }
  };

  return (
    <div className="w-full h-full flex-1 bg-white rounded-lg overflow-hidden border flex flex-col min-h-0">
      {/* Container que ocupa 100% da altura */}
      <div className="relative w-full h-full flex-1 min-h-0">
        {/* Grid de slots */}
        <div
          className={`grid ${getGridCols()} ${getGridRows()} gap-2 h-full w-full p-2`}
        >
          {Array.from({ length: count }).map((_, index) => (
            <div
              key={index}
              className="bg-gray-100 border border-gray-300 rounded overflow-hidden"
            >
              {/* Slot content */}
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                Slot {index + 1}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
export default LayoutViewer;
