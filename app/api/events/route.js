import connectMongo from "@/servises/mongodb";

export async function GET() {
  await connectMongo();

  return Response.json();
}