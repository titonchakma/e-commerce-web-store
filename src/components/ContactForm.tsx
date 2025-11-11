

const ContactForm = () => {
  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow-md mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">Contact Us</h2>
      <form >
        <div className="mb-4">
          <label className="block font-medium mb-1" htmlFor="name">
            Name
          </label>
          <input
            className="w-full border px-3 py-2 rounded"
            type="text"
            id="name"
            name="name"
            value={''}
            required
          />
        </div>

        <div className="mb-4">
          <label className="block font-medium mb-1" htmlFor="email">
            Email
          </label>
          <input
            className="w-full border px-3 py-2 rounded"
            type="email"
            id="email"
            name="email"
            
            required
          />
        </div>

        <div className="mb-4">
          <label className="block font-medium mb-1" htmlFor="message">
            Message
          </label>
          <textarea
            className="w-full border px-3 py-2 rounded"
            id="message"
            name="message"
            rows={4}
            
            required
          ></textarea>
        </div>

        <button
          type="submit"
          className="bg-indigo-600 text-white px-4 py-2 rounded hover:bg-indigo-700"
        >
          Send Message
        </button>
      </form>
      </div>
  )
}

export default ContactForm