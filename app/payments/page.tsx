import { columns, Payment } from "./columns";
import { DataTable } from "./data-table";

async function getData(): Promise<Payment[]> {
  // Fetch data from your API here.
  return [
    {
      id: "728ed52f",
      amount: 100,
      status: "pending",
      email: "m@example.com",
      username: "m",
    },
    {
      id: "489e1d42",
      amount: 125,
      status: "processing",
      email: "nino@example.com",
      username: "nino",
    },
    {
      id: "a3f91c07",
      amount: 316,
      status: "success",
      email: "giorgi@example.com",
      username: "giorgi",
    },
    {
      id: "5c2be8d1",
      amount: 242,
      status: "success",
      email: "levan@example.com",
      username: "levan",
    },
    {
      id: "e07d46ab",
      amount: 837,
      status: "processing",
      email: "luka@example.com",
      username: "luka",
    },
    {
      id: "91b3fa6e",
      amount: 721,
      status: "failed",
      email: "carmella@example.com",
      username: "carmella",
    },
    {
      id: "c84a205f",
      amount: 59,
      status: "pending",
      email: "david@example.com",
      username: "david",
    },
    {
      id: "3d6e97b4",
      amount: 450,
      status: "success",
      email: "salome@example.com",
      username: "salome",
    },
    {
      id: "f12c8a39",
      amount: 980,
      status: "failed",
      email: "monserrat@example.com",
      username: "monserrat",
    },
    {
      id: "6ab05de2",
      amount: 175,
      status: "pending",
      email: "ken@example.com",
      username: "ken",
    },
    {
      id: "b79f13c8",
      amount: 634,
      status: "success",
      email: "silas@example.com",
      username: "silas",
    },
    {
      id: "20e4d7fa",
      amount: 88,
      status: "processing",
      email: "abe@example.com",
      username: "abe",
    },
  ];
}

export default async function PaymentsPage() {
  const data = await getData();

  return (
    <div className="container mx-auto py-10">
      <div className="mb-8 px-4 py-2 bg-secondary rounded-md">
        <h1 className="font-semibold">გადახდები</h1>
      </div>
      <DataTable columns={columns} data={data} />
    </div>
  );
}
