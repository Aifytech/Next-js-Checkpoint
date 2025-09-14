import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <main>
        <div className="flex mx-0 justify-between items-center p-4 mt-6">
          <h1 className=" pl-6 text-3xl font-bold">
            Aify's Portfolio
          </h1>
          <nav className=" w-1/2 p-4 mx-0 ">
            <ul className="flex space-x-4">
              <li>
                <Link 
                href="/about"
                className="border rounded p-2 hover:border-gray-300 shadow-lg"
                >About Me</Link>
              </li>
              <li>
                <Link 
                href="/contact"
                className="border rounded p-2 hover:border-gray-300 shadow-lg"
                >Contact Me</Link>
              </li>
              <li>
                <Link 
                href="/projects"
                className="border rounded p-2 hover:border-gray-300 shadow-lg"
                >My Projects</Link>
              </li>
            </ul>
          </nav>
        </div>

        <div className="grid grid-cols-2 p-4 justify-items-center">
          <div className="flex justify-center self-center p-4 ">
            <p>Hi! I'm Aify
            <br />
            A passionate developer and tech enthusiast.
            <br />
            Welcome to my portfolio! and if my projects inspire you,<br /> feel free to reach out let's connect and collaborate.
            </p>
          </div>
          <div className=" flex p-4">
            <Image
              src="/profile-Picture.jpg"
              alt="Aify's Profile Picture"
              width={300}
              height={150}
              className="rounded-full"
            />
          </div>
        </div>
      </main>
    </>
  );
}
