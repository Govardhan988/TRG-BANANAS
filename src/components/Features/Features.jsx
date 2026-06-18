function Features() {
  return (
    <section className="max-w-7xl mx-auto px-4 -mt-10 relative z-10">
      <div className="bg-white rounded-3xl shadow-xl p-8 grid md:grid-cols-4 gap-6">

        <div className="text-center">
          <h3 className="font-bold text-green-700 text-lg">
            Same Day Delivery
          </h3>
          <p className="text-gray-600 text-sm mt-2">
            Fast delivery across Nellore district.
          </p>
        </div>

        <div className="text-center">
          <h3 className="font-bold text-green-700 text-lg">
            Farm Fresh
          </h3>
          <p className="text-gray-600 text-sm mt-2">
            Directly sourced from trusted farms.
          </p>
        </div>

        <div className="text-center">
          <h3 className="font-bold text-green-700 text-lg">
            Safe Packaging
          </h3>
          <p className="text-gray-600 text-sm mt-2">
            Hygienic and secure packaging.
          </p>
        </div>

        <div className="text-center">
          <h3 className="font-bold text-green-700 text-lg">
            Secure Payment
          </h3>
          <p className="text-gray-600 text-sm mt-2">
            UPI, Cards and Cash on Delivery.
          </p>
        </div>

      </div>
    </section>
  );
}

export default Features;