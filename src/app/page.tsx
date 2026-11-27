import { getSession } from "@/lib/auth/getSession";
import Link from "next/link";

export default async function Home ()
{
  const session = await getSession();
  if ( !session?.user )
  {
    return (
      <>
        <div>No user found</div>
        <Link href={ `/auth/login` }>Login</Link>
      </>
    );
  }
  return (
    <>
      <h1>User found</h1>
      <Link href={ `/account` }>Account</Link>
    </>
  );
}
