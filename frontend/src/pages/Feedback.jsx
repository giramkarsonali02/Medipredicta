import React, { useState } from 'react';
import { Star, MessageSquareQuote, CheckCircle2 } from 'lucide-react';

const mockFeedback = [
    { name: 'Kristin Watson', rating: 5, date: '2 days ago', dept: 'Cardiology', comment: 'Dr. Jenkins was extremely thorough and took the time to explain everything. The new portal makes managing appointments a breeze!' },
    { name: 'Cody Fisher', rating: 4, date: '1 week ago', dept: 'Pediatrics', comment: 'Great facility and friendly staff. Wait times were a bit longer than expected, but the care was excellent.' },
    { name: 'Esther Howard', rating: 5, date: '2 weeks ago', dept: 'Neurology', comment: 'Medipredicta AI actually flagged a potential issue before my symptoms worsened. Life-saving technology paired with amazing doctors.' },
    { name: 'Wade Warren', rating: 3, date: '3 weeks ago', dept: 'Orthopedics', comment: 'The doctor was good, but the registration process took too long. Hope they digitize it fully.' },
];

const Feedback = () => {
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => {
            setSubmitted(false);
            setRating(0);
        }, 3000); // reset after 3s
    };

    return (
        <div className="flex flex-col lg:flex-row gap-6">
            {/* Feedback Form */}
            <div className="w-full lg:w-1/3 space-y-6">
                <div>
                    <h1 className="text-2xl font-bold text-gray-800">Feedback</h1>
                    <p className="text-sm text-gray-500">We value your opinion to improve our services.</p>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden transition-all duration-500">
                    {submitted ? (
                        <div className="h-full min-h-[300px] flex flex-col items-center justify-center text-center animate-in zoom-in duration-500">
                            <CheckCircle2 className="w-16 h-16 text-green-500 mb-4" />
                            <h3 className="text-xl font-bold text-gray-800 mb-2">Thank you!</h3>
                            <p className="text-sm text-gray-500">Your feedback has been submitted successfully and will help us improve.</p>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-5 animate-in fade-in duration-500">
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Rate your experience</label>
                                <div className="flex gap-2">
                                    {[1, 2, 3, 4, 5].map((star) => (
                                        <Star 
                                            key={star}
                                            className={`w-8 h-8 cursor-pointer transition-all ${star <= (hoverRating || rating) ? 'fill-yellow-400 text-yellow-400 scale-110 drop-shadow-sm' : 'text-gray-300 hover:scale-110'}`}
                                            onMouseEnter={() => setHoverRating(star)}
                                            onMouseLeave={() => setHoverRating(0)}
                                            onClick={() => setRating(star)}
                                        />
                                    ))}
                                </div>
                            </div>
                            
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Department Visited</label>
                                <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all text-sm">
                                    <option>Select Department</option>
                                    <option>Cardiology</option>
                                    <option>Neurology</option>
                                    <option>Orthopedics</option>
                                    <option>Pediatrics</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-2">Your Comments</label>
                                <textarea 
                                    rows="4" 
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[--color-primary] transition-all text-sm"
                                    placeholder="Tell us about your experience..."
                                    required
                                ></textarea>
                            </div>

                            <button 
                                type="submit"
                                disabled={rating === 0}
                                className={`w-full py-3 rounded-xl font-medium transition-all ${rating > 0 ? 'bg-[--color-primary] text-white shadow-lg hover:bg-blue-900 shadow-blue-900/20' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
                            >
                                Submit Feedback
                            </button>
                        </form>
                    )}
                </div>
            </div>

            {/* Testimonials / Analytics View */}
            <div className="flex-1 bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <div className="flex justify-between items-center mb-6">
                    <h3 className="font-bold text-gray-800">Recent Patient Feedback</h3>
                    <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1.5 rounded-lg border border-yellow-100">
                        <span className="font-bold text-yellow-700">4.8</span>
                        <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                        <span className="text-xs text-yellow-600 ml-1">Average</span>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {mockFeedback.map((fb, idx) => (
                        <div key={idx} className="p-5 rounded-xl border border-gray-100 bg-gray-50/50 hover:bg-white hover:shadow-md transition-all group">
                            <div className="flex justify-between items-start mb-3">
                                <div>
                                    <h4 className="font-bold text-gray-800">{fb.name}</h4>
                                    <p className="text-xs text-[--color-primary] font-medium">{fb.dept}</p>
                                </div>
                                <div className="text-right">
                                    <div className="flex gap-0.5">
                                        {[...Array(5)].map((_, i) => (
                                            <Star key={i} className={`w-3.5 h-3.5 ${i < fb.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`} />
                                        ))}
                                    </div>
                                    <span className="text-[10px] text-gray-400">{fb.date}</span>
                                </div>
                            </div>
                            <div className="relative">
                                <MessageSquareQuote className="absolute top-0 left-0 w-8 h-8 text-gray-200 -z-10 -translate-x-2 -translate-y-2 group-hover:text-blue-50 transition-colors" />
                                <p className="text-sm text-gray-600 relative z-10 leading-relaxed italic border-l-2 border-[--color-secondary] pl-3">
                                    "{fb.comment}"
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Feedback;
