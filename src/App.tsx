import './App.css'

function App() {
  // .env dosyasından verileri çekiyoruz
  // Eğer .env dosyan yoksa veya boşsa, ekran boş kalmasın diye || işaretinden sonrakini yazar.
  const adSoyad = import.meta.env.VITE_OGRENCI_ADI || "İsim Girilmedi"
  const ogrenciNo = import.meta.env.VITE_OKUL_NO || "No Girilmedi"

  return (
    <div className="container">
      <div className="card">
        <div className="content">
          <h1 className="glitch" data-text="Web Tasarımı">Web Tasarımı</h1>
          <span className="badge">LAB-1</span>
          <div className="info-box">
            <div className="row">
              <span className="label">AD SOYAD:</span>
              {/* Artık elle yazmıyoruz, değişkenden alıyoruz */}
              <span className="value">{adSoyad}</span>
            </div>
            <div className="row">
              <span className="label">ÖĞRENCİ NO:</span>
              <span className="value">{ogrenciNo}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default App