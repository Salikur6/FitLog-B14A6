import Link from "next/link";

const NotFound = () => {
  return (
    <div className="min-h-[75vh] flex flex-col justify-center items-center text-center bg-[#0E0F13] text-white px-4">

      <h1 className="text-9xl font-extrabold text-[#C2F800]">
        404
      </h1>

      <h2 className="text-3xl font-bold my-5">
        PAGE NOT FOUND
      </h2>

      <p className="text-gray-400 mb-6">
        Looks like this workout is missing from our library.
      </p>

      <Link
        href="/"
        className="btn bg-[#C2F800] text-black rounded-full px-6"
      >
        Go to Workouts
      </Link>

    </div>
  );
};

export default NotFound;