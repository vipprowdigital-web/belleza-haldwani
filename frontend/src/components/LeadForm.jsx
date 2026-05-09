import { motion } from "framer-motion";

const MAROON = "#7d1a3a";
const CREAM = "#f5e8d8";
const ROSE = "#b06070";
const SOFT = "#fff8f3";

const inputStyle = {
  width: "100%",
  padding: "12px 16px",
  borderRadius: 12,
  border: "1.5px solid rgba(125,26,58,0.15)",
  outline: "none",
  fontSize: 13,
  color: "#3d1020",
  background: SOFT,
  fontFamily: "'Jost', sans-serif",
  transition: "border-color 0.2s",
};

const labelStyle = {
  fontSize: 11,
  letterSpacing: "1.5px",
  textTransform: "uppercase",
  color: MAROON,
  fontWeight: 500,
  marginBottom: 6,
  display: "block",
  fontFamily: "'Jost', sans-serif",
};

const Field = ({ label, children }) => (
  <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
    <label style={labelStyle}>{label}</label>
    {children}
  </div>
);

const LeadForm = () => {
  return (
    <section
      className="w-full py-20 px-4 md:px-8"
      id="contact"
      style={{ background: "#fdf5f0", fontFamily: "'Jost', sans-serif" }}
    >
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <p
          className="flex items-center justify-center gap-3 uppercase mb-3"
          style={{ color: ROSE, fontSize: 10, letterSpacing: "3.5px", fontWeight: 400 }}
        >
          <span style={{ width: 28, height: 1, background: ROSE, opacity: 0.6, display: "inline-block" }} />
          Free Counselling
          <span style={{ width: 28, height: 1, background: ROSE, opacity: 0.6, display: "inline-block" }} />
        </p>
        <h2
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: "clamp(28px, 4vw, 48px)",
            fontWeight: 300,
            color: MAROON,
            letterSpacing: "2px",
            textTransform: "uppercase",
            lineHeight: 1.15,
          }}
        >
          Want to Know Which Course
          <br />
          <em style={{ fontStyle: "italic", fontWeight: 400, color: "#5a1228" }}>
            Is Right for You?
          </em>
        </h2>
      </motion.div>

      <div className="max-w-5xl mx-auto rounded-3xl overflow-hidden flex flex-col md:flex-row"
        style={{ boxShadow: "0 24px 70px rgba(125,26,58,0.13)" }}
      >

        {/* ── LEFT PANEL ── */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          className="md:w-[38%] flex flex-col justify-between p-8 md:p-12"
          style={{ background: MAROON }}
        >
          <div>
            {/* Decorative top line */}
            <div style={{ width: 40, height: 1.5, background: CREAM, opacity: 0.4, marginBottom: 28 }} />

            <h3
              style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: "clamp(22px, 2.8vw, 36px)",
                fontWeight: 300,
                color: CREAM,
                letterSpacing: "1.5px",
                textTransform: "uppercase",
                lineHeight: 1.2,
                marginBottom: 18,
              }}
            >
              Start Your
              <br />
              <em style={{ fontStyle: "italic", fontWeight: 400 }}>Beauty Journey</em>
              <br />
              Today
            </h3>

            <p style={{ color: "rgba(245,232,216,0.75)", fontSize: 13, lineHeight: 1.85, letterSpacing: "0.3px", marginBottom: 32 }}>
              Fill in your details and our counsellor will help you choose the best course
              based on your interest, career goal, and available batches.
            </p>

            {/* Feature list */}
            <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
              {[
                { icon: "✦", text: "Expert Guidance" },
                { icon: "◈", text: "Flexible Batches" },
                { icon: "◉", text: "Career Support" },
                { icon: "✿", text: "Live Model Practice" },
              ].map((f) => (
                <div key={f.text} style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      width: 30, height: 30,
                      borderRadius: 8,
                      background: "rgba(245,232,216,0.12)",
                      border: "1px solid rgba(245,232,216,0.2)",
                      display: "flex", alignItems: "center", justifyContent: "center",
                      color: CREAM, fontSize: 13, flexShrink: 0,
                    }}
                  >
                    {f.icon}
                  </span>
                  <span style={{ color: CREAM, fontSize: 12, letterSpacing: "1.2px", textTransform: "uppercase", fontWeight: 400 }}>
                    {f.text}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Bottom stat */}
          <div
            style={{
              marginTop: 40,
              padding: "16px 20px",
              background: "rgba(245,232,216,0.1)",
              borderRadius: 14,
              border: "1px solid rgba(245,232,216,0.15)",
            }}
          >
            <p style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: 34, color: CREAM, margin: 0, lineHeight: 1 }}>
              500+
            </p>
            <p style={{ fontSize: 10, color: "rgba(245,232,216,0.65)", letterSpacing: "1.5px", textTransform: "uppercase", margin: "5px 0 0" }}>
              Students Successfully Trained
            </p>
          </div>
        </motion.div>

        {/* ── RIGHT PANEL: Form ── */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="md:w-[62%] p-8 md:p-12"
          style={{ background: "#ffffff" }}
        >
          <p style={{ fontSize: 11, letterSpacing: "3px", textTransform: "uppercase", color: ROSE, marginBottom: 20, fontWeight: 400 }}>
            Book a Free Session
          </p>

          <form style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Row 1: Name + Mobile */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Full Name">
                <input type="text" placeholder="Your full name" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = MAROON}
                  onBlur={e => e.target.style.borderColor = "rgba(125,26,58,0.15)"}
                />
              </Field>
              <Field label="Mobile Number">
                <input type="tel" placeholder="+91 00000 00000" style={inputStyle}
                  onFocus={e => e.target.style.borderColor = MAROON}
                  onBlur={e => e.target.style.borderColor = "rgba(125,26,58,0.15)"}
                />
              </Field>
            </div>

            {/* Row 2: Course + Location */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Course Interested In">
                <select style={inputStyle}
                  onFocus={e => e.target.style.borderColor = MAROON}
                  onBlur={e => e.target.style.borderColor = "rgba(125,26,58,0.15)"}
                >
                  <option value="">Select a Course</option>
                  <option>Professional Makeup Artist</option>
                  <option>Nail Art Basics</option>
                  <option>Hair Cut & Styling</option>
                  <option>Skin Care & Cosmetology</option>
                </select>
              </Field>
              <Field label="Select Location">
                <select style={inputStyle}
                  onFocus={e => e.target.style.borderColor = MAROON}
                  onBlur={e => e.target.style.borderColor = "rgba(125,26,58,0.15)"}
                >
                  <option value="">Select Location</option>
                  <option value="haldwani">Haldwani</option>
                  <option value="dehradun">Dehradun</option>
                  <option value="bajpur">Bajpur</option>
                  <option value="rudrapur">Rudrapur</option>
                </select>
              </Field>
            </div>

            {/* Row 3: Your City + Preferred Batch Timing */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label="Your City">
                <input type="text" placeholder="e.g. Haldwani, Nainital..." style={inputStyle}
                  onFocus={e => e.target.style.borderColor = MAROON}
                  onBlur={e => e.target.style.borderColor = "rgba(125,26,58,0.15)"}
                />
              </Field>
              <Field label="Preferred Batch Timing">
                <select style={inputStyle}
                  onFocus={e => e.target.style.borderColor = MAROON}
                  onBlur={e => e.target.style.borderColor = "rgba(125,26,58,0.15)"}
                >
                  <option value="">Select Timing</option>
                  <option value="morning">Morning (8am – 11am)</option>
                  <option value="afternoon">Afternoon (12pm – 3pm)</option>
                  <option value="evening">Evening (4pm – 7pm)</option>
                  <option value="weekend">Weekend Batch</option>
                </select>
              </Field>
            </div>

            {/* Message */}
            <Field label="Message">
              <textarea
                rows={3}
                placeholder="Any specific queries or goals?"
                style={{ ...inputStyle, resize: "none" }}
                onFocus={e => e.target.style.borderColor = MAROON}
                onBlur={e => e.target.style.borderColor = "rgba(125,26,58,0.15)"}
              />
            </Field>

            {/* Submit button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              style={{
                width: "100%",
                padding: "15px",
                background: MAROON,
                color: CREAM,
                border: "none",
                borderRadius: 14,
                fontFamily: "'Jost', sans-serif",
                fontSize: 11,
                letterSpacing: "2.5px",
                textTransform: "uppercase",
                fontWeight: 600,
                cursor: "pointer",
                marginTop: 4,
                boxShadow: "0 8px 28px rgba(125,26,58,0.22)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 10,
              }}
            >
              Request Course Guidance
              <span
                style={{
                  width: 26, height: 26, borderRadius: "50%",
                  background: CREAM, color: MAROON,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 14, fontWeight: 700,
                }}
              >
                →
              </span>
            </motion.button>

            <p style={{ textAlign: "center", fontSize: 11, color: "#b8a0a0", letterSpacing: "0.5px", marginTop: 4 }}>
              We respect your privacy. No spam, ever.
            </p>
          </form>
        </motion.div>

      </div>
    </section>
  );
};

export default LeadForm;