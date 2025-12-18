const members = [
  { name: "John Smith", role: "CEO & Founder" },
  { name: "Jane Doe", role: "Director of Operations" },
  { name: "Michael Brown", role: "SEO Specialist" },
  { name: "Sarah Kim", role: "Content Creator" },
];

const Team = () => {
  return (
    <section className="max-w-7xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-bold mb-10">Team</h2>

      <div className="grid md:grid-cols-4 gap-6">
        {members.map((member, index) => (
          <div
            key={index}
            className="border rounded-xl p-6 text-center"
          >
            <div className="w-20 h-20 mx-auto bg-gray-200 rounded-full mb-4"></div>
            <h3 className="font-semibold">{member.name}</h3>
            <p className="text-sm text-gray-600">{member.role}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Team;
