export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Nav */}
      <nav className="border-b border-[#21262d] px-6 py-4 flex items-center justify-between max-w-6xl mx-auto">
        <span className="text-[#58a6ff] font-bold text-xl tracking-tight">ScanVault</span>
        <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-semibold px-4 py-2 rounded-lg text-sm hover:bg-[#79b8ff] transition-colors">
          Get Access
        </a>
      </nav>

      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 py-24 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-medium px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          3D Asset Marketplace
        </span>
        <h1 className="text-5xl font-extrabold text-white leading-tight mb-6">
          Professional 3D Scans of<br />
          <span className="text-[#58a6ff]">World Landmarks</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Instantly download photorealistic 3D scans of historical sites, iconic buildings, and landmarks. Ready for VR, AR, game engines, and architectural visualization.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href={checkoutUrl} className="bg-[#58a6ff] text-[#0d1117] font-bold px-8 py-4 rounded-xl text-lg hover:bg-[#79b8ff] transition-colors">
            Start Browsing — $99/mo
          </a>
          <a href="#faq" className="border border-[#30363d] text-[#c9d1d9] font-semibold px-8 py-4 rounded-xl text-lg hover:border-[#58a6ff] hover:text-[#58a6ff] transition-colors">
            Learn More
          </a>
        </div>
        <div className="mt-16 grid grid-cols-3 gap-8 max-w-lg mx-auto text-center">
          <div>
            <p className="text-3xl font-bold text-white">500+</p>
            <p className="text-sm text-[#8b949e] mt-1">3D Scans</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">60+</p>
            <p className="text-sm text-[#8b949e] mt-1">Countries</p>
          </div>
          <div>
            <p className="text-3xl font-bold text-white">4K</p>
            <p className="text-sm text-[#8b949e] mt-1">Resolution</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-10">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8 text-center relative overflow-hidden">
          <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#58a6ff] to-[#79b8ff]"></div>
          <span className="inline-block bg-[#58a6ff] text-[#0d1117] text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-widest">Pro Access</span>
          <div className="mb-2">
            <span className="text-5xl font-extrabold text-white">$99</span>
            <span className="text-[#8b949e] ml-1">/month</span>
          </div>
          <p className="text-[#8b949e] mb-8 text-sm">Full library access. Cancel anytime.</p>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited downloads from 500+ scans",
              "New scans added weekly",
              "Commercial license included",
              "FBX, OBJ, GLTF formats",
              "4K texture maps",
              "Priority support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3 text-sm">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{f}</span>
              </li>
            ))}
          </ul>
          <a href={checkoutUrl} className="block w-full bg-[#58a6ff] text-[#0d1117] font-bold py-4 rounded-xl text-lg hover:bg-[#79b8ff] transition-colors">
            Get Pro Access
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="max-w-2xl mx-auto px-6 py-16">
        <h2 className="text-3xl font-bold text-white text-center mb-10">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What file formats are included?</h3>
            <p className="text-[#8b949e] text-sm">Every scan is available in FBX, OBJ, and GLTF formats with 4K PBR texture maps, ready to import into Unreal Engine, Unity, Blender, or any major 3D tool.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I use these scans commercially?</h3>
            <p className="text-[#8b949e] text-sm">Yes. Your Pro subscription includes a full commercial license for games, VR/AR experiences, architectural visualizations, films, and educational content.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How do I access downloads after subscribing?</h3>
            <p className="text-[#8b949e] text-sm">After checkout you receive instant access to your member dashboard where you can browse, preview, and download any scan in the library immediately.</p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#21262d] py-8 text-center text-[#8b949e] text-sm">
        <p>© {new Date().getFullYear()} ScanVault. All rights reserved.</p>
      </footer>
    </main>
  );
}
