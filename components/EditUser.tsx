"use client";

import {
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "./ui/sheet";

export default function EditUser() {
  return (
    <div>
      <SheetContent>
        <SheetHeader>
          <SheetTitle className="mb-4">მომხმარებლის რედაქტირება</SheetTitle>
          <SheetDescription>This action cannot be undone.</SheetDescription>
        </SheetHeader>
      </SheetContent>
    </div>
  );
}
