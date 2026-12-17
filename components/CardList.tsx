import Image from "next/image";
import { Card, CardContent, CardFooter, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";

const popularContent = [
  {
    id: 1,
    title: "TypeScript Tutorial",
    badge: "coding",
    image: "https://picsum.photos/200/300",
    count: 400,
  },
  {
    id: 2,
    title: "React Hooks Explained",
    badge: "coding",
    image: "https://picsum.photos/seed/12/200/300",
    count: 820,
  },
  {
    id: 3,
    title: "Building a Dashboard with Tailwind",
    badge: "design",
    image: "https://picsum.photos/seed/13/200/300",
    count: 650,
  },
  {
    id: 4,
    title: "Next.js Routing Guide",
    badge: "coding",
    image: "https://picsum.photos/seed/14/200/300",
    count: 1200,
  },
  {
    id: 5,
    title: "Color Theory for UI",
    badge: "design",
    image: "https://picsum.photos/seed/15/200/300",
    count: 300,
  },
];

const latestTransations = [
  {
    id: 1,
    title: "subscription renewal",
    badge: "Mariam Razmadze",
    image: "https://picsum.photos/200/300",
    count: 1500,
  },
  {
    id: 2,
    title: "Payment for Services",
    badge: "Giorgi Beridze",
    image: "https://picsum.photos/seed/2/200/300",
    count: 2400,
  },
  {
    id: 3,
    title: "subscription renewal",
    badge: "Nino Kapanadze",
    image: "https://picsum.photos/seed/3/200/300",
    count: 1100,
  },
  {
    id: 4,
    title: "subscription renewal",
    badge: "Luka Tsiklauri",
    image: "https://picsum.photos/seed/4/200/300",
    count: 3200,
  },
  {
    id: 5,
    title: "Payment for Services",
    badge: "Tamar Gelashvili",
    image: "https://picsum.photos/seed/5/200/300",
    count: 900,
  },
];

export default function CardList({ title }: { title: string }) {
  const list = title === "popularContent" ? popularContent : latestTransations;
  return (
    <div className="">
      <h1 className="text-lg font-medium mb-6">{title}</h1>
      <div className="flex flex-col gap-2">
        {list.map((item) => (
          <Card
            key={item.id}
            className="flex-row items-center justify-between gap-4 px-4 has-data-[slot=card-footer]:pb-(--card-spacing)"
          >
            <div className="w-12 h-12 rounded-sm relative overflow-hidden">
              <Image
                src={item.image}
                alt={item.title}
                fill
                sizes="48px"
                className="object-cover"
              />
            </div>
            <CardContent className="flex-1 p-0">
              <CardTitle className="text-sm font-medium">
                {item.title}
              </CardTitle>
              <Badge variant="secondary">{item.badge}</Badge>
            </CardContent>
            <CardFooter className="border-t-0 bg-transparent rounded-none p-0">
              {item.count / 1000}K
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
