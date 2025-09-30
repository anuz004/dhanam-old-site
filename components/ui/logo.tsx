import Link from "next/link";
import Image from "next/image";

export default function Logo() {
  return (
    <Link href="/" className="inline-flex shrink-0 items-center" aria-label="Dhanam Finance">
      <div className="flex items-center space-x-3">
        {/* Logo Icon - Using your favicon */}
        <Image 
          src="/images/favicon.ico" 
          alt="Dhanam Finance Logo" 
          width={40} 
          height={40} 
          className="rounded-lg"
        />
        
        {/* Logo Text */}
        <div className="flex flex-col">
          <span className="text-[#F8F6F4] font-bold text-lg leading-tight">
            Dhanam
          </span>
          <span className="text-[#E9AD2C] font-semibold text-xs leading-tight -mt-1">
            FINANCE
          </span>
        </div>
      </div>
    </Link>
  );
}
