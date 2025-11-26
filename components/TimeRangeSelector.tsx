import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TimeRangeSelectorProps {
  value: string;
  onValueChange: (value: string) => void;
}

export default function TimeRangeSelector({
  value,
  onValueChange,
}: TimeRangeSelectorProps) {
  return (
    <Select value={value} onValueChange={onValueChange}>
      <SelectTrigger className="w-[150px] text-white border-zinc-600 mr-6 cursor-pointer">
        <SelectValue className="text-white" />
      </SelectTrigger>
      <SelectContent className="bg-zinc-900 border-none text-white">
        <SelectGroup className="p-1 space-y-0.5">
          <SelectItem
            className="cursor-pointer hover:bg-zinc-800"
            value="1"
          >
            Last 30 Days
          </SelectItem>
          <SelectItem
            className="cursor-pointer hover:bg-zinc-800"
            value="2"
          >
            Last 6 Months
          </SelectItem>
          <SelectItem
            className="cursor-pointer hover:bg-zinc-800"
            value="3"
          >
            Last 1 Year
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

