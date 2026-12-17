import Container from "@/components/Container";

const reasons = [
  {
    title: "Thoughtful strategy",
    description: "We find the right direction before deciding what to build.",
  },
  {
    title: "Made for people",
    description: "We shape each experience around the people who will use it.",
  },
  {
    title: "Carefully built",
    description: "Considered design and dependable engineering work together.",
  },
  {
    title: "Growing the businesses we work with",
    description: "We keep improving what we make as your needs and goals evolve.",
  },
];

export default function WhyOjas() {
  return (
    <section className="ojas-why-ojas">
      <Container>
        <h2>Why work with Ojas?</h2>
        <div className="ojas-why-ojas-grid">
          {reasons.map((reason) => (
            <article className="ojas-why-ojas-card" key={reason.title}>
              <h3>{reason.title}</h3>
              <p>{reason.description}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
