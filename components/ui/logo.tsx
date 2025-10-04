import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Dhanam Finance">
      <div className="flex items-center space-x-3">
        {/* Logo Icon - Using your favicon */}
        <div className="bg-white rounded-full p-2 border-radius-md">
          <Image
            src="/images/logo.png"
            alt="Dhanam Finance Logo"
            width={45}
            height={45}
            className="rounded-full"
          />
        </div>

        {/* Logo Text*/}
        <div className="flex flex-col">
          <span className="text-[#F8F6F4] font-bold text-2xl leading-tight">
            Dhanam
          </span>
          {/* <span className="text-[#E9AD2C] font-semibold text-xs leading-tight -mt-1">
            FINANCE
          </span> */}
        </div>

      </div>
    </Link>
  );
}
