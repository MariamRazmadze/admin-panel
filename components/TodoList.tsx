"use client";

import { useEffect, useState } from "react";
import { Card, CardContent } from "./ui/card";
import { Checkbox } from "./ui/checkbox";
import { ScrollArea } from "./ui/scroll-area";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Calendar1Icon } from "lucide-react";
import { format } from "date-fns";
import { ka } from "date-fns/locale";
import { Calendar } from "./ui/calendar";

export default function TodoList() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [open, setOpen] = useState(false);
  return (
    <div className="">
      {/* Calendar */}
      <h1 className="text-lg font-medium mb-6">დავალებების სია</h1>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger
          render={
            <Button variant="outline" className="w-full">
              <Calendar1Icon />
              {date ? (
                format(date, "PPP", { locale: ka })
              ) : (
                <span>აირჩიეთ თარიღი</span>
              )}
            </Button>
          }
        />
        <PopoverContent align="center" className="p=0 w-auto">
          <Calendar
            mode="single"
            selected={date}
            onSelect={(date) => {
              setDate(date);
              setOpen(false);
            }}
            className="rounded-lg border"
          />
        </PopoverContent>
      </Popover>
      <ScrollArea className="h-100 mt-4 p-4">
        <div className="flex flex-col gap-4 p-1">
          {/* List Item */}
          <Card className="p-4">
            <CardContent className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </label>
            </CardContent>
          </Card>
          {/* List Item */}
          <Card className="p-4">
            <CardContent className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </label>
            </CardContent>
          </Card>
          {/* List Item */}
          <Card className="p-4">
            <CardContent className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </label>
            </CardContent>
          </Card>
          {/* List Item */}
          <Card className="p-4">
            <CardContent className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </label>
            </CardContent>
          </Card>
          {/* List Item */}
          <Card className="p-4">
            <CardContent className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </label>
            </CardContent>
          </Card>
          {/* List Item */}
          <Card className="p-4">
            <CardContent className="flex items-center gap-4">
              <Checkbox id="item1" defaultChecked />
              <label htmlFor="item1" className="text-sm text-muted-foreground">
                Lorem ipsum dolor sit amet consectetur adipisicing elit.
              </label>
            </CardContent>
          </Card>
        </div>
      </ScrollArea>
    </div>
  );
}
