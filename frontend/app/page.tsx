import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-100">
      {/* Navigation */}
      <nav className="flex items-center justify-between px-6 py-4 bg-white shadow-sm">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-primary-500 to-accent-purple rounded-lg"></div>
          <span className="font-bold text-lg">Primart</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login" className="text-gray-600 hover:text-primary-500">
            Sign In
          </Link>
          <Link
            href="/signup"
            className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600"
          >
            Get Started
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 py-20 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
          Learn Computer Science <br />
          <span className="bg-gradient-to-r from-primary-500 to-accent-purple bg-clip-text text-transparent">
            Through Play
          </span>
        </h1>
        <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
          Discover coding, game design, web development, and AI through hands-on projects, gamification, and real-world challenges. Perfect for ages 7-12.
        </p>
        <div className="flex gap-4 justify-center">
          <Link
            href="/signup?role=student"
            className="px-8 py-3 bg-primary-500 text-white rounded-lg font-semibold hover:bg-primary-600 transition"
          >
            Start Learning
          </Link>
          <Link
            href="/signup?role=teacher"
            className="px-8 py-3 bg-white text-primary-500 border-2 border-primary-500 rounded-lg font-semibold hover:bg-blue-50 transition"
          >
            Teach Computer Science
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section className="px-6 py-16 max-w-5xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-12">Why Primart?</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: 'Full Curriculum',
              description: 'Year 3-6 content aligned with UK computing standards',
              icon: '📚',
            },
            {
              title: 'Gamified Learning',
              description: 'XP, badges, levels, and streaks keep students engaged',
              icon: '🎮',
            },
            {
              title: 'AI Teacher',
              description: 'Smart hints and personalized feedback on every challenge',
              icon: '🤖',
            },
            {
              title: 'Safe & Secure',
              description: 'GDPR/COPPA compliant with comprehensive safeguarding',
              icon: '🔒',
            },
            {
              title: 'Teacher Tools',
              description: 'Class management, analytics, and automated grading',
              icon: '👨‍🏫',
            },
            {
              title: 'Real Projects',
              description: 'Build games, websites, apps, and learn Python',
              icon: '⚙️',
            },
          ].map((feature, i) => (
            <div key={i} className="bg-white p-6 rounded-lg shadow-sm hover:shadow-md transition">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-gray-600 text-sm">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-16 bg-primary-500 text-white text-center">
        <h2 className="text-3xl font-bold mb-4">Ready to explore?</h2>
        <p className="text-lg mb-8 opacity-90">
          Join thousands of students discovering computer science.
        </p>
        <Link
          href="/signup"
          className="inline-block px-8 py-3 bg-white text-primary-500 rounded-lg font-semibold hover:bg-gray-100 transition"
        >
          Create Free Account
        </Link>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-400 px-6 py-12">
        <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-white font-bold mb-4">Primart</h3>
            <p className="text-sm">Computer science education for the modern age.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Product</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Features</a></li>
              <li><a href="#" className="hover:text-white">Pricing</a></li>
              <li><a href="#" className="hover:text-white">Curriculum</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">About</a></li>
              <li><a href="#" className="hover:text-white">Blog</a></li>
              <li><a href="#" className="hover:text-white">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#" className="hover:text-white">Privacy</a></li>
              <li><a href="#" className="hover:text-white">Terms</a></li>
              <li><a href="#" className="hover:text-white">Safeguarding</a></li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 pt-8 text-sm text-center">
          <p>&copy; 2026 Primart. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
