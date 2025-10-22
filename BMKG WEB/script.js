// Script untuk memuat data pegawai dari server
document.addEventListener("DOMContentLoaded", async () => {
  const pegawaiList = document.getElementById("pegawai-list");
  if (!pegawaiList) return;

  try {
    const res = await fetch("http://localhost:5000/api/pegawai/klimatologi");
    const data = await res.json();

    pegawaiList.innerHTML = data.map(p => `
      <div class="pegawai-card">
        <h3>${p.nama}</h3>
        <p>Jabatan: ${p.jabatan}</p>
        <p>NIP: ${p.nip}</p>
      </div>
    `).join("");
  } catch (err) {
    pegawaiList.textContent = "Gagal memuat data pegawai.";
  }
});
