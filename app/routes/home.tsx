import type { Route } from "./+types/home";
import { Button } from "~/components/ui/button";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "~/components/ui/table";
export function meta({}: Route.MetaArgs) {
  return [
    { title: "New React Router App" },
    { name: "description", content: "Welcome to React Router!" },
  ];
}

export default function Home() {
  return (
    <div>
      <h1 className=" mt-10 px-10  w-full bg-amber-100">
        <Button variant={"outline"}>click me</Button>
      </h1>
      <Button variant={"ghost"}>ghost</Button>
      <Button variant={"default"}>default</Button>
      <Button variant={"destructive"}>destructive</Button>
      <Button variant={"link"}>link</Button>
    </div>
  );
}
