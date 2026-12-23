import CardList from "@/components/CardList";
import {
  HoverCard,
  HoverCardContent,
  HoverCardTrigger,
} from "@/components/ui/hover-card";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";
import { Sheet, SheetTrigger } from "@/components/ui/sheet";
import Link from "next/link";
import { BadgeCheck, Candy, Citrus, Shield } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import EditUser from "@/components/EditUser";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { AppLineChart } from "@/components/AppLineChart";

export default function SingleUserPage() {
  return (
    <div className="">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/" />}>მთავარი</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink render={<Link href="/users" />}>
              მომხმარებლები
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>მარიამ რაზმაძე</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      {/* Container */}
      <div className="mt-4 flex flex-col xl:flex-row gap-8">
        {/* Left */}
        <div className="w-full xl:w-1/3 space-y-6">
          {/* User Badges Container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h1 className="text-xl font-semibold">მომხმარებლის სტატუსები</h1>
            <div className="flex gap-4 mt-4">
              <HoverCard>
                <HoverCardTrigger>
                  <BadgeCheck
                    size={36}
                    className="rounded-full bg-blue-500/30 border border-blue-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">
                    ვერიფიცირებული მომხმარებელი
                  </h1>
                  <p className="text-sm text-muted-foreground">
                    ეს მომხმარებელი ვერიფიცირებულია ადმინისტრატორის მიერ
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Shield
                    size={36}
                    className="rounded-full bg-green-800/30 border border-green-800/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">ადმინისტრატორი</h1>
                  <p className="text-sm text-muted-foreground">
                    ადმინისტრატორებს აქვთ წვდომა ყველა ფუნქციაზე და შეუძლიათ
                    მომხმარებლების მართვა.
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Candy
                    size={36}
                    className="rounded-full bg-yellow-500/30 border border-yellow-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">დაჯილდოვებული</h1>
                  <p className="text-sm text-muted-foreground">
                    ეს მომხმარებელი დაჯილდოვებულია შეტანილი წვლილისთვის
                  </p>
                </HoverCardContent>
              </HoverCard>
              <HoverCard>
                <HoverCardTrigger>
                  <Citrus
                    size={36}
                    className="rounded-full bg-orange-500/30 border border-orange-500/50 p-2"
                  />
                </HoverCardTrigger>
                <HoverCardContent>
                  <h1 className="font-bold mb-2">პოპულარული</h1>
                  <p className="text-sm text-muted-foreground">
                    ეს მომხმარებელი პოპულარულია ჩვენს საზოგადოებაში
                  </p>
                </HoverCardContent>
              </HoverCard>
            </div>
          </div>
          {/* Information Container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold">მომხმარებლის ინფორმაცია</h1>
              <Sheet>
                <SheetTrigger render={<Button />}>რედაქტირება</SheetTrigger>
                <EditUser />
              </Sheet>
            </div>

            <div className="space-y-4 mt-4">
              <div className="flex flex-col gap-2 mb-8">
                <p className="text-sm text-muted-foreground">
                  პროფილის შევსების დონე
                </p>
                <Progress value={70} />
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">მომხმარებლის სახელი:</span>
                <span className="">მარიამ რაზმაძე</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">ელ.ფოსტა:</span>
                <span className="">test@gmail.com</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">ტელეფონის ნომერი:</span>
                <span className="">599123123</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">მისამართი:</span>
                <span className="">სატესტო მისამართი</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="font-bold">როლი:</span>
                <Badge>ადმინისტრატორი</Badge>
              </div>
            </div>
            <p className="text-sm text-muted-foreground mt-4">
              გაწევრიანდა 12/18/2026-ში
            </p>
          </div>
          {/* Card List Container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <CardList title="Recent Transactions" />
          </div>
        </div>
        {/* Right */}
        <div className="w-full xl:w-2/3 space-y-6">
          {/* User Card Container */}
          <div className="bg-primary-foreground p-4 rounded-lg space-y-2">
            <div className="flex items-center gap-2">
              <Avatar className="size-12">
                <AvatarImage src="https://github.com/MariamRazmadze.png" />
                <AvatarFallback>MR</AvatarFallback>
              </Avatar>
              <h1 className="text-xl font-semibold">Mariam Razmadze</h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Lorem ipsum dolor sit amet, consectetur adipisicing elit.
              Obcaecati rem magni non sit atque, ex nobis ipsum vero? Vero,
              maiores?
            </p>
          </div>
          {/* Chart Container */}
          <div className="bg-primary-foreground p-4 rounded-lg">
            <h1 className="text-xl font-semibold">მომხმარებლის აქტივობა</h1>
            <AppLineChart />
          </div>
        </div>
      </div>
    </div>
  );
}
