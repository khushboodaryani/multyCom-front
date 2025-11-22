import { useState } from "react";
import {
  Send,
  User,
  Building2,
  Mail,
  Phone,
  MessageSquare,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";

function App() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    gender: "",
    age: "",
    email: "",
    contactNumber: "",
    query: "",
    disposition: "",
  });

  const [message, setMessage] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [focusedField, setFocusedField] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async () => {
    setMessage("");
    setIsSubmitting(true);

    try {
      const res = await fetch("https://multycom.onrender.com/api/enquiries", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.ok || res.ok) {
        setMessage("success");
        setFormData({
          name: "",
          company: "",
          gender: "",
          age: "",
          email: "",
          contactNumber: "",
          query: "",
          disposition: "",
        });
      } else {
        setMessage("error");
      }
    } catch (err) {
      console.log(err);
      setMessage("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 p-4 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
      <div
        className="absolute bottom-0 right-0 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>

      <div className="w-full max-w-2xl relative">
        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-8 md:p-12 border border-white/20">
          <div className="text-center mb-10">
            <div className="inline-block p-3 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-2xl mb-4 shadow-lg">
              <MessageSquare className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-slate-800 to-slate-600 bg-clip-text text-transparent mb-2">
              Get In Touch
            </h1>
            <p className="text-slate-500 text-sm">
              We'd love to hear from you. Fill out the form below.
            </p>
          </div>

          <div onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative group">
                <label className="block text-sm font-medium text-slate-700 mb-2 ml-1">
                  Full Name
                </label>
                <div className="relative">
                  <User
                    className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                      focusedField === "name"
                        ? "text-blue-500"
                        : "text-slate-400"
                    }`}
                  />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all bg-white/50 backdrop-blur-sm"
                    onChange={handleChange}
                    onFocus={() => setFocusedField("name")}
                    onBlur={() => setFocusedField("")}
                    required
                  />
                </div>
              </div>

              <div className="relative group">
                <label className="block text-sm font-medium text-slate-700 mb-2 ml-1">
                  Company
                </label>
                <div className="relative">
                  <Building2
                    className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                      focusedField === "company"
                        ? "text-blue-500"
                        : "text-slate-400"
                    }`}
                  />
                  <input
                    type="text"
                    name="company"
                    value={formData.company}
                    placeholder="Acme Inc."
                    className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all bg-white/50 backdrop-blur-sm"
                    onChange={handleChange}
                    onFocus={() => setFocusedField("company")}
                    onBlur={() => setFocusedField("")}
                  />
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 mb-2 ml-1">
                  Gender
                </label>
                <select
                  name="gender"
                  value={formData.gender}
                  className="w-full px-4 py-3.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all bg-white/50 backdrop-blur-sm appearance-none cursor-pointer"
                  onChange={handleChange}
                  onFocus={() => setFocusedField("gender")}
                  onBlur={() => setFocusedField("")}
                >
                  <option value="">Select Gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                  <option value="Prefer not to say">Prefer not to say</option>
                </select>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 mb-2 ml-1">
                  Age
                </label>
                <input
                  type="number"
                  name="age"
                  value={formData.age}
                  placeholder="25"
                  className="w-full px-4 py-3.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all bg-white/50 backdrop-blur-sm"
                  onChange={handleChange}
                  onFocus={() => setFocusedField("age")}
                  onBlur={() => setFocusedField("")}
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 mb-2 ml-1">
                  Email Address
                </label>
                <div className="relative">
                  <Mail
                    className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                      focusedField === "email"
                        ? "text-blue-500"
                        : "text-slate-400"
                    }`}
                  />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    placeholder="john@example.com"
                    className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all bg-white/50 backdrop-blur-sm"
                    onChange={handleChange}
                    onFocus={() => setFocusedField("email")}
                    onBlur={() => setFocusedField("")}
                    required
                  />
                </div>
              </div>

              <div className="relative">
                <label className="block text-sm font-medium text-slate-700 mb-2 ml-1">
                  Contact Number
                </label>
                <div className="relative">
                  <Phone
                    className={`absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 transition-colors ${
                      focusedField === "contactNumber"
                        ? "text-blue-500"
                        : "text-slate-400"
                    }`}
                  />
                  <input
                    type="tel"
                    name="contactNumber"
                    value={formData.contactNumber}
                    placeholder="+1 (555) 000-0000"
                    className="w-full pl-12 pr-4 py-3.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all bg-white/50 backdrop-blur-sm"
                    onChange={handleChange}
                    onFocus={() => setFocusedField("contactNumber")}
                    onBlur={() => setFocusedField("")}
                  />
                </div>
              </div>
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-slate-700 mb-2 ml-1">
                Your Message
              </label>
              <textarea
                name="query"
                value={formData.query}
                placeholder="Tell us how we can help you..."
                rows="4"
                className="w-full px-4 py-3.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all bg-white/50 backdrop-blur-sm resize-none"
                onChange={handleChange}
                onFocus={() => setFocusedField("query")}
                onBlur={() => setFocusedField("")}
                required
              />
            </div>

            <div className="relative">
              <label className="block text-sm font-medium text-slate-700 mb-2 ml-1">
                Inquiry Type
              </label>
              <select
                name="disposition"
                value={formData.disposition}
                className="w-full px-4 py-3.5 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500 transition-all bg-white/50 backdrop-blur-sm appearance-none cursor-pointer"
                onChange={handleChange}
                onFocus={() => setFocusedField("disposition")}
                onBlur={() => setFocusedField("")}
                required
              >
                <option value="">Select Type</option>
                <option value="Customer Support">Customer Support</option>
                <option value="Consultant Support">Consultant Support</option>
                <option value="B2B Lead">B2B Lead</option>
                <option value="New Lead">New Lead</option>
                <option value="General Enquiry">General Enquiry</option>
                <option value="Testing Request">Testing Request</option>
              </select>
            </div>

            <button
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="w-full flex items-center justify-center bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-4 rounded-xl hover:from-blue-700 hover:to-indigo-700 transition-all duration-300 font-semibold shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed group"
            >
              {isSubmitting ? (
                <>
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin mr-3"></div>
                  Submitting...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2 group-hover:translate-x-1 transition-transform" />
                  Send Message
                </>
              )}
            </button>

            {message && (
              <div
                className={`flex items-center justify-center gap-2 p-4 rounded-xl ${
                  message === "success"
                    ? "bg-green-50 text-green-700 border border-green-200"
                    : "bg-red-50 text-red-700 border border-red-200"
                } animate-in fade-in slide-in-from-top-2 duration-300`}
              >
                {message === "success" ? (
                  <>
                    <CheckCircle2 className="w-5 h-5" />
                    <span className="font-medium">
                      Message sent successfully!
                    </span>
                  </>
                ) : (
                  <>
                    <AlertCircle className="w-5 h-5" />
                    <span className="font-medium">
                      Failed to send message. Please try again.
                    </span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
