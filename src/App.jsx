
import { useEffect, useState } from "react";
import "./App.css";

const BUSINESS_PHONE = "905XXXXXXXXX";

const services = [
  {
    id: 1,
    name: "Cilt Bakımı",
    short: "Cildinizin ihtiyaçlarına özel bakım ritüelleri.",
    description: "Cildinizin doğal ışıltısını ortaya çıkarmak için kişisel ihtiyaçlarınıza uygun bakım uygulamaları sunuyoruz.",
    image: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=1200",
    treatments: [
      { name: "Profesyonel Cilt Bakımı", description: "Cilt tipinize uygun temizlik ve bakım uygulamaları.", image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=900" },
      { name: "Nemlendirici Bakım", description: "Cildin nem ihtiyacını desteklemeye yönelik bakım.", image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=900" },
      { name: "Arındırıcı Bakım", description: "Cildin daha temiz ve ferah hissedilmesine yardımcı bakım.", image: "https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=900" }
    ]
  },
  {
    id: 2,
    name: "Profesyonel Makyaj",
    short: "Güzelliğinizi ön plana çıkaran zarif dokunuşlar.",
    description: "Günlük yaşamınızda ve özel günlerinizde tarzınızı tamamlayan profesyonel makyaj uygulamaları.",
    image: "https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?w=1200",
    treatments: [
      { name: "Günlük Makyaj", description: "Doğal güzelliğinizi ön plana çıkaran sade ve zarif makyaj.", image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=900" },
      { name: "Gece Makyajı", description: "Davetler ve özel geceler için etkileyici makyaj tasarımları.", image: "https://images.unsplash.com/photo-1512496015851-a90fb38ba796?w=900" },
      { name: "Gelin Makyajı", description: "En özel gününüzde tarzınıza uygun profesyonel makyaj.", image: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=900" }
    ]
  },
  {
    id: 3,
    name: "Manikür ve Pedikür",
    short: "Elleriniz ve ayaklarınız için özenli bakım.",
    description: "El ve ayak bakımınızı tamamlayan zarif ve özenli uygulamalar.",
    image: "https://images.unsplash.com/photo-1604654894610-df63bc536371?w=1200",
    treatments: [
      { name: "Klasik Manikür", description: "Elleriniz ve tırnaklarınız için özenli bakım.", image: "https://images.unsplash.com/photo-1610992015732-2449b76344bc?w=900" },
      { name: "Kalıcı Oje", description: "Bakımlı ve estetik tırnak görünümü için oje uygulaması.", image: "https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=900" },
      { name: "Profesyonel Pedikür", description: "Ayak ve tırnaklarınız için rahatlatıcı bakım.", image: "https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=900" }
    ]
  },
  {
    id: 4,
    name: "Lazer Epilasyon",
    short: "İhtiyaçlarınıza uygun profesyonel epilasyon hizmeti.",
    description: "Cilt özellikleriniz ve kişisel ihtiyaçlarınız değerlendirilerek planlanan profesyonel epilasyon hizmetleri.",
    image: "/images/laser-leg.png",
    treatments: [
      { name: "Bölgesel Epilasyon", description: "İhtiyaç duyulan bölgelere yönelik kişisel uygulamalar.", image: "/images/laser-leg.png" },
      { name: "Kol ve Bacak Uygulaması", description: "Kol ve bacak bölgelerine yönelik profesyonel epilasyon hizmeti.", image: "/images/laser-arm.png" },
      { name: "Kişiye Özel Planlama", description: "Cilt ve kıl özelliklerine göre uygulama planlaması.", image: "/images/laser-leg.png" }
    ]
  },
  {
    id: 5,
    name: "Saç Bakımı",
    short: "Saçlarınıza özel bakım ve güzellik uygulamaları.",
    description: "Saçlarınızın ihtiyaçlarına uygun bakım uygulamalarıyla daha bakımlı ve canlı bir görünüm.",
    image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=1200",
    treatments: [
      { name: "Nemlendirici Saç Bakımı", description: "Saçların nem ihtiyacını destekleyen bakım uygulaması.", image: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=900" },
      { name: "Onarıcı Saç Bakımı", description: "Yıpranmış saçların bakımına yönelik uygulamalar.", image: "https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?w=900" },
      { name: "Profesyonel Saç Şekillendirme", description: "Tarzınıza uygun profesyonel saç şekillendirme.", image: "https://images.unsplash.com/photo-1560869713-7d0a29430803?w=900" }
    ]
  }
];

function App() {
  const [selectedService, setSelectedService] = useState(() => {
    const match = window.location.hash.match(/^#service-(\d+)$/);
    return match ? services.find(item => item.id === Number(match[1])) || null : null;
  });

  const [appointmentService, setAppointmentService] = useState("");

  useEffect(() => {
    const handlePopState = () => {
      const match = window.location.hash.match(/^#service-(\d+)$/);
      const service = match
        ? services.find(item => item.id === Number(match[1])) || null
        : null;

      setSelectedService(service);
      window.scrollTo({ top: 0, behavior: "smooth" });
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const openService = (service) => {
    window.history.pushState(
      { lunaServiceId: service.id },
      "",
      `#service-${service.id}`
    );

    setSelectedService(service);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const goHome = () => {
    if (window.location.hash.startsWith("#service-")) {
      window.history.back();
    } else {
      setSelectedService(null);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const goToAppointment = (serviceName) => {
    setAppointmentService(serviceName);
    setSelectedService(null);

    if (window.location.hash.startsWith("#service-")) {
      window.history.replaceState(
        null,
        "",
        window.location.pathname + window.location.search
      );
    }

    setTimeout(() => {
      document.getElementById("appointment")?.scrollIntoView({
        behavior: "smooth"
      });
    }, 100);
  };

  const handleAppointment = (e) => {
    e.preventDefault();

    const formData = new FormData(e.currentTarget);

    const message = `Merhaba, LunaBeauty üzerinden randevu oluşturmak istiyorum.

Ad Soyad: ${formData.get("name")}
Telefon: ${formData.get("phone")}
Hizmet: ${formData.get("service")}
Tarih: ${formData.get("date")}
Saat: ${formData.get("time")}`;

    const whatsappURL =
      `https://wa.me/${BUSINESS_PHONE}?text=${encodeURIComponent(message)}`;

    window.open(whatsappURL, "_blank", "noopener,noreferrer");
  };

  if (selectedService) {
    return (
      <div className="website">
        <header className="navbar detail-navbar">
          <button className="logo logo-button" type="button" onClick={goHome}>
            LUNA<span>BEAUTY</span>
          </button>

          <button className="back-button" type="button" onClick={goHome}>
            ← Hizmetlere Dön
          </button>

          <button
            className="nav-button"
            type="button"
            onClick={() => goToAppointment(selectedService.name)}
          >
            Randevu Al
          </button>
        </header>

        <main className="service-detail">
          <section className="detail-hero">
            <div className="detail-hero-content">
              <p className="eyebrow">LUNABEAUTY / HİZMETLERİMİZ</p>
              <h1>{selectedService.name}</h1>
              <p>{selectedService.description}</p>

              <button
                className="primary-button"
                type="button"
                onClick={() => goToAppointment(selectedService.name)}
              >
                Randevu Oluştur →
              </button>
            </div>

            <div className="detail-hero-image">
              <img src={selectedService.image} alt={selectedService.name} />
            </div>
          </section>

          <section className="treatment-section">
            <p className="eyebrow">SİZE ÖZEL UYGULAMALAR</p>
            <h2>{selectedService.name} Uygulamalarımız</h2>

            <p className="treatment-intro">
              İhtiyaçlarınıza ve beklentilerinize uygun bakım seçeneklerimizi keşfedin.
            </p>

            <div className="treatment-list">
              {selectedService.treatments.map((treatment, index) => (
                <article className="treatment-card" key={treatment.name}>
                  <div className="treatment-image">
                    <img src={treatment.image} alt={treatment.name} />
                  </div>

                  <div className="treatment-info">
                    <span className="treatment-number">0{index + 1}</span>
                    <h3>{treatment.name}</h3>
                    <p>{treatment.description}</p>

                    <button
                      className="text-button"
                      type="button"
                      onClick={() => goToAppointment(selectedService.name)}
                    >
                      Bu Hizmet İçin Randevu Al →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section className="detail-appointment">
            <p className="eyebrow">LUNABEAUTY</p>
            <h2>Kendinize zaman ayırın.</h2>
            <p>Size özel deneyimimiz için hemen randevunuzu oluşturun.</p>

            <button
              className="primary-button"
              type="button"
              onClick={() => goToAppointment(selectedService.name)}
            >
              Randevu Oluştur →
            </button>
          </section>
        </main>

        <footer className="footer">
          <button className="logo logo-button" type="button" onClick={goHome}>
            LUNA<span>BEAUTY</span>
          </button>
          <p>Güzelliğiniz, bizim önceliğimiz.</p>
          <p>© 2026 LunaBeauty. Tüm hakları saklıdır.</p>
        </footer>
      </div>
    );
  }

  return (
    <div className="website">
      <header className="navbar">
        <a className="logo" href="#home">LUNA<span>BEAUTY</span></a>

        <nav>
          <a href="#home">Ana Sayfa</a>
          <a href="#about">Hakkımızda</a>
          <a href="#services">Hizmetler</a>
          <a href="#contact">İletişim</a>
        </nav>

        <a className="nav-button" href="#appointment">Randevu Al</a>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="eyebrow">LUXURY BEAUTY & CARE</p>
            <h1>Kendinizin en güzel hâlini <em>keşfedin.</em></h1>

            <p className="hero-description">
              LunaBeauty'de güzellik ve bakım, size özel bir deneyime dönüşüyor.
              Kendinize ayırdığınız değerli zamanı zarafet ve profesyonel
              dokunuşlarla taçlandırın.
            </p>

            <a className="primary-button" href="#appointment">
              Randevunuzu Oluşturun →
            </a>

            <div className="hero-signature">
              <span>✦</span> Güzelliğin en zarif hâli.
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=1200"
              alt="LunaBeauty güzellik ve bakım"
            />

            <div className="image-note">
              LUNABEAUTY
              <span>Beauty is an art.</span>
            </div>
          </div>
        </section>

        <section className="about" id="about">
          <p className="eyebrow">LUNABEAUTY HAKKINDA</p>
          <h2>Güzelliğiniz bizim önceliğimiz.</h2>

          <p>
            LunaBeauty, kadınların kendilerini özel, güzel ve özgüvenli
            hissetmeleri için tasarlanmış bir güzellik ve bakım markasıdır.
            Her ziyaretinizde kendinize ayırdığınız zamanın değerini
            hissetmenizi istiyoruz.
          </p>
        </section>

        <section className="services" id="services">
          <p className="eyebrow">SİZE ÖZEL DENEYİMLER</p>
          <h2>Güzelliğinize değer katıyoruz.</h2>
          <p className="services-description">
            Size özel bakım ve güzellik hizmetlerimizi keşfedin.
          </p>

          <div className="service-grid">
            {services.map(service => (
              <button
                className="service-card"
                key={service.id}
                type="button"
                onClick={() => openService(service)}
              >
                <div className="service-image">
                  <img src={service.image} alt={service.name} />
                </div>

                <div className="service-info">
                  <span className="service-number">0{service.id}</span>
                  <h3>{service.name}</h3>
                  <p>{service.short}</p>
                  <span className="service-link">Detayları İncele →</span>
                </div>
              </button>
            ))}
          </div>
        </section>

        <section className="appointment" id="appointment">
          <p className="eyebrow">SİZE ÖZEL BİR DENEYİM</p>
          <h2>Randevunuzu oluşturun.</h2>

          <form className="appointment-form" onSubmit={handleAppointment}>
            <label>
              Adınız Soyadınız
              <input type="text" name="name" placeholder="Adınızı girin" required />
            </label>

            <label>
              Telefon Numaranız
              <input type="tel" name="phone" placeholder="Telefon numaranız" required />
            </label>

            <label>
              Hizmet Seçiniz
              <select
                name="service"
                required
                value={appointmentService}
                onChange={e => setAppointmentService(e.target.value)}
              >
                <option value="" disabled>Hizmet seçiniz</option>
                {services.map(service => (
                  <option key={service.id} value={service.name}>
                    {service.name}
                  </option>
                ))}
              </select>
            </label>

            <label>
              Randevu Tarihi
              <input
                type="date"
                name="date"
                min={new Date().toISOString().split("T")[0]}
                required
              />
            </label>

            <label>
              Randevu Saati
              <select name="time" required defaultValue="">
                <option value="" disabled>Saat seçiniz</option>
                {["10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"].map(time => (
                  <option key={time} value={time}>{time}</option>
                ))}
              </select>
            </label>

            <button className="primary-button" type="submit">
              Randevu Talebi Gönder →
            </button>
          </form>
        </section>

        <section className="contact" id="contact">
          <p className="eyebrow">SİZİ BEKLİYORUZ</p>
          <h2>Kendinize bir iyilik yapın.</h2>
          <a className="primary-button" href="#appointment">
            Randevu Oluştur →
          </a>
        </section>
      </main>

      <footer className="footer">
        <a className="logo" href="#home">LUNA<span>BEAUTY</span></a>
        <p>Güzelliğiniz, bizim önceliğimiz.</p>
        <p>© 2026 LunaBeauty. Tüm hakları saklıdır.</p>
      </footer>
    </div>
  );
}

export default App;
