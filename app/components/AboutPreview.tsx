import { Link } from "react-router";

function AboutPreview() {
  return (
    <section className="mt-12 p-10 flex flex-col items-center gap-8 bg-gray-900 md:flex-row">
      <img
        src="/images/profile.jpg"
        alt="profile pic"
        className="w-32 h-32 rounded-full border-4 border-blue-500 object-cover shadow-md"
      />
      <div className="">
        <h2 className="text-2xl font-bold text-white mb-2">About me</h2>
        <p className="text-gray-200 mb-4 max-w-4xl">
          Lorem, ipsum dolor sit amet consectetur adipisicing elit. Mollitia
          minima quas distinctio perferendis magni porro perspiciatis animi. Ad,
          fugiat. Rerum minus pariatur non praesentium voluptatem mollitia
          laudantium in fuga debitis.
        </p>
        <Link
          to="/about"
          className="inline-block text-blue-400 hover:underline text-sm"
        >
          Learn more about me
        </Link>
      </div>
    </section>
  );
}

export default AboutPreview;
