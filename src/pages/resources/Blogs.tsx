export const Blogs = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Blogs
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Stay updated with the latest insights, tips, and best practices in email verification and deliverability
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map((item) => (
            <div key={item} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow">
              <div className="h-48 bg-gradient-to-br from-blue-500 to-purple-600"></div>
              <div className="p-6">
                <div className="text-sm text-gray-500 mb-2">March {item}, 2024</div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">
                  Blog Post Title {item}
                </h3>
                <p className="text-gray-600 mb-4">
                  Discover the latest trends and best practices in email verification and deliverability.
                </p>
                <a href="#" className="text-blue-600 font-semibold hover:text-blue-700">
                  Read More →
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
