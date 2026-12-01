import { getSession } from "@/lib/auth/getSession";

export default async function Home ()
{
  const session = await getSession();
  if ( !session?.user )
  {
    return (
      <>
        <div>No user found</div>

      </>
    );
  }
  return (
    <>
      <h1>User found</h1>
    </>
  );
}
