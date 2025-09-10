import React from 'react';

// Data for the dashboard cards
const cards = [
  {
    title: "Real-Time Performance Metrics",
    imgSrc: "https://www.slideteam.net/wp/wp-content/uploads/2024/01/Real-time-analytics-dashboard-for-measuring-sales-performance-1.png",
    alt: "Graph showing workforce key performance indicators",
    desc: "Visualize live KPIs: task completion rates, punctuality, idle times, customer satisfaction & more. All metrics update in real-time for instant clarity."
  },
  {
    title: "Efficiency & Resource Reports",
    imgSrc: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTeuDRKA3N5WZ7AHoSW_6VJ13u34lAFBYkE9IqfYztGDQNxJ_Rysf-BuB-_BRkhY5NxmhQ&usqp=CAU",
    alt: "Efficiency report on dashboard monitor",
    desc: "Deep-dive into resource allocation, task bottlenecks, and staff optimization. Get automation suggestions to reduce costs while improving results."
  },
  {
    title: "Actionable Insights for Managers",
    imgSrc: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    alt: "Manager analyzing workforce dashboard insights",
    desc: "Receive tailored reports, smart alerts & workflow optimization advice. Proactive analytics help managers boost team performance and prevent issues."
  },
  {
    title: "Summary & Trend Analysis",
    imgSrc: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80",
    alt: "Trend lines and summary analytics charts",
    desc: "Track long-term workforce trends, visualize historical data, and forecast future resource needs with predictive analytics for strategic planning."
  }
];

// Card Component
const InfoCard = ({ title, imgSrc, alt, desc }: typeof cards[0]) => (
  <article className="group relative bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out w-full max-w-sm cursor-pointer overflow-hidden">
    <div className="p-6 flex flex-col items-center">
      <h3 className="text-xl font-bold text-gray-800 mb-4 text-center w-full border-l-4 border-blue-600 pl-3">
        {title}
      </h3>
      <img
        src={imgSrc}
        alt={alt}
        className="w-full h-40 object-cover rounded-lg shadow-md mb-4"
      />
    </div>
    {/* Description overlay that appears on hover */}
    <div className="absolute inset-0 bg-blue-600 bg-opacity-95 text-white p-6 flex items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-in-out">
      <p className="font-medium leading-relaxed">{desc}</p>
    </div>
  </article>
);


// Main Impact Dashboard Component
const ImpactDashboard: React.FC = () => {
  return (
    <div className="bg-gray-100 min-h-screen p-4 sm:p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header Section */}
        <header className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
            Impact Dashboard
          </h1>
          <p className="text-lg text-gray-600 max-w-3xl mx-auto leading-relaxed">
            See your entire organization’s progress at a glance. Our Impact Dashboard arms leaders with tailored analytics and automated recommendations for smarter resource planning and measurable results.
          </p>
        </header>

        {/* Cards Grid */}
        <main className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {cards.map((card, i) => (
            <InfoCard key={i} {...card} />
          ))}
        </main>

        {/* Footer Section with Terms & Logo */}
        <footer className="mt-16 text-center">
            <div className="bg-white border border-gray-200 rounded-lg p-6 max-w-4xl mx-auto text-sm text-gray-500">
                <b>Terms & Conditions:</b> This dashboard provides analytical insights intended for internal organizational use only. All data visualizations and KPIs are illustrative. Data accuracy and security are maintained as per organizational norms.
            </div>
             <img
                src="https://pnghdpro.com/wp-content/uploads/2024/04/Mappls-Mapmyindia-Logo-PNG.png"
                alt="Mappls Logo"
                className="w-28 mx-auto mt-8 opacity-90"
            />
        </footer>
      </div>
    </div>
  );
};

export default ImpactDashboard;
