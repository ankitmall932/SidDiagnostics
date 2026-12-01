import { auth } from "@/lib/auth/auth";
import { Role } from "@/generated/prisma/enums";
import Image from "next/image";
import Link from "next/link";
import { User } from "lucide-react";

type Session = typeof auth.$Infer.Session;

export default function Navbar ( { session }: { session: Session | null; } )
{
    const image = session?.user.image;
    const role = session?.user.role;
    const isPatient = role === Role.Patient;

    return (
        <>
            <div className="flex flex-row justify-between items-center  border-b border-gray-200 sm:px-10 px-2 bg-blue-950">
                <div>
                    <Image className="md:h-20 md:w-40 h-13 w-25 bg-cover" src={ '/Logo4.png' } alt="Logo.png" width={ 1000 } height={ 50 } loading="eager" />
                </div>
                <div className="text-white text-sm  p-2 border border-amber-50 rounded-full px-4 bg-black/20 hidden md:flex justify-center items-center gap-5 ">OPD 10:00 AM <div className="size-1 rounded-full bg-gray-400"></div> <span className="text-xs text-cyan-500">Same Day Booking</span> </div>
                <div>
                    { !role ? (
                        <Link href={ '/auth/login' } className="p-2 bg-blue-500 text-white rounded-lg font-semibold flex flex-row gap-2 justify-center items-center" ><User size={ 20 } /> Login</Link>
                    ) : (
                        <div className=" flex flex-row gap-1 justify-center items-center">
                            { isPatient && (
                                <Link className="text-white" href={ '/patient/bookings' }>Bookings</Link>
                            ) }
                            <Link href={ '/account' } className="size-20 rounded-full flex justify-center items-center">
                                { image ? (
                                    <Image className="rounded-full" src={ image } alt={ image } width={ 40 } height={ 10 } />
                                ) : (
                                    <h1 className="text-2xl font-bold">{ session.user.name[ 0 ].toUpperCase() }</h1>
                                ) }
                            </Link>
                        </div>
                    ) }
                </div>
            </div>
        </>
    );
}
