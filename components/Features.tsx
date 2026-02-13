export default function Features() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-5xl mx-auto grid grid-cols-3 gap-8">
        <div>
          <h3 className="font-semibold text-lg">Experimentation</h3>
          <p>Run A/B tests and optimize landing pages.</p>
        </div>

        <div>
          <h3 className="font-semibold text-lg">Analytics</h3>
          <p>Track performance metrics in real time.</p>
        </div>

        <div>
          <h3 className="font-semibold text-lg">Automation</h3>
          <p>AI-driven campaign optimization.</p>
        </div>
      </div>
    </section>
  );
}
