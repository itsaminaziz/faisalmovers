import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';

const blogs = [
  {
    title: 'Top 10 Scenic Road Trips in Pakistan',
    excerpt: 'Discover the breathtaking beauty of Pakistan through these unforgettable road journeys...',
    image: 'https://images.unsplash.com/photo-1474480209258-b1e4d9ac25f006bcb?w=800&auto=format&fit=crop',
    author: 'Faisal Movers Team',
    date: 'May 15, 2026',
    category: 'Travel',
    readTime: '8 min read',
  },
  {
    title: 'How to Book Your Bus Ticket Online: A Complete Guide',
    excerpt: 'Learn how to use our online booking system to reserve your seat in just a few clicks...',
    image: 'https://images.unsplash.com/photo-1569050267377-a9bc1d5f916d7d1c1?w=800&auto=format&fit=crop',
    author: 'Admin',
    date: 'May 10, 2026',
    category: 'Guide',
    readTime: '5 min read',
  },
  {
    title: 'Safety First: Our Commitment to Secure Travel',
    excerpt: 'Learn about the rigorous safety protocols that make Faisal Movers Pakistan\'s most trusted bus service...',
    image: 'https://images.unsplash.com/photo-1516822982484-d2235882d2b02f0b5?w=800&auto=format&fit=crop',
    author: 'Safety Team',
    date: 'May 5, 2026',
    category: 'Safety',
    readTime: '6 min read',
  },
  {
    title: 'Exploring Lahore: The Cultural Heart of Pakistan',
    excerpt: 'From ancient forts to vibrant bazaars, discover the timeless charm of Lahore with our travel guide...',
    image: 'https://images.unsplash.com/photo-1580418827493-f2b92d8d1bc1?w=800&auto=format&fit=crop',
    author: 'Travel Desk',
    date: 'April 28, 2026',
    category: 'Destinations',
    readTime: '10 min read',
  },
  {
    title: 'The Future of Public Transportation in Pakistan',
    excerpt: 'How luxury bus services are transforming intercity travel and connecting the nation...',
    image: 'https://images.unsplash.com/photo-1556155092-490a1ba16284?w=800&auto=format&fit=crop',
    author: 'Industry Insights',
    date: 'April 20, 2026',
    category: 'Industry',
    readTime: '7 min read',
  },
  {
    title: 'Eco-Friendly Travel: Our Green Initiative',
    excerpt: 'Learn how Faisal Movers is reducing its carbon footprint while delivering premium service...',
    image: 'https://images.unsplash.com/photo-1519491040072-d9a9cb7671d4?w=800&auto=format&fit=crop',
    author: 'Sustainability',
    date: 'April 12, 2026',
    category: 'Environment',
    readTime: '5 min read',
  },
];

const categories = ['All', 'Travel', 'Guide', 'Safety', 'Destinations', 'Industry', 'Environment'];

const Blogs: React.FC = () => {
  const [activeCategory, setActiveCategory] = React.useState('All');

  const filtered = activeCategory === 'All' ? blogs : blogs.filter((b) => b.category === activeCategory);

  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-black text-gold mb-3">BLOGS & ARTICLES</h1>
          <div className="w-24 h-1 gold-gradient mx-auto rounded-full" />
          <p className="text-gray-400 mt-4">Travel insights, guides and stories from the road</p>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-bold transition ${
                activeCategory === cat
                  ? 'gold-gradient text-black shadow-lg'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Featured Post */}
        {filtered.length > 0 && (
          <div className="card-elevated rounded-2xl overflow-hidden mb-10 grid grid-cols-1 md:grid-cols-2">
            <div className="relative h-64 md:h-auto">
              <img src={filtered[0].image} alt="" className="w-full h-full object-cover" />
              <div className="absolute top-4 left-4 gold-gradient text-black px-4 py-1 rounded-full text-xs font-black">
                FEATURED
              </div>
            </div>
            <div className="p-8 flex flex-col justify-center">
              <div className="text-gold text-sm font-bold mb-2">{filtered[0].category} • {filtered[0].readTime}</div>
              <h2 className="text-3xl font-black text-gold mb-3">{filtered[0].title}</h2>
              <p className="text-gray-300 mb-5 leading-relaxed">{filtered[0].excerpt}</p>
              <div className="flex justify-between items-center text-sm text-gray-400">
                <span>By {filtered[0].author} • {filtered[0].date}</span>
                <button className="btn-gold px-5 py-2 rounded-full text-sm font-bold">Read More →</button>
              </div>
            </div>
          </div>
        )}

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.slice(1).map((blog, i) => (
            <article key={i} className="card-elevated rounded-2xl overflow-hidden group hover:border-yellow-700 transition">
              <div className="relative h-48 overflow-hidden">
                <img
                  src={blog.image}
                  alt=""
                  className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                />
                <div className="absolute top-3 left-3 bg-black/70 text-gold px-3 py-1 rounded-full text-xs font-bold">
                  {blog.category}
                </div>
              </div>
              <div className="p-6">
                <div className="text-xs text-gray-400 mb-2 flex justify-between">
                  <span>{blog.date}</span>
                  <span>{blog.readTime}</span>
                </div>
                <h3 className="text-gold font-bold text-lg mb-3 group-hover:text-yellow-400 transition">
                  {blog.title}
                </h3>
                <p className="text-gray-400 text-sm mb-4 line-clamp-2">{blog.excerpt}</p>
                <div className="flex justify-between items-center pt-3 border-t border-gray-800">
                  <span className="text-xs text-gray-400">By {blog.author}</span>
                  <button className="text-gold text-sm font-bold hover:text-yellow-400">Read →</button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-16 gold-gradient rounded-2xl p-10 md:p-12 text-black text-center">
          <div className="text-6xl mb-4"><FontAwesomeIcon icon={faEnvelope} /></div>
          <h2 className="text-3xl md:text-4xl font-black mb-3">SUBSCRIBE TO OUR NEWSLETTER</h2>
          <p className="text-lg font-semibold mb-6 max-w-xl mx-auto">
            Get the latest travel tips, special offers and blog articles delivered to your inbox.
          </p>
          <div className="flex flex-wrap gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 bg-white/80 text-black placeholder-gray-600 font-semibold"
            />
            <button className="bg-black text-gold px-8 py-3 rounded-lg font-bold hover:bg-gray-900 transition">
              Subscribe
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blogs;
