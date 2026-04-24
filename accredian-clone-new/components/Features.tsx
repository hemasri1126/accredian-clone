const features = [
  {
    title: "Industry Relevant Programs",
    desc: "Designed with industry experts for real-world skills.",
  },
  {
    title: "Flexible Learning",
    desc: "Self-paced learning with structured guidance.",
  },
  {
    title: "Recognized Certification",
    desc: "Earn certifications that matter in your career.",
  },
];

export default function Features() {
  return (
    <section className="py-16">
      <div className="max-w-6xl mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold mb-10">Our Features</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((item, index) => (
            <div
              key={index}
              className="p-6 shadow rounded-lg hover:shadow-lg transition"
            >
              <h3 className="text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}