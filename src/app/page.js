import Link from "next/link";
import { profiles } from "@/api/profiles/data"; // Using @ alias for cleaner imports

export default function ProfilesPage() {
  return (
    <div className="container mx-auto p-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {profiles.map((profile) => (
          <Link
            href={`/profiles/${profile.id}`}
            key={profile.id}
            className="cursor-pointer group" // Added group for better hover states
            passHref // Recommended for Next.js Links
          >
            <div className="w-[354px] h-[437px] rounded-[20px] shadow-lg overflow-hidden transform transition-transform duration-300 hover:scale-105 flex flex-col">
              <div className="bg-orange-500 h-32 flex-shrink-0" />

              <div className="bg-[#F7F6F5] flex-grow flex flex-col justify-center text-center p-6">
                <div className="flex-shrink-0 flex justify-center -mt-20">
                  <img
                    src={profile.avatar}
                    alt={profile.name}
                    className="rounded-full border-4 border-[#F7F6F5] h-28 w-28 object-cover group-hover:border-orange-200 transition-colors duration-300"
                    width={112}
                    height={112}
                  />
                </div>

                <div className="mt-4">
                  <h2 className="text-3xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors duration-300">
                    {profile.name}
                  </h2>
                  <p className="text-lg text-gray-500 mt-1 group-hover:text-gray-700 transition-colors duration-300">
                    {profile.bio}
                  </p>
                </div>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}