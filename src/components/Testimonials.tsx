import { useEffect, useState } from 'react';
import { Star } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { sanitizeHTML } from '../utils/security';

interface Testimonial {
  id: number;
  name: string;
  text: string;
  rating: number;
  verified: boolean;
}

export default function Testimonials() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([
    {
      id: 1,
      name: "Sarah M.",
      text: "These guides completely transformed my approach to relationships. I feel more confident and valued than ever before.",
      rating: 5,
      verified: true
    },
    {
      id: 2,
      name: "Emma L.",
      text: "The insights on boundaries were exactly what I needed. My relationships have become healthier and more fulfilling.",
      rating: 5,
      verified: true
    },
    {
      id: 3,
      name: "Jessica R.",
      text: "I can't recommend these ebooks enough! They're practical, empowering, and beautifully written.",
      rating: 5,
      verified: true
    }
  ]);

  useEffect(() => {
    checkAndSaveCustomer();
  }, []);

  const checkAndSaveCustomer = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    
    if (user) {
      // FIXED: Using parameterized query through Supabase (automatically handles SQL injection)
      const { data: existingCustomer } = await supabase
        .from('customers')
        .select('id')
        .eq('email', user.email) // This is safe - Supabase handles parameterization
        .single();

      if (!existingCustomer) {
        await supabase
          .from('customers')
          .insert([
            {
              email: user.email,
              name: user.user_metadata?.full_name || 'Anonymous',
              created_at: new Date().toISOString()
            }
          ]);
      }
    }
  };

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={`w-5 h-5 ${
          i < rating ? 'fill-amber-400 text-amber-400' : 'text-gray-300'
        }`}
      />
    ));
  };

  return (
    <section className="py-20 bg-gradient-to-br from-pink-50 via-white to-rose-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Loved by Women Worldwide
          </h2>
          <p className="text-xl text-gray-600">
            Join thousands of women who have transformed their relationships
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                {renderStars(testimonial.rating)}
              </div>
              <p className="text-gray-700 mb-6 italic">
                "{sanitizeHTML(testimonial.text)}"
              </p>
              <div className="flex items-center justify-between">
                <span className="font-semibold text-gray-900">
                  {sanitizeHTML(testimonial.name)}
                </span>
                {testimonial.verified && (
                  <span className="text-xs bg-green-100 text-green-700 px-3 py-1 rounded-full font-medium">
                    Verified Purchase
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white px-6 py-3 rounded-full">
            <Star className="w-5 h-5 fill-white" />
            <span className="font-semibold">4.9/5 Average Rating</span>
            <span className="text-pink-100">from 1,247 reviews</span>
          </div>
        </div>
      </div>
    </section>
  );
}