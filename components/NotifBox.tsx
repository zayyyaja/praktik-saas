export default function NotifBox() {
  return (
    <section className="mt-12 px-6 sm:px-10 w-full flex justify-center">
      <div className="w-full max-w-3xl bg-blue-50 border border-blue-200 rounded-2xl shadow-sm p-6 text-center">
        <h3 className="text-xl font-bold text-[#1E3A8A] mb-2">
          Selamat! Berkas Anda Telah Kami Terima
        </h3>

        <p className="text-gray-700 text-sm sm:text-base leading-relaxed">
          Terima kasih telah melakukan pendaftaran.  
          Silakan pantau halaman ini untuk melihat pembaruan informasi dari panitia.
        </p>
      </div>
    </section>
  );
}
