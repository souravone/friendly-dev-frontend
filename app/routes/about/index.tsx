function AboutPage() {
  return (
    <div className="max-w-5xl mx-auto px-6 py-16 bg-gray-900">
      <div className="flex flex-col md:flex-row md:items-start items-center gap-10 mb-12">
        <img
          src="/images/profile.jpg"
          alt="profile pic"
          className="w-40 h-40 rounded-full border-4 border-blue-500 object-cover shadow-md"
        />
        <div className="">
          <h1 className="text-3xl font-bold text-white mb-2">
            Hey, I'm Sourav
          </h1>
          <p className="text-gray-500 text-lg">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vero
            reprehenderit, animi sed ut explicabo facere esse tempore aliquid
            eum, necessitatibus natus consequatur provident iste nulla quo harum
            nam modi praesentium.
          </p>
        </div>
      </div>

      <div className="mb-12">
        <h2 className="text-2xl font-semibold text-white mb-4">My Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Doloremque
          incidunt laboriosam delectus. Autem perferendis ipsam praesentium
          accusantium omnis, officiis est veniam sequi obcaecati modi, nesciunt
          architecto odio, natus doloribus dicta. Lorem ipsum dolor sit amet,
          consectetur adipisicing elit. Amet quia reiciendis ipsum dignissimos
          quaerat in velit asperiores accusamus earum tenetur dolore iste
          laborum totam, recusandae beatae quibusdam ipsam repellendus quo!
        </p>
      </div>

      <h2 className="text-2xl font-semibold text-white mb-4">Tech I use</h2>
      <ul className="flex flex-wrap gap-4 text-sm text-gray-300">
        {["React", "Tailwind CSS", "Node.js", "MongoDB"].map((tech) => (
          <li key={tech} className="bg-gray-700 px-3 py-1 rounded-md">
            {tech}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default AboutPage;
