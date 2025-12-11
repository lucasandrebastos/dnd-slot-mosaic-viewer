import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { StarIcon } from "lucide-react";
import { useSlotContext } from "@/contexts/SlotContext";

export function Controlbar() {
  const { slotCount, setSlotCount } = useSlotContext();

  return (
    <>
      <Card className="flex flex-row justify-between items-center p-4 my-4">
        <Select value={slotCount} onValueChange={setSlotCount}>
          <SelectTrigger className="w-[180px]">
            <SelectValue placeholder="Number of slots" />
          </SelectTrigger>
          <SelectContent>
            <SelectGroup>
              <SelectLabel>Number of slots</SelectLabel>
              <SelectItem value="1">1 slot</SelectItem>
              <SelectItem value="4">4 slots</SelectItem>
              <SelectItem value="9">9 slots</SelectItem>
              <SelectItem value="16">16 slots</SelectItem>
            </SelectGroup>
          </SelectContent>
        </Select>

        <Button variant="outline">
          <StarIcon color="yellow" />
          Favoritar
        </Button>
        <Button variant="outline">Limpar</Button>
        <Button variant="outline">Tela cheia</Button>
      </Card>
    </>
  );
}
