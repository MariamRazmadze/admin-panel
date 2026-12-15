import { Card, CardContent } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { ScrollArea, ScrollBar } from "./ui/scroll-area";

export default function TodoList() {
  return (
    <div className="">
      Calendar
      {/* List */}
      <ScrollArea className="h-100 mt-4">
        <div className="flex flex-col gap-4 p-1">
          {/* List Item */}
          <Card>
            <CardContent className="flex items-center gap-4">
              <Checkbox id="item1" checked />
              <label htmlFor="item1">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </label>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
