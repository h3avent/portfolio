  export default function Home() {
    return (
      <main className="min-h-screen bg-gradient-to-br from-blue-50 to-blue-200 text-gray-900 p-8">
        <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-xl p-10">
          <header className="text-center">
            <img
              src="pace.jpg" // Ganti   dengan path foto kamu
              alt="Foto Profil"
              className="w-32 h-32 rounded-full mx-auto shadow-lg border-4 border-blue-500 object-cover"
            />
            <h1 className="text-4xl font-bold text-blue-600 mt-4">Rocky Marshel</h1>
            <p className="text-gray-500">Web Developer | UI/UX Designer</p>
          </header>

          {/* Tentang Saya */}
          <section className="mt-8">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block pb-1">
              Tentang Saya
            </h2>
            <p className="mt-4 text-gray-700">
              Saya siswa kelas 12 di SMK Taruna Bhakti dengan jurusan RPL.Saya orang yang mudah bergaul dan dapat bekerja sama dengan baik bersama tim saya.Saya fasih dalam berbahasa Inggris dan Indonesia

            </p>
          </section>

          {/* Pengalaman Kerja */}
          <section className="mt-8">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block pb-1">
              Pengalaman Kerja
            </h2>
            <ul className="mt-4 list-disc list-inside space-y-2 text-gray-700">
              <li>Membuat desain di Figma</li>
              <li>Membuat web Sarpras</li>
            </ul>
          </section>

          {/* Skill */}
          <section className="mt-8">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block pb-1">
              Skill
            </h2>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-gray-700">
              <li>HTML, CSS, JavaScript</li>
              <li>UI/UX Design</li>
              <li>Figma</li>
            </ul>
          </section>

          {/* Asal Sekolah */}
          <section className="mt-8">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block pb-1">
              Asal Sekolah
            </h2>
            <p className="mt-4 text-gray-700">SMK Taruna Bhakti</p>
          </section>

          {/* Bahasa */}
          <section className="mt-8">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block pb-1">
              Bahasa
            </h2>
            <ul className="mt-4 list-disc list-inside text-gray-700">
              <li>Indonesia (Lancar)</li>
              <li>Inggris (Lancar)</li>
            </ul>
          </section>

          {/* Kontak */}
          <section className="mt-8">
            <h2 className="text-xl font-semibold border-b-2 border-blue-500 inline-block pb-1">
              Kontak
            </h2>
            <p>Email: rockywenno212@gmail.com</p>
            <p>No Handphone: 085210029325</p>
          </section>
        </div>
      </main>
    );
  }
