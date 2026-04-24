export async function POST(req: Request) {
  const data = await req.json();

  console.log("Lead received:", data);

  return Response.json({
    success: true,
  });
}