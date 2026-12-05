"use client";
import Image from "next/image";
import Link from "next/link";
const products = ["Garage Doors", "Automatic Gates", "Gate Barriers", "Sliding Doors", "Revolving Doors", "Rolling Shutters"];
const services = [
  { label: "Installation", href: "/#services" },
  { label: "Repair", href: "/#services" },
  { label: "Maintenance", href: "/#services" },
  { label: "24/7 Emergency", href: "/#services" },
  { label: "Free Site Visit", href: "/#services" },
  { label: "Water Tank", href: "https://khazzan.ae/", external: true },
  { label: "GRP Tank", href: "https://khazaan.ae/products/grp-fiberglass-water-tank", external: true },
];

export default function Footer() {
  return (
    <footer style={{ backgroundColor: "#060F1E", borderTop: "1px solid rgba(201,168,76,0.2)" }}>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 16 }}>
              <Image src="/logo.png" alt="Zam Zam Automatic Door Repairs Logo" width={52} height={52} style={{ borderRadius: "50%" }} />
              <div>
                <div style={{ color: "#C9A84C", fontWeight: 800, fontSize: 16 }}>ZAM ZAM</div>
                <div style={{ color: "#fff", fontSize: 10, letterSpacing: 1.5 }}>AUTOMATIC DOOR REPAIRS</div>
              </div>
            </div>
            <p style={{ color: "#7A9CBD", fontSize: 14, lineHeight: 1.8 }}>
              Premium automatic door solutions for residential, commercial, and industrial clients across UAE and GCC.
            </p>
          </div>

          {/* Products */}
          <div>
            <h4 style={{ color: "#C9A84C", fontWeight: 700, fontSize: 14, marginBottom: 16, letterSpacing: 1 }}>PRODUCTS</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {products.map((p) => (
                <Link key={p} href="/#products" style={{ color: "#7A9CBD", fontSize: 14, textDecoration: "none" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                  onMouseLeave={e => (e.currentTarget.style.color = "#7A9CBD")}>
                  {p}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ color: "#C9A84C", fontWeight: 700, fontSize: 14, marginBottom: 16, letterSpacing: 1 }}>SERVICES</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              {services.map((s) =>
                s.external ? (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener"
                    style={{ color: "#7A9CBD", fontSize: 14, textDecoration: "none" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#7A9CBD")}>
                    {s.label}
                  </a>
                ) : (
                  <Link key={s.label} href={s.href} style={{ color: "#7A9CBD", fontSize: 14, textDecoration: "none" }}
                    onMouseEnter={e => (e.currentTarget.style.color = "#C9A84C")}
                    onMouseLeave={e => (e.currentTarget.style.color = "#7A9CBD")}>
                    {s.label}
                  </Link>
                )
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ color: "#C9A84C", fontWeight: 700, fontSize: 14, marginBottom: 16, letterSpacing: 1 }}>CONTACT</h4>
            <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
              <div style={{ color: "#7A9CBD", fontSize: 14 }}>📍 M40, Mussafah, Abu Dhabi, UAE</div>
              <div style={{ color: "#7A9CBD", fontSize: 14 }}>📞 +971 55 989 0724</div>
              <div style={{ color: "#7A9CBD", fontSize: 14 }}>✉️ zamzamadr@gmail.com</div>
              <a href="#contact" style={{
                background: "linear-gradient(135deg, #C9A84C, #E8C96D)",
                color: "#0A1628", fontWeight: 700, fontSize: 13,
                padding: "10px 20px", borderRadius: 4, textDecoration: "none",
                display: "inline-block", marginTop: 8
              }}>
                Get Free Quote
              </a>
            </div>
          </div>
        </div>

        <div style={{ borderTop: "1px solid rgba(201,168,76,0.15)", marginTop: 48, paddingTop: 24, display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: 16 }}>
          <div style={{ color: "#4A6A8A", fontSize: 13 }}>
            © {new Date().getFullYear()} Zam Zam Automatic Door Repairs. All rights reserved.
          </div>
          <div style={{ color: "#4A6A8A", fontSize: 13 }}>
            Copyright © 2026 Digital Worms |{" "}
            <a href="https://digitalworms.net/seo-expert-dubai" target="_blank" rel="noopener"
              style={{ color: "#7A9CBD", textDecoration: "underline" }}>
              SEO Expert Dubai
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
