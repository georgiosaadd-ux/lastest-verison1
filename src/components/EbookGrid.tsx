import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, ShoppingCart, Eye } from 'lucide-react';
import { sanitizeHTML } from '../utils/security';

interface Review {
  name: string;
  rating: number;
  text: string;
  date: string;
}

export interface Ebook {
  id: number;
  title: string;
  shortDescription: string;
  fullDescription: string;
  price: number;
  image: string;
  category: string;
  rating: number;
  reviewCount: number;
  bestseller?: boolean;
  previewUrl?: string;
  reviews: Review[];
}

interface EbookGridProps {
  onAddToCart: (ebook: Ebook) => void;
  selectedCategory: string;
}

const ebooks: Ebook[] = [
  {
    id: 1,
    title: "The Art of Feminine Magnetism",
    shortDescription: "Unlock your natural charisma and attract genuine connections",
    fullDescription: "Discover the timeless principles of feminine magnetism that have captivated hearts throughout history. Learn to embody grace, confidence, and authentic charm that naturally draws others to you. This comprehensive guide covers everything from body language and communication to inner radiance and self-worth.",
    price: 29.99,
    image: "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=800",
    category: "Self-Love",
    rating: 4.8,
    reviewCount: 342,
    bestseller: true,
    reviews: [
      { name: "Sarah M.", rating: 5, text: "Life-changing! I feel more confident than ever.", date: "2024-01-15" },
      { name: "Emma L.", rating: 5, text: "The perfect guide to understanding feminine energy.", date: "2024-01-10" }
    ]
  },
  {
    id: 2,
    title: "Boundaries & Self-Worth",
    shortDescription: "Master the art of setting healthy boundaries in relationships",
    fullDescription: "Learn to establish and maintain healthy boundaries without guilt. Understand the psychology behind boundary-setting and discover practical strategies to communicate your needs effectively. Transform your relationships by honoring your self-worth.",
    price: 24.99,
    image: "https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&q=80&w=800",
    category: "Self-Love",
    rating: 4.9,
    reviewCount: 428,
    bestseller: true,
    reviews: [
      { name: "Jessica R.", rating: 5, text: "Finally learned to say no without feeling guilty!", date: "2024-01-20" },
      { name: "Maria K.", rating: 5, text: "Essential reading for anyone in relationships.", date: "2024-01-18" }
    ]
  },
  {
    id: 3,
    title: "The Modern Dating Blueprint",
    shortDescription: "Navigate modern dating with confidence and clarity",
    fullDescription: "A comprehensive guide to modern dating that cuts through the confusion. Learn to recognize red flags, build genuine connections, and attract the right partner. Includes strategies for online dating, first dates, and building lasting relationships.",
    price: 27.99,
    image: "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&q=80&w=800",
    category: "Dating",
    rating: 4.7,
    reviewCount: 256,
    reviews: [
      { name: "Amanda T.", rating: 5, text: "Changed my entire approach to dating!", date: "2024-01-22" },
      { name: "Lisa B.", rating: 4, text: "Practical advice that actually works.", date: "2024-01-19" }
    ]
  },
  {
    id: 4,
    title: "Communication Mastery",
    shortDescription: "Express yourself with clarity and emotional intelligence",
    fullDescription: "Master the art of effective communication in all your relationships. Learn active listening techniques, non-violent communication, and how to express your needs without creating conflict. Build deeper connections through authentic dialogue.",
    price: 22.99,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=800",
    category: "Communication",
    rating: 4.8,
    reviewCount: 389,
    reviews: [
      { name: "Rachel P.", rating: 5, text: "My relationship has never been better!", date: "2024-01-21" },
      { name: "Sophie W.", rating: 5, text: "These techniques work in all areas of life.", date: "2024-01-17" }
    ]
  },
  {
    id: 5,
    title: "Healing Your Heart",
    shortDescription: "Transform past heartbreak into wisdom and strength",
    fullDescription: "A compassionate guide to healing from heartbreak and past relationship trauma. Learn to process your emotions healthily, rebuild your self-esteem, and open your heart to love again. Includes journaling prompts and healing exercises.",
    price: 25.99,
    image: "https://images.unsplash.com/photo-1529539795054-3c162aab037a?auto=format&fit=crop&q=80&w=800",
    category: "Healing",
    rating: 4.9,
    reviewCount: 512,
    bestseller: true,
    reviews: [
      { name: "Michelle D.", rating: 5, text: "Helped me move forward after a difficult breakup.", date: "2024-01-23" },
      { name: "Hannah S.", rating: 5, text: "Beautifully written and deeply healing.", date: "2024-01-16" }
    ]
  },
  {
    id: 6,
    title: "The Confident Woman's Guide",
    shortDescription: "Build unshakeable confidence from within",
    fullDescription: "Develop authentic confidence that comes from self-knowledge and self-acceptance. Learn to overcome imposter syndrome, silence your inner critic, and step into your power. Practical exercises help you build confidence daily.",
    price: 26.99,
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&q=80&w=800",
    category: "Self-Love",
    rating: 4.7,
    reviewCount: 298,
    reviews: [
      { name: "Jennifer L.", rating: 5, text: "My confidence has soared since reading this!", date: "2024-01-24" },
      { name: "Olivia M.", rating: 4, text: "Great practical exercises.", date: "2024-01-14" }
    ]
  }
];

export default function EbookGrid({ onAddToCart, selectedCategory }: EbookGridProps) {
  const [selectedEbook, setSelectedEbook] = useState<Ebook | null>(null);
  const [filteredEbooks, setFilteredEbooks] = useState<Ebook[]>(ebooks);

  useEffect(() => {
    if (selectedCategory === 'All') {
      setFilteredEbooks(ebooks);
    } else {
      setFilteredEbooks(ebooks.filter(ebook => ebook.category === selectedCategory));
    }
  }, [selectedCategory]);

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${
          i < Math.floor(rating)
            ? 'fill-amber-400 text-amber-400'
            : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredEbooks.map((ebook) => (
          <motion.div
            key={ebook.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col"
          >
            <div className="relative h-64 overflow-hidden group">
              <img
                src={ebook.image}
                alt={ebook.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {ebook.bestseller && (
                <div className="absolute top-4 right-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                  Bestseller
                </div>
              )}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                <button
                  onClick={() => setSelectedEbook(ebook)}
                  className="bg-white text-gray-900 px-6 py-3 rounded-full font-semibold transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 flex items-center gap-2"
                >
                  <Eye className="w-5 h-5" />
                  Quick View
                </button>
              </div>
            </div>
            
            <div className="p-6 flex-1 flex flex-col">
              <div className="flex items-center gap-2 mb-2">
                <div className="flex items-center">
                  {renderStars(ebook.rating)}
                </div>
                <span className="text-sm text-gray-600">
                  {ebook.rating} ({ebook.reviewCount} reviews)
                </span>
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{ebook.title}</h3>
              <p className="text-gray-600 mb-4 flex-1">{ebook.shortDescription}</p>
              
              <div className="flex items-center justify-between mt-auto">
                <span className="text-2xl font-bold text-rose-600">${ebook.price}</span>
                <button
                  onClick={() => onAddToCart(ebook)}
                  className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-2"
                >
                  <ShoppingCart className="w-5 h-5" />
                  Add to Cart
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedEbook && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedEbook(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <img
                  src={selectedEbook.image}
                  alt={selectedEbook.title}
                  className="w-full h-72 object-cover"
                />
                <button
                  onClick={() => setSelectedEbook(null)}
                  className="absolute top-4 right-4 bg-white rounded-full p-2 hover:bg-gray-100 transition-colors"
                >
                  <X className="w-6 h-6" />
                </button>
                {selectedEbook.bestseller && (
                  <div className="absolute top-4 left-4 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-4 py-2 rounded-full font-semibold">
                    Bestseller
                  </div>
                )}
              </div>
              
              <div className="p-8">
                <div className="flex items-center gap-2 mb-4">
                  <div className="flex items-center">
                    {renderStars(selectedEbook.rating)}
                  </div>
                  <span className="text-sm text-gray-600">
                    {selectedEbook.rating} ({selectedEbook.reviewCount} reviews)
                  </span>
                </div>
                
                <h2 className="text-3xl font-bold text-gray-900 mb-4">{selectedEbook.title}</h2>
                <p className="text-gray-700 text-lg mb-6">{selectedEbook.fullDescription}</p>
                
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">What Readers Say</h3>
                  <div className="space-y-4">
                    {selectedEbook.reviews.map((review, index) => (
                      <div key={index} className="border-b border-gray-200 last:border-0 pb-4 last:pb-0">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-semibold text-gray-900">{sanitizeHTML(review.name)}</span>
                          <div className="flex items-center">
                            {renderStars(review.rating)}
                          </div>
                        </div>
                        <blockquote className="text-gray-800 text-sm mb-2">
                          "{sanitizeHTML(review.text)}"
                        </blockquote>
                        <span className="text-xs text-gray-500">{review.date}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-bold text-rose-600">${selectedEbook.price}</span>
                  <button
                    onClick={() => {
                      onAddToCart(selectedEbook);
                      setSelectedEbook(null);
                    }}
                    className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 flex items-center gap-2"
                  >
                    <ShoppingCart className="w-5 h-5" />
                    Add to Cart
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}