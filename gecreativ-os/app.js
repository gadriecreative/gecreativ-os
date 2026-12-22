'use strict';

/* =========================================================
   GECREATIV Studio OS — aplikasi operasional agency
   Data tersimpan di server (SQLite) dan di-cache lokal di browser.
   ========================================================= */

const STORE_KEY = 'gecreativ-os-data-v1';
const LANG_KEY = 'gecreativ-os-lang';
const DATA_VERSION = 2;
const AVATAR_OPTIONS = [1, 2, 3, 4, 5, 6].map(n => ({ id: `avatar-${n}`, src: `avatars/avatar-${n}.webp` }));
const DEFAULT_AVATAR_ID = AVATAR_OPTIONS[0].id;

/* ---------- language (ID / basic EN) ---------- */
let lang = 'id';
try { const savedLang = localStorage.getItem(LANG_KEY); if (savedLang === 'en' || savedLang === 'id') lang = savedLang; } catch (err) { /* noop */ }
let EN = {
  '+{n} jadwal lain': '+{n} more events',
  'Agenda': 'Agenda',
  'Agenda harian': 'Daily agenda',
  'Agenda masih lapang': 'Agenda is clear',
  'Agenda terdekat': 'Upcoming agenda',
  'Aktif': 'Active',
  'Analitik': 'Analytics',
  'Anggota baru': 'New member',
  'Anggota tim': 'Team member',
  'Anggota tim baru berhasil ditambahkan.': 'New team member added.',
  'Anggota tim berhasil dihapus.': 'Team member deleted.',
  'Anggota tim tidak ditemukan.': 'Team member not found.',
  'Arus kas': 'Cash flow',
  'Atur alur kerja kreatif: tarik kartu ke kolom lain atau klik panah untuk memindahkan tugas. Klik kartu untuk membuka detailnya.': 'Manage the creative flow: drag a card to another column or click the arrow to move a task. Click a card to open the details.',
  'Atur profil ruang kerja dan kelola data operasional. Data tersimpan di server dan dipakai bersama tim.': 'Set up the workspace profile and manage operational data. Data is saved on the server and shared with the team.',
  'Aksi ini hanya dapat dilakukan oleh CEO.': 'Only the CEO can do this action.',
  'Ekspor dan impor data hanya dapat dilakukan oleh CEO.': 'Export and import are available only to the CEO.',
  'Google Drive belum diaktifkan di ruang kerja ini. Hubungi pengelola aplikasi untuk mengaktifkannya.': 'Google Drive is not active in this workspace yet. Contact the app administrator to activate it.',
  'Belum aktif': 'Not active', 
  'Avatar anggota': 'Member avatar',
  'Avatar profil': 'Profile avatar',
  'Ikon profil di sidebar. Pilih salah satu dari 6 avatar atau unggah foto sendiri.': 'Sidebar profile icon. Pick one of 6 avatars or upload your own photo.',
  'Unggah foto': 'Upload photo',
  'Hapus foto': 'Remove photo',
  'Foto disimpan di browser ini. Maksimal 5 MB. Tanpa foto, avatar yang dipilih tetap dipakai.': 'The photo is saved in this browser. Maximum 5 MB. Without a photo, the selected avatar is used.',
      'Foto disimpan di akun Anda. Maksimal 5 MB. Tanpa foto, avatar yang dipilih tetap dipakai.': 'The photo is saved in your account. Maximum 5 MB. Without a photo, the selected avatar is used.',
    'Gagal menyimpan avatar.': 'Could not save the avatar.',
    'Perangkat aktif': 'Active devices',
    'Perangkat ini': 'This device',
    'Sesi saat ini': 'Current session',
    'Keluar dari perangkat lain': 'Sign out other devices',
    'Segarkan': 'Refresh',
    'Memuat...': 'Loading...',
  'File harus berupa gambar PNG, JPEG, atau WebP.': 'The file must be a PNG, JPEG, or WebP image.',
  'Ukuran foto maksimal 5 MB.': 'Photo size must be 5 MB or less.',
  'Foto gagal diunggah.': 'The photo could not be uploaded.',
  'Foto profil berhasil diunggah.': 'Profile photo uploaded.',
  'Foto profil dihapus. Avatar dipakai kembali.': 'Profile photo removed. The avatar is used again.',
  'Pilih salah satu dari 6 avatar untuk anggota ini.': 'Pick one of 6 avatars for this member.',
  'Pilih avatar {n}': 'Choose avatar {n}',
  'Backup data': 'Data backup',
  'Bahasa': 'Language',
  'Bahasa Inggris dasar untuk tampilan.': 'Basic English for the interface.',
  'Baru': 'New',
  'Batal': 'Cancel',
  'Beban tim': 'Team workload',
  'Beban tugas aktif': 'Active task load',
  'Belum ada PIC': 'No PIC yet',
  'Belum ada agenda': 'No events yet',
  'Belum ada anggota tim': 'No team members yet',
  'Belum ada anggota tim.': 'No team members yet.',
  'Belum ada catatan untuk klien ini.': 'No notes for this client yet.',
  'Belum ada deskripsi proyek.': 'No project description yet.',
  'Belum ada email': 'No email yet',
  'Belum ada invoice untuk filter ini.': 'No invoices for this filter.',
  'Belum ada jadwal atau tenggat dalam tujuh hari ke depan.': 'No events or deadlines in the next seven days.',
  'Belum ada klien': 'No clients yet',
  'Belum ada klien. Tambahkan klien lebih dulu lewat menu Tambah → Klien baru, atau ubah lead menjadi klien di CRM.': 'No clients yet. Add a client first from the Add menu → New client, or convert a lead to a client in CRM.',
  'Belum ada klien. Tambahkan klien lebih dulu lewat menu Tambah → Klien baru, lalu buat proyeknya.': 'No clients yet. Add a client first from the Add menu → New client, then create the project.',
  'Belum ada klien. Tambahkan klien lebih dulu lewat menu Tambah → Klien baru.': 'No clients yet. Add a client first from the Add menu → New client.',
  'Belum ada kontak': 'No contact yet',
  'Belum ada pembayaran lunas.': 'No paid invoices yet.',
  'Belum ada pengeluaran': 'No expenses yet',
  'Belum ada proyek aktif': 'No active projects',
  'Belum ada proyek aktif.': 'No active projects.',
  'Belum ada proyek untuk klien ini.': 'No projects for this client yet.',
  'Belum ada telepon': 'No phone yet',
  'Belum ada tim': 'No team yet',
  'Belum ada tugas di sini': 'No tasks here yet',
  'Belum ada tugas. Tambahkan tugas pertama untuk proyek ini.': 'No tasks yet. Add the first task for this project.',
  'Belum ada yang jatuh tempo': 'Nothing overdue',
  'Belum lunas': 'Unpaid',
  'Belum mulai': 'Not started',
  'Berakhir hari ini': 'Ends today',
  'Berlaku sampai': 'Valid until',
  'Besok': 'Tomorrow',
  'Bisnis': 'Business',
  'Brand Identity': 'Brand Identity',
  'Briefing': 'Briefing',
  'Buat invoice': 'Create invoice',
  'Buat penawaran': 'Create offer',
  'Buat proyek': 'Create project',
  'Buat tugas': 'Create task',
  'Buka anggota {name}': 'Open member {name}',
  'Buka keuangan': 'Open finance',
  'Buka klien {name}': 'Open client {name}',
  'Buka menu': 'Open menu',
  'Buka papan tugas': 'Open task board',
  'Buka proyek {name}': 'Open project {name}',
  'Buka tugas {title}': 'Open task {title}',
  'Bulan baru': 'New month',
  'Bulan berikutnya': 'Next month',
  'Bulan sebelumnya': 'Previous month',
  'Cari di ruang kerja': 'Search the workspace',
  'Cari klien': 'Search clients',
  'Cari lead': 'Search leads',
  'Cari nama, kontak, atau industri...': 'Search name, contact, or industry...',
  'Cari nama, perusahaan, email...': 'Search name, company, email...',
  'Cari nomor, judul, atau klien...': 'Search number, title, or client...',
  'Cari penawaran': 'Search offers',
  'Cari proyek': 'Search projects',
  'Cari proyek atau klien...': 'Search project or client...',
  'Cari proyek, klien, lead, penawaran...': 'Search projects, clients, leads, offers...',
  'Cari tugas': 'Search tasks',
  'Cari tugas...': 'Search tasks...',
  'Catat pengeluaran': 'Add expense',
  'Catat pengeluaran studio agar laba bersih selalu akurat.': 'Record studio expenses to keep net profit accurate.',
  'Catatan': 'Notes',
  'Catatan klien': 'Client notes',
  'Coba kata kunci lain atau tambahkan klien baru.': 'Try another keyword or add a new client.',
  'Contoh: Art Director': 'Example: Art Director',
  'Contoh: Desain key visual 4:5': 'Example: Key visual 4:5',
  'Contoh: F&B — Coffee Shop': 'Example: F&B — Coffee Shop',
  'Contoh: Fitri Handayani': 'Example: Fitri Handayani',
  'Contoh: Kopi Pagi': 'Example: Kopi Pagi',
  'Contoh: Kopi Senja': 'Example: Kopi Senja',
  'Contoh: Paket Konten Sosial': 'Example: Social Content Package',
  'Contoh: Presentasi konsep ke klien': 'Example: Concept presentation to client',
  'Contoh: Raka Pratama': 'Example: Raka Pratama',
  'Contoh: Rebranding Kopi Senja': 'Example: Kopi Senja Rebranding',
  'Contoh: Sewa studio foto': 'Example: Photo studio rent',
  'Contoh: Studio Lead': 'Example: Studio Lead',
  'Creative studio': 'Creative studio',
  'Data & backup': 'Data & backup',
  'Data anggota tim berhasil diperbarui.': 'Team member updated.',
  'Data berhasil diekspor ke file JSON.': 'Data exported to a JSON file.',
  'Laporan berhasil diekspor ke CSV.': 'Report exported to CSV.',
  'Daftar invoice berhasil diekspor ke CSV.': 'Invoice list exported to CSV.',
  'Popup diblokir. Izinkan popup untuk mencetak.': 'Popup blocked. Allow popups to print.',
  'Cetak / PDF': 'Print / PDF',
  'Cetak invoice {number}': 'Print invoice {number}',
  'Data contoh berhasil dikembalikan.': 'Sample data restored.',
  'Mulai dari data kosong? Semua data yang ada akan hilang.': 'Start from empty data? All existing data will be lost.',
  'Data kosong berhasil dibuat.': 'Empty data created.',
  'Mulai dari 0': 'Start from 0',
  'Data dari file berhasil diimpor.': 'Data imported from file.',
  'Data klien berhasil diperbarui.': 'Client updated.',
  'Data tidak dapat disimpan di browser ini.': 'Data cannot be saved in this browser.',
  'Deadline': 'Deadline',
  'Desain Grafis': 'Graphic Design',
  'Deskripsi': 'Description',
  'Deskripsi item': 'Item description',
  'Deskripsi item / layanan': 'Item / service description',
  'Deskripsi item ke-{n} wajib diisi.': 'Item {n} description is required.',
  'Deskripsi pengeluaran': 'Expense description',
  'Deskripsi pengeluaran wajib diisi.': 'Expense description is required.',
  'Detail anggota {name}': 'Member details {name}',
  'Detail klien {name}': 'Client details {name}',
  'Detail proyek {name}': 'Project details {name}',
  'Detail singkat atau hal yang perlu diperhatikan...': 'Short details or things to note...',
  'Dibayar {date}': 'Paid {date}',
  'Dibuat dari lead CRM ({source}).': 'Created from CRM lead ({source}).',
  'Dibuat dari penawaran {number}.': 'Created from offer {number}.',
  'Dihubungi': 'Contacted',
  'Dikerjakan': 'In progress',
  'Diterima': 'Accepted',
  'Ditolak': 'Rejected',
  'Draft': 'Draft',
  'Edit': 'Edit',
  'Edit anggota': 'Edit member',
  'Edit invoice': 'Edit invoice',
  'Edit jadwal': 'Edit event',
  'Edit klien': 'Edit client',
  'Edit lead': 'Edit lead',
  'Edit penawaran': 'Edit offer',
  'Edit pengeluaran': 'Edit expense',
  'Edit proyek': 'Edit project',
  'Edit tugas': 'Edit task',
  'Ekspor': 'Export',
  'Ekspor data': 'Export data',
  'Ekspor semua data ke file JSON, atau pulihkan dari file cadangan.': 'Export all data to a JSON file, or restore from a backup file.',
  'Enam bulan terakhir': 'Last six months',
  'File cadangan memuat seluruh modul: CRM, klien, proyek, penawaran, keuangan, tim, dan agenda. Impor akan mengganti data yang ada.': 'The backup file contains all modules: CRM, clients, projects, offers, finance, team, and agenda. Import will replace the current data.',
  'File cadangan terlalu besar (maksimal 5 MB).': 'Backup file is too large (max 5 MB).',
  'File tidak dapat dibaca.': 'File cannot be read.',
  'File tidak dapat dibaca. Pilih file cadangan JSON.': 'File cannot be read. Choose a JSON backup file.',
  'Filter anggota tim': 'Filter team member',
  'Filter proyek': 'Filter project',
  'Filter status penawaran': 'Filter offer status',
  'Filter status proyek': 'Filter project status',
  'Filter tahap lead': 'Filter lead stage',
  'Fokus hari ini': 'Focus today',
  'Format file tidak dikenali. Gunakan file hasil Ekspor data.': 'Unknown file format. Use a file from Export data.',
  'Ganti semua data dengan data contoh bawaan aplikasi.': 'Replace all data with the built-in sample data.',
  'Grafik pendapatan dan pengeluaran enam bulan terakhir': 'Income and expense chart for the last six months',
  'Gunakan tombol Terima di daftar agar proyek dan invoice dibuat otomatis.': 'Use the Accept button in the list to create the project and invoice automatically.',
  'Hapus': 'Delete',
  'Hapus anggota': 'Delete member',
  'Hapus anggota “{name}”? {n} tugas akan menjadi tanpa PIC dan anggota dikeluarkan dari tim proyek.': 'Delete member “{name}”? {n} tasks will have no PIC and the member will be removed from project teams.',
  'Hapus invoice': 'Delete invoice',
  'Hapus invoice {number}? Tindakan ini tidak dapat dibatalkan.': 'Delete invoice {number}? This cannot be undone.',
  'Hapus item': 'Remove item',
  'Hapus jadwal': 'Delete event',
  'Hapus jadwal “{title}”?': 'Delete event “{title}”?',
  'Hapus klien': 'Delete client',
  'Hapus klien “{name}”? {p} proyek, {i} invoice, tugas, dan jadwal terkait ikut dihapus.': 'Delete client “{name}”? {p} projects, {i} invoices, tasks, and related events will also be deleted.',
  'Hapus lead': 'Delete lead',
  'Hapus lead “{name}”? Data klien dan penawaran yang sudah terhubung tetap tersimpan.': 'Delete lead “{name}”? Linked client and offer data stay saved.',
  'Hapus penawaran': 'Delete offer',
  'Hapus penawaran {number}? Proyek dan invoice yang sudah dibuat tetap tersimpan.': 'Delete offer {number}? Created projects and invoices stay saved.',
  'Hapus pengeluaran': 'Delete expense',
  'Hapus pengeluaran “{title}”?': 'Delete expense “{title}”?',
  'Hapus proyek': 'Delete project',
  'Hapus proyek “{name}”? {n} tugas dan jadwal terkait ikut dihapus. Invoice terkait tetap tersimpan tanpa proyek.': 'Delete project “{name}”? {n} tasks and related events will also be deleted. Related invoices stay saved without a project.',
  'Hapus tugas': 'Delete task',
  'Hapus tugas “{title}”?': 'Delete task “{title}”?',
  'Harga': 'Price',
  'Harga item ke-{n} harus lebih dari nol.': 'Item {n} price must be more than zero.',
  'Harga satuan': 'Unit price',
  'Hari ini': 'Today',
  'Impor': 'Import',
  'Impor data': 'Import data',
  'Impor {n} data dari file “{file}”? Semua data saat ini akan diganti.': 'Import {n} items from file “{file}”? All current data will be replaced.',
  'Industri': 'Industry',
  'Instagram': 'Instagram',
  'Invoice': 'Invoice',
  'Invoice baru': 'New invoice',
  'Invoice baru berhasil dibuat.': 'New invoice created.',
  'Invoice berhasil dihapus.': 'Invoice deleted.',
  'Invoice berhasil diperbarui.': 'Invoice updated.',
  'Invoice menunggu': 'Pending invoices',
  'Invoice terbaru': 'Recent invoices',
  'Invoice terkait': 'Related invoices',
  'Invoice tidak ditemukan.': 'Invoice not found.',
  'Invoice {number} ditandai lunas.': 'Invoice {number} marked as paid.',
  'Invoice {number} ditandai terkirim.': 'Invoice {number} marked as sent.',
  'Isi 0 jika belum diketahui.': 'Fill 0 if not known yet.',
  'Isi 0 jika nilai belum ditentukan.': 'Fill 0 if the value is not set yet.',
  'Item penawaran': 'Offer items',
  'Jabatan': 'Role',
  'Jadikan klien': 'Make client',
  'Jadwal baru': 'New event',
  'Jadwal baru berhasil ditambahkan.': 'New event added.',
  'Jadwal berhasil dihapus.': 'Event deleted.',
  'Jadwal berhasil diperbarui.': 'Event updated.',
  'Jadwal tidak ditemukan.': 'Event not found.',
  'Jatuh tempo': 'Due date',
  'Jatuh tempo tidak boleh sebelum tanggal terbit.': 'Due date cannot be before the issue date.',
  'Jenis agenda': 'Event type',
  'Judul agenda': 'Event title',
  'Judul agenda wajib diisi.': 'Event title is required.',
  'Judul penawaran': 'Offer title',
  'Judul penawaran wajib diisi.': 'Offer title is required.',
  'Judul tugas': 'Task title',
  'Judul tugas wajib diisi.': 'Task title is required.',
  'Jumlah': 'Qty',
  'Jumlah dan nilai lead per tahap': 'Lead count and value by stage',
  'Jumlah dan nilai per status': 'Count and value by status',
  'Jumlah item ke-{n} minimal 1.': 'Item {n} quantity must be at least 1.',
  'Kalah': 'Lost',
  'Kalender': 'Calendar',
  'Kampanye': 'Campaign',
  'Kategori': 'Category',
  'Kebutuhan, anggaran, atau hal penting lain tentang lead ini...': 'Needs, budget, or other important notes about this lead...',
  'Kebutuhan, preferensi, atau hal yang perlu diingat tentang klien ini...': 'Needs, preferences, or other notes about this client...',
  'Keluar': 'Out',
  'Kembalikan data contoh': 'Restore sample data',
  'Kembalikan semua data ke contoh awal? Semua perubahan yang Anda buat akan hilang.': 'Restore all data to the first sample? All your changes will be lost.',
  'Ketik nama proyek, klien, lead, penawaran, tugas, atau invoice.': 'Type a project, client, lead, offer, task, or invoice name.',
  'Keuangan': 'Finance',
  'Kirim': 'Send',
  'Klien': 'Clients',
  'Klien & proyek': 'Client & project',
  'Klien baru': 'New client',
  'Klien baru berhasil ditambahkan.': 'New client added.',
  'Klien dan data terkait berhasil dihapus.': 'Client and related data deleted.',
  'Klien lama': 'Old client',
  'Klien penawaran tidak ditemukan.': 'Offer client not found.',
  'Klien sejak {year}': 'Client since {year}',
  'Klien tidak ditemukan': 'Client not found',
  'Klien tidak ditemukan.': 'Client not found.',
  'Klien “{name}” dibuat di modul Klien.': 'Client “{name}” created in Clients.',
  'Klien: {name}': 'Client: {name}',
  'Kolom {label}': 'Column {label}',
  'Konversi leads': 'Lead conversion',
  'Kosongkan untuk agenda sepanjang hari.': 'Leave empty for an all-day event.',
  'Laba bersih': 'Net profit',
  'Laporan': 'Reports',
  'Laba bersih bulan ini': 'Net profit this month',
  'Lacak prospek dari kontak pertama sampai jadi klien. Pindahkan tahap lead, lalu buat penawaran atau klien langsung dari kartunya.': 'Track leads from first contact to client. Move the lead stage, then create an offer or client right from the card.',
  'Lainnya': 'Other',
  'Layanan': 'Service',
  'Lead': 'Lead',
  'Lead aktif': 'Active leads',
  'Lead baru': 'New lead',
  'Lead baru berhasil dibuat.': 'New lead created.',
  'Lead baru dibuat. Klien “{name}” dibuat di modul Klien.': 'New lead created. Client “{name}” created in Clients.',
  'Lead berhasil dihapus.': 'Lead deleted.',
  'Lead berhasil diperbarui.': 'Lead updated.',
  'Lead diperbarui. Klien “{name}” dibuat di modul Klien.': 'Lead updated. Client “{name}” created in Clients.',
  'Lead dipindahkan ke tahap {label}.': 'Lead moved to stage {label}.',
  'Lead menang': 'Won leads',
  'Lead menjadi klien “{name}”.': 'Lead is now client “{name}”.',
  'Lead tidak ditemukan': 'Lead not found',
  'Lead tidak ditemukan.': 'Lead not found.',
  'Lewat tenggat': 'Overdue',
  'Lewat {n} hari': '{n} days late',
  'Lewat {n} hr': '{n}d late',
  'Lihat agenda': 'View agenda',
  'Lihat semua': 'View all',
  'Lihat siapa yang memegang tugas dan proyek aktif. Klik kartu anggota untuk membuka detail beban kerja dan daftar tugasnya.': 'See who holds active tasks and projects. Click a member card to open the workload details and task list.',
  'Lihat tenggat proyek, meeting klien, dan jadwal publikasi dalam satu tampilan. Klik tanggal untuk melihat agendanya.': 'See project deadlines, client meetings, and publishing schedules in one view. Click a date to see its agenda.',
  'Lunas': 'Paid',
  'Masa berlaku tidak boleh sebelum tanggal terbit.': 'Valid until cannot be before the issue date.',
  'Masuk': 'In',
  'Media': 'Media',
  'Media Sosial': 'Social Media',
  'Meeting': 'Meeting',
  'Menang': 'Won',
  'Menunggu jawaban': 'Waiting for reply',
  'Minimal harus ada satu anggota tim.': 'At least one team member is required.',
  'Mulai': 'Start',
  'Mulai proyek baru untuk melihat perkembangannya di sini.': 'Start a new project to see its progress here.',
  'Mulai ulang data': 'Reset data',
  'Nama anggota tim wajib diisi.': 'Team member name is required.',
  'Nama ini tampil di sidebar dan sapaan dashboard.': 'This name shows in the sidebar and dashboard greeting.',
  'Nama klien wajib diisi.': 'Client name is required.',
  'Nama kontak': 'Contact name',
  'Nama kontak (PIC)': 'Contact name (PIC)',
  'Nama kontak lead wajib diisi.': 'Lead contact name is required.',
  'Nama lengkap': 'Full name',
  'Nama orang yang dihubungi': 'The person to contact',
  'Nama perusahaan / brand': 'Company / brand name',
  'Nama proyek': 'Project name',
  'Nama proyek wajib diisi.': 'Project name is required.',
  'Nama studio': 'Studio name',
  'Nama wajib diisi.': 'Name is required.',
  'Navigasi utama': 'Main navigation',
  'Negosiasi': 'Negotiation',
  'Networking': 'Networking',
  'Nilai diterima': 'Accepted value',
  'Nilai estimasi': 'Estimated value',
  'Nilai pipeline': 'Pipeline value',
  'Nilai proyek': 'Project value',
  'Nominal': 'Amount',
  'Nominal invoice harus lebih dari nol.': 'Invoice amount must be more than zero.',
  'Nominal pengeluaran harus lebih dari nol.': 'Expense amount must be more than zero.',
  'Nomor invoice': 'Invoice number',
  'Nomor invoice sudah dipakai.': 'Invoice number is already used.',
  'Nomor invoice wajib diisi.': 'Invoice number is required.',
  'Nomor penawaran': 'Offer number',
  'Nomor penawaran sudah dipakai.': 'Offer number is already used.',
  'Nomor penawaran wajib diisi.': 'Offer number is required.',
  'Operasional': 'Operations',
  'Opsional.': 'Optional.',
  'Opsional. Hubungkan invoice dengan proyek agar mudah dilacak.': 'Optional. Link the invoice to a project to track it easily.',
  'Opsional. Kosongkan bila belum ada jadwal.': 'Optional. Leave empty if there is no schedule yet.',
  'PIC tim': 'Team PIC',
  'Pantau pemasukan, piutang, dan pengeluaran. Tandai invoice lunas untuk memperbarui arus kas secara otomatis.': 'Track income, receivables, and expenses. Mark invoices as paid to update cash flow automatically.',
  'Pantau semua pekerjaan dari briefing sampai selesai. Klik kartu untuk melihat detail, timeline, dan tugas terkait.': 'Track all work from briefing to done. Click a card to see details, timeline, and related tasks.',
  'Papan tugas': 'Task board',
  'Pembayaran diterima': 'Payment received',
  'Penanggung jawab': 'Assignee',
  'Penawaran': 'Offers',
  'Penawaran baru': 'New offer',
  'Penawaran baru berhasil dibuat.': 'New offer created.',
  'Penawaran berhasil dihapus.': 'Offer deleted.',
  'Penawaran berhasil diperbarui.': 'Offer updated.',
  'Penawaran diterima. {extra} dibuat.': 'Offer accepted. {extra} created.',
  'Penawaran tidak ditemukan': 'Offer not found',
  'Penawaran tidak ditemukan.': 'Offer not found.',
  'Penawaran {number} ditandai diterima.': 'Offer {number} marked as accepted.',
  'Penawaran {number} ditandai ditolak.': 'Offer {number} marked as rejected.',
  'Penawaran {number} ditandai terkirim.': 'Offer {number} marked as sent.',
  'Pendapatan': 'Income',
  'Pengaturan': 'Settings',
  'Pendapatan bulan ini': 'Income this month',
  'Pendapatan per klien': 'Income by client',
  'Pendapatan vs pengeluaran · 6 bulan terakhir': 'Income vs expenses · last 6 months',
  'Pengeluaran': 'Expenses',
  'Pengeluaran baru': 'New expense',
  'Pengeluaran berhasil dicatat.': 'Expense recorded.',
  'Pengeluaran berhasil dihapus.': 'Expense deleted.',
  'Pengeluaran berhasil diperbarui.': 'Expense updated.',
  'Pengeluaran bulan ini': 'Expenses this month',
  'Pengeluaran tidak ditemukan.': 'Expense not found.',
  'Perusahaan / brand': 'Company / brand',
  'Pilih bahasa tampilan aplikasi.': 'Choose the app display language.',
  'Pilih klien untuk invoice ini.': 'Choose a client for this invoice.',
  'Pilih klien untuk penawaran ini.': 'Choose a client for this offer.',
  'Pilih klien untuk proyek ini.': 'Choose a client for this project.',
  'Pilih penanggung jawab tugas.': 'Choose a task assignee.',
  'Pindahkan ke tahap {label}': 'Move to stage {label}',
  'Pindahkan ke {label}': 'Move to {label}',
  'Pipeline leads': 'Leads pipeline',
  'Piutang berjalan': 'Outstanding',
  'Portofolio': 'Portfolio',
  'Preferensi': 'Preferences',
  'Prioritas': 'Priority',
  'Prioritas {label}': 'Priority {label}',
  'Produksi': 'Production',
  'Profil studio': 'Studio profile',
  'Profil studio berhasil disimpan.': 'Studio profile saved.',
  'Progres': 'Progress',
  'Progres proyek': 'Project progress',
  'Progres studio': 'Studio progress',
  'Prospek': 'Prospect',
  'Proyek': 'Projects',
  'Proyek aktif': 'Active projects',
  'Proyek baru': 'New project',
  'Proyek baru berhasil dibuat.': 'New project created.',
  'Proyek berhasil dihapus.': 'Project deleted.',
  'Proyek berhasil diperbarui.': 'Project updated.',
  'Proyek berjalan': 'Ongoing projects',
  'Proyek klien': 'Client projects',
  'Proyek terkait': 'Related project',
  'Proyek tidak ditemukan': 'Project not found',
  'Proyek tidak ditemukan.': 'Project not found.',
  'Proyek yang diikuti': 'Assigned projects',
  'Publikasi': 'Publishing',
  'Pulihkan data dari file cadangan': 'Restore data from a backup file',
  'Qty': 'Qty',
  'Referral': 'Referral',
  'Relasi': 'Relations',
  'Rendah': 'Low',
  'Reset': 'Reset',
  'Reset filter': 'Reset filter',
  'Reset pencarian': 'Reset search',
  'Review': 'Review',
  'Ringkasan lintas modul: keuangan, pipeline leads, penawaran, beban tim, dan status proyek dihitung otomatis dari data yang sama.': 'Cross-module summary: finance, leads pipeline, offers, team workload, and project status are calculated automatically from the same data.',
  'Ringkasan penawaran': 'Offer summary',
  'Ringkasan studio': 'Studio summary',
  'Ruang kerja': 'Workspace',
  'Ruang lingkup, tujuan, dan hal penting lain tentang proyek ini...': 'Scope, goals, and other important notes about this project...',
  'Sebaran proyek di setiap tahap': 'Projects in each stage',
  'Sedang': 'Medium',
  'Sedang berjalan': 'In progress',
  'Sedang dikerjakan': 'In progress',
  'Sejak {year}': 'Since {year}',
  'Selamat malam': 'Good night',
  'Selamat pagi': 'Good morning',
  'Selamat siang': 'Good afternoon',
  'Selamat sore': 'Good evening',
  'Selesai': 'Done',
  'Semua': 'All',
  'Semua anggota': 'All members',
  'Semua beres untuk hari ini': 'All done for today',
  'Semua masih dalam tenggat': 'All still on time',
  'Semua proyek': 'All projects',
  'Semua sesuai jadwal': 'All on schedule',
  'Sepanjang hari': 'All day',
  'Simpan kontak, catatan, dan riwayat proyek setiap klien. Semua informasi penting siap sebelum rapat berikutnya.': 'Save contacts, notes, and project history for each client. All key info is ready before the next meeting.',
  'Simpan perubahan': 'Save changes',
  'Simpan profil': 'Save profile',
  'Sisa {n} hari': '{n} days left',
  'Software': 'Software',
  'Status': 'Status',
  'Status Lunas otomatis mencatat tanggal pembayaran hari ini.': 'Paid status records today as the payment date.',
  'Status proyek': 'Project status',
  'Studio internal': 'Internal studio',
  'Sumber lead': 'Lead source',
  'Susun penawaran dari item layanan, kirim ke klien, lalu terima untuk membuat proyek dan invoice draft secara otomatis.': 'Build an offer from service items, send it to the client, then accept it to create a project and draft invoice automatically.',
  'Syarat pembayaran, cakupan kerja, atau catatan lain...': 'Payment terms, scope of work, or other notes...',
  'Tahap': 'Stage',
  'Tahap Menang otomatis membuat data klien bila belum terhubung.': 'Won stage creates a client automatically if not linked yet.',
  'Tambah': 'Add',
  'Tambah anggota': 'Add member',
  'Tambah item': 'Add item',
  'Tambah jadwal': 'Add event',
  'Tambah jadwal di tanggal ini': 'Add event on this date',
  'Tambah klien': 'Add client',
  'Tambah lead': 'Add lead',
  'Tambah proyek': 'Add project',
  'Tambah tugas': 'Add task',
  'Tambah tugas di {label}': 'Add task in {label}',
  'Tambahkan anggota agar tugas dan proyek bisa ditugaskan.': 'Add members so tasks and projects can be assigned.',
  'Tambahkan meeting, jadwal publikasi, atau pengingat untuk tanggal ini.': 'Add a meeting, publishing schedule, or reminder for this date.',
  'Tambahkan minimal satu item penawaran.': 'Add at least one offer item.',
  'Tampilan creative studio': 'Creative studio view',
  'Tampilan lengkap berbahasa Indonesia.': 'Full interface in Indonesian.',
  'Tandai penawaran {number} ditolak?': 'Mark offer {number} as rejected?',
  'Tandai selesai: {title}': 'Mark done: {title}',
  'Tanggal': 'Date',
  'Tanggal agenda wajib diisi.': 'Event date is required.',
  'Tanggal mulai': 'Start date',
  'Tanggal mulai dan tenggat wajib diisi.': 'Start date and due date are required.',
  'Tanggal pengeluaran wajib diisi.': 'Expense date is required.',
  'Tanggal terbit': 'Issue date',
  'Tanggal terbit dan jatuh tempo wajib diisi.': 'Issue date and due date are required.',
  'Tanggal terbit dan masa berlaku wajib diisi.': 'Issue date and valid until are required.',
  'Tanggal tindak lanjut tidak valid.': 'Follow-up date is not valid.',
  'Tanpa klien': 'No client',
  'Tanpa perusahaan': 'No company',
  'Tanpa proyek': 'No project',
  'Telepon / WhatsApp': 'Phone / WhatsApp',
  'Tenggat': 'Due date',
  'Tenggat tidak boleh sebelum tanggal mulai.': 'Due date cannot be before the start date.',
  'Tenggat tugas wajib diisi.': 'Task due date is required.',
  'Terima': 'Accept',
  'Terkirim': 'Sent',
  'Terlambat {n} hari': '{n} days late',
  'Tidak ada hasil untuk “{q}”.': 'No results for “{q}”.',
  'Tidak ada invoice': 'No invoices',
  'Tidak ada tugas aktif untuk anggota ini.': 'No active tasks for this member.',
  'Tidak ada tugas mendesak': 'No urgent tasks',
  'Tidak ada tugas yang jatuh tempo. Waktu yang tepat untuk menyiapkan rencana berikutnya.': 'No tasks are due. A good time to prepare the next plan.',
  'Tidak ada yang terlambat': 'Nothing overdue',
  'Tim': 'Team',
  'Tim proyek': 'Project team',
  'Tim studio': 'Studio team',
  'Tindak lanjut berikutnya': 'Next follow up',
  'Tindak lanjut hari ini': 'Follow up today',
  'Tindak lanjut lead {name}.': 'Follow up lead {name}.',
  'Tindak lanjut {date}': 'Follow up {date}',
  'Tindakan ini menghapus perubahan yang Anda buat. Ekspor data dulu bila perlu.': 'This action removes your changes. Export data first if needed.',
  'Tinggi': 'High',
  'Tingkat diterima': 'Acceptance rate',
  'Tingkat konversi': 'Conversion rate',
  'Tingkat menang penawaran': 'Offer win rate',
  'Tolak': 'Reject',
  'Total': 'Total',
  'Total invoice lunas · 5 klien teratas': 'Paid invoices · top 5 clients',
  'Total nilai proyek': 'Total project value',
  'Total pembayaran lunas': 'Total paid',
  'Total penawaran': 'Total offers',
  'Total pendapatan 6 bulan': 'Total income 6 months',
  'Total proyek': 'Total projects',
  'Tugas': 'Tasks',
  'Tugas aktif': 'Active tasks',
  'Tugas aktif dan proyek berjalan per anggota': 'Active tasks and projects per member',
  'Tugas baru': 'New task',
  'Tugas baru berhasil dibuat.': 'New task created.',
  'Tugas berhasil dihapus.': 'Task deleted.',
  'Tugas berhasil diperbarui.': 'Task updated.',
  'Tugas berjalan': 'Ongoing tasks',
  'Tugas dibuka kembali.': 'Task reopened.',
  'Tugas dipindahkan ke {label}.': 'Task moved to {label}.',
  'Tugas proyek': 'Project tasks',
  'Tugas selesai': 'Tasks done',
  'Tugas selesai. Progres proyek diperbarui.': 'Task done. Project progress updated.',
  'Tugas tidak ditemukan.': 'Task not found.',
  'Tujuh hari ke depan': 'Next seven days',
  'Tutup': 'Close',
  'Tutup panel': 'Close panel',
  'Ubah invoice': 'Edit invoice',
  'Ubah invoice {number}': 'Edit invoice {number}',
  'Ubah kata kunci atau tampilkan semua status penawaran.': 'Change the keyword or show all offer statuses.',
  'Ubah kata kunci atau tampilkan semua status proyek.': 'Change the keyword or show all project statuses.',
  'Ubah kata kunci atau tampilkan semua tahap lead.': 'Change the keyword or show all lead stages.',
  'Umum': 'General',
  'Unduh file cadangan data': 'Download data backup file',
  'Waktu': 'Time',
  'Website': 'Website',
  'aktif': 'active',
  'anggota': 'members',
  'dan': 'and',
  'dari lead yang masih berjalan': 'from active leads',
  'dari {n} invoice lunas': 'from {n} paid invoices',
  'dokumen': 'documents',
  'invoice': 'invoices',
  'invoice draft': 'draft invoice',
  'klien': 'clients',
  'lead': 'leads',
  'lead menang dari yang selesai': 'won leads out of closed leads',
  'lewat {date}': 'late {date}',
  'penawaran': 'offers',
  'pendapatan dikurangi pengeluaran': 'income minus expenses',
  'produksi, tim, dan media': 'production, team, and media',
  'prospek': 'prospects',
  'proyek': 'projects',
  'proyek baru': 'new project',
  'proyek telah diserahkan': 'project has been delivered',
  'sedang pegang tugas': 'have active tasks',
  'selesai': 'done',
  'selesai.': 'done.',
  'tenggat {date}': 'due {date}',
  'tugas': 'tasks',
  '{a} diterima · {b} ditolak': '{a} accepted · {b} rejected',
  '{a} menang · {b} kalah': '{a} won · {b} lost',
  '{a} proyek aktif dan {b} tugas menunggu perhatian hari ini. Semua yang penting, dalam satu layar.': '{a} active projects and {b} tasks need attention today. All that matters, on one screen.',
  '{date}, {n} agenda': '{date}, {n} events',
  '{done} dari {total} tugas': '{done} of {total} tasks',
  '{done} dari {total} tugas selesai': '{done} of {total} tasks done',
  '{n} diterima': '{n} accepted',
  '{n} hari lagi': 'in {n} days',
  '{n} invoice ditampilkan': '{n} invoices shown',
  '{n} invoice lunas': '{n} paid invoices',
  '{n} item': '{n} items',
  '{n} jatuh tempo · {amount}': '{n} overdue · {amount}',
  '{n} klien tampil': '{n} clients shown',
  '{n} lead kalah': '{n} lost leads',
  '{n} menang': '{n} won',
  '{n} menunggu jawaban · {amount}': '{n} waiting for reply · {amount}',
  '{n} penawaran diterima': '{n} offers accepted',
  '{n} penawaran terkirim': '{n} offers sent',
  '{n} perlu ditindaklanjuti': '{n} need follow up',
  '{n} proyek': '{n} projects',
  '{n} proyek aktif · urut tenggat terdekat': '{n} active projects · nearest due date first',
  '{n} proyek lewat tenggat': '{n} projects overdue',
  '{n} selesai': '{n} closed',
  '{n} terkirim': '{n} sent',
  '{n} transaksi': '{n} transactions',
  '{n} transaksi tercatat': '{n} transactions recorded',
  '{n} tugas': '{n} tasks',
  '{n} tugas perlu ditutup': '{n} tasks to close',
  '{n} tugas selesai': '{n} tasks done',
  '{n} tugas selesai minggu ini': '{n} tasks done this week',
  '{n} tugas tampil': '{n} tasks shown',
  '{open} tugas masih berjalan.': '{open} tasks in progress.',
  '3 bln': '3 mo',
  '6 bln': '6 mo',
  '12 bln': '12 mo',
  'Status studio': 'Studio status',
  'Diperbarui otomatis': 'Updated automatically',
  'Buka laporan': 'Open reports',
  'Sesuai jadwal': 'On track',
  'Rentang grafik': 'Chart range',
  'Grafik pendapatan {n} bulan terakhir': 'Income chart for the last {n} months',
  '{n} lewat tenggat': '{n} overdue',
  '{n} jatuh tempo': '{n} overdue'
};
EN['Login to your account'] = 'Login to your account';
EN['Continue with Google'] = 'Continue with Google';
EN['atau'] = 'or';
EN['Bantuan'] = 'Help';
EN['Kebijakan privasi'] = 'Privacy policy';
EN['Ketentuan'] = 'Terms';
EN['Kelola proyek, tim, dan keuangan studio kreatif dalam satu ruang kerja.'] = 'Manage projects, team, and finance for your creative studio in one workspace.';
EN['Login dengan Google belum diaktifkan.'] = 'Google login is not enabled yet.';
function tr(text, vars) {
  let out = lang === 'en' ? (Object.prototype.hasOwnProperty.call(EN, text) ? EN[text] : text) : text;
  if (vars) out = out.replace(/\{(\w+)\}/g, (m, k) => (vars[k] != null ? String(vars[k]) : m));
  return out;
}

const NAV = [
  { section: 'Ruang kerja', items: [
    { route: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
    { route: 'crm', label: 'CRM Leads', icon: 'target', badge: 'leads' },
    { route: 'klien', label: 'Klien', icon: 'users' },
    { route: 'proyek', label: 'Proyek', icon: 'folder', badge: 'projects' },
    { route: 'studio', label: 'Creative Studio', icon: 'sparkles', badge: 'tasks' }
  ]},
  { section: 'Bisnis', items: [
    { route: 'penawaran', label: 'Penawaran', icon: 'fileText', badge: 'offers' },
    { route: 'keuangan', label: 'Keuangan', icon: 'wallet', alert: 'overdue' },
    { route: 'laporan', label: 'Laporan', icon: 'trendUp' }
  ]},
  { section: 'Studio', items: [
    { route: 'tim', label: 'Tim', icon: 'briefcase' },
    { route: 'audit', label: 'Audit log', icon: 'shield', perm: 'viewAudit' },
    { route: 'monitor', label: 'Pemantauan', icon: 'activity', perm: 'viewMonitor' },
    { route: 'pengaturan', label: 'Pengaturan', icon: 'settings' }
  ]},
  { section: 'Pemilik aplikasi', items: [
    { route: 'owner', label: 'Studio terdaftar', icon: 'layers', ownerOnly: true }
  ]}
];
const ROLE_LABELS = { ceo: 'CEO', manager: 'Manajer', finance: 'Keuangan', employee: 'Anggota' };
const ROLE_HINTS = {
  ceo: 'Akses penuh: operasional, keuangan, tim, integrasi, dan pemantauan.',
  manager: 'Operasional dan keuangan, laporan, serta audit log. Tidak dapat mengelola akun atau reset data.',
  finance: 'Hanya dapat mengubah invoice dan pengeluaran, serta mengekspor laporan. Data lain hanya dilihat.',
  employee: 'Hanya dapat mengubah data operasional. Data keuangan hanya dilihat.'
};
const ROUTES = ['dashboard', 'crm', 'klien', 'proyek', 'studio', 'penawaran', 'keuangan', 'laporan', 'tim', 'audit', 'monitor', 'pengaturan', 'owner'];
const LEGACY_ROUTES = { tugas: ['studio', 'papan'], kalender: ['studio', 'kalender'] };
const CATEGORIES = ['Brand Identity', 'Kampanye', 'Media Sosial', 'Website', 'Video', 'Desain Grafis', 'Lainnya'];
const CAT_ICON = {
  'Brand Identity': 'penTool', 'Kampanye': 'megaphone', 'Media Sosial': 'message', 'Website': 'globe',
  'Video': 'play', 'Desain Grafis': 'layers', 'Lainnya': 'folder'
};
const PROJECT_STATUS = {
  briefing: { get label() { return tr('Briefing'); }, tone: 'gold' },
  produksi: { get label() { return tr('Produksi'); }, tone: 'orange' },
  review: { get label() { return tr('Review'); }, tone: 'blue' },
  selesai: { get label() { return tr('Selesai'); }, tone: 'green' }
};
const PROJECT_STATUS_ORDER = ['briefing', 'produksi', 'review', 'selesai'];
const TASK_STATUS = {
  todo: { get label() { return tr('Belum mulai'); }, tone: 'muted' },
  progress: { get label() { return tr('Dikerjakan'); }, tone: 'orange' },
  review: { get label() { return tr('Review'); }, tone: 'blue' },
  done: { get label() { return tr('Selesai'); }, tone: 'green' }
};
const TASK_ORDER = ['todo', 'progress', 'review', 'done'];
const PRIORITY = { high: { get label() { return tr('Tinggi'); } }, medium: { get label() { return tr('Sedang'); } }, low: { get label() { return tr('Rendah'); } } };
const EXPENSE_CATS = ['Produksi', 'Tim', 'Media', 'Software', 'Operasional', 'Lainnya'];
const EVENT_TYPES = {
  deadline: { get label() { return tr('Deadline'); } }, meeting: { get label() { return tr('Meeting'); } },
  publish: { get label() { return tr('Publikasi'); } }, lainnya: { get label() { return tr('Lainnya'); } }
};
const CLIENT_COLORS = [
  { bg: '#fde7d8', fg: '#b24e08' }, { bg: '#e6e9fd', fg: '#3444b8' }, { bg: '#fbe1e9', fg: '#9e3656' },
  { bg: '#e3f3ea', fg: '#25704c' }, { bg: '#fbf2dd', fg: '#8f6818' }, { bg: '#eae4fb', fg: '#5b3ca8' }
];
const LOCALE = {
  id: {
    months: ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'],
    daysShort: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
    daysLong: ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu']
  },
  en: {
    months: ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'],
    monthsShort: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    daysShort: ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'],
    daysLong: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
  }
};
let MONTHS = LOCALE[lang].months;
let MONTHS_SHORT = LOCALE[lang].monthsShort;
let DAYS_SHORT = LOCALE[lang].daysShort;
let DAYS_LONG = LOCALE[lang].daysLong;
function syncLangLocale() {
  const loc = LOCALE[lang];
  MONTHS = loc.months; MONTHS_SHORT = loc.monthsShort; DAYS_SHORT = loc.daysShort; DAYS_LONG = loc.daysLong;
  document.documentElement.lang = lang;
  document.title = lang === 'en' ? 'GECREATIV Studio OS — Agency Operations System' : 'GECREATIV Studio OS — Sistem Operasional Agency';
}
const PRIO_RANK = { high: 0, medium: 1, low: 2 };
const EVENT_TONE = { deadline: 'red', meeting: 'orange', publish: 'blue', lainnya: 'green' };
const LEAD_STAGES = {
  baru: { get label() { return tr('Baru'); }, tone: 'muted' }, dihubungi: { get label() { return tr('Dihubungi'); }, tone: 'blue' },
  penawaran: { get label() { return tr('Penawaran'); }, tone: 'gold' }, negosiasi: { get label() { return tr('Negosiasi'); }, tone: 'orange' },
  menang: { get label() { return tr('Menang'); }, tone: 'green' }, kalah: { get label() { return tr('Kalah'); }, tone: 'red' }
};
const LEAD_ORDER = ['baru', 'dihubungi', 'penawaran', 'negosiasi', 'menang'];
const LEAD_ACTIVE_STAGES = ['baru', 'dihubungi', 'penawaran', 'negosiasi'];
const LEAD_SOURCES = ['Referral', 'Instagram', 'Website', 'Networking', 'Klien lama', 'Lainnya'];
const OFFER_STATUS = {
  draft: { get label() { return tr('Draft'); }, tone: 'muted' }, terkirim: { get label() { return tr('Terkirim'); }, tone: 'blue' },
  diterima: { get label() { return tr('Diterima'); }, tone: 'green' }, ditolak: { get label() { return tr('Ditolak'); }, tone: 'red' }
};
const OFFER_ORDER = ['draft', 'terkirim', 'diterima', 'ditolak'];

/* ---------- icons ---------- */
const ICONS = {
  dashboard: '<rect x="3" y="3" width="7" height="7" rx="1.6"/><rect x="14" y="3" width="7" height="7" rx="1.6"/><rect x="3" y="14" width="7" height="7" rx="1.6"/><rect x="14" y="14" width="7" height="7" rx="1.6"/>',
  folder: '<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  tasks: '<path d="M8 6h13M8 12h13M8 18h13"/><path d="M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M16 3v4M8 3v4M3 10h18"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  wallet: '<path d="M3 7a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M3 8h18"/><path d="M16 12h4v4h-4a2 2 0 0 1 0-4z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
  x: '<path d="M18 6L6 18M6 6l12 12"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  chevronRight: '<path d="M9 6l6 6-6 6"/>',
  chevronLeft: '<path d="M15 6l-6 6 6 6"/>',
  arrowRight: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  arrowUpRight: '<path d="M7 17L17 7M8 7h9v9"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  upload: '<path d="M12 21V9M7 14l5-5 5 5M4 3h16"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.9l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.9-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.9.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.9 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.9l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.9.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.9-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.9V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  fileText: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
  briefcase: '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 13h20"/>',
  send: '<path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4z"/>',
  userPlus: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  person: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
  cloud: '<path d="M6 17h12a4 4 0 0 0 0-8 5 5 0 0 0-9.5-2A4 4 0 0 0 6 17z" fill="currentColor" stroke="none"/><circle cx="10" cy="13" r="1.3" fill="#fff" stroke="none"/><circle cx="14" cy="13" r="1.3" fill="#fff" stroke="none"/>',
  eyes: '<ellipse cx="9" cy="12" rx="1.3" ry="2.1" fill="currentColor" stroke="none"/><ellipse cx="15" cy="12" rx="1.3" ry="2.1" fill="currentColor" stroke="none"/>',
  catface: '<path d="M7 8L5 4l4 2M17 8l2-4-4 2" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12" cy="13" r="5.5" fill="currentColor" stroke="none"/><circle cx="9.5" cy="12" r="1.5" fill="#fff" stroke="none"/><circle cx="14.5" cy="12" r="1.5" fill="#fff" stroke="none"/><circle cx="9.5" cy="12" r=".6" fill="#333" stroke="none"/><circle cx="14.5" cy="12" r=".6" fill="#333" stroke="none"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/>',
  edit: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  phone: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2z"/>',
  trendUp: '<path d="M3 17l6-6 4 4 8-8"/><path d="M14 7h7v7"/>',
  alert: '<path d="M10.3 3.9L1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9v4M12 17h.01"/>',
  check: '<path d="M20 6L9 17l-5-5"/>',
  sparkles: '<path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/>',
  penTool: '<path d="M12 19l7-7 3 3-7 7z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18z"/><path d="M2 2l7.6 7.6"/><circle cx="11" cy="11" r="2"/>',
  megaphone: '<path d="M3 11l18-7v16L3 13z"/><path d="M11.6 16.8a3 3 0 1 1-5.8-1.6"/>',
  message: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-4-1L3 20l1.2-4.1a8.4 8.4 0 1 1 16.8-4.4z"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  play: '<path d="M7 4l13 8-13 8z"/>',
  layers: '<path d="M12 2l10 5-10 5L2 7z"/><path d="M2 12l10 5 10-5M2 17l10 5 10-5"/>',
  receipt: '<path d="M5 3v18l2-1.5L9 21l2-1.5L13 21l2-1.5L17 21l2-1.5V3l-2 1.5L15 3l-2 1.5L11 3 9 4.5 7 3z"/><path d="M9 8h6M9 12h6M9 16h4"/>',
  repeat: '<path d="M17 2l4 4-4 4"/><path d="M3 11v-1a4 4 0 0 1 4-4h14"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v1a4 4 0 0 1-4 4H3"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 0 1-3.4 0"/>',
  activity: '<path d="M3 12h4l2 7 4-14 2 7h6"/>',
  shield: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="M9 12l2 2 4-4"/>',
  lock: '<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>'
};
function icon(name, size = 18, cls = '') {
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ICONS.target}</svg>`;
}

/* ---------- small helpers ---------- */
function pad(n) { return String(n).padStart(2, '0'); }
function toISO(d) { return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; }
function parseISO(s) { const p = String(s || '').split('-').map(Number); return new Date(p[0] || 1970, (p[1] || 1) - 1, p[2] || 1); }
function todayISO() { return toISO(new Date()); }
function addDays(n, from) { const d = from ? new Date(from) : new Date(); d.setDate(d.getDate() + n); return toISO(d); }
function dayDiff(a, b) { return Math.round((parseISO(a) - parseISO(b)) / 86400000); }
function monthKey(iso) { return String(iso || '').slice(0, 7); }
function fmtShort(iso) { const d = parseISO(iso); return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]}`; }
function fmtMedium(iso) { const d = parseISO(iso); return `${DAYS_SHORT[d.getDay()]}, ${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`; }
function fmtLong(iso) { const d = parseISO(iso); return `${DAYS_LONG[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`; }
function uid(prefix) { return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`; }
function esc(v) {
  return String(v == null ? '' : v).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}
const NF = new Intl.NumberFormat('id-ID');
function fmtRp(n) { return 'Rp ' + NF.format(Math.round(Number(n) || 0)); }
function dec1(v) { return (Math.round(v * 10) / 10).toLocaleString(lang === 'en' ? 'en-US' : 'id-ID', { maximumFractionDigits: 1 }); }
function fmtCompact(n) {
  n = Number(n) || 0;
  const sign = n < 0 ? '−' : '';
  n = Math.abs(n);
  if (n >= 1e9) return `${sign}Rp ${dec1(n / 1e9)} ${lang === 'en' ? 'B' : 'M'}`;
  if (n >= 1e6) return `${sign}Rp ${dec1(n / 1e6)} ${lang === 'en' ? 'M' : 'jt'}`;
  if (n >= 1e3) return `${sign}Rp ${dec1(n / 1e3)} ${lang === 'en' ? 'K' : 'rb'}`;
  return `${sign}Rp ${NF.format(n)}`;
}
function initials(name) {
  const p = String(name || '').trim().split(/\s+/).filter(Boolean);
  if (!p.length) return '?';
  return (p[0][0] + (p[1] ? p[1][0] : '')).toUpperCase();
}
function greeting() {
  const h = new Date().getHours();
  if (h < 11) return tr('Selamat pagi');
  if (h < 15) return tr('Selamat siang');
  if (h < 18) return tr('Selamat sore');
  return tr('Selamat malam');
}

/* ---------- seed data ---------- */
function seedData() {
  const now = new Date();
  const y = now.getFullYear();
  const m = now.getMonth();
  const dom = now.getDate();
  const cur = back => toISO(new Date(y, m, Math.max(1, dom - back)));
  const prev = (offset, day) => toISO(new Date(y, m + offset, day));
  const h = n => addDays(n);

  const team = [
    { id: 'u1', name: 'Raka Pratama', role: 'Studio Lead', email: 'raka@gecreativ.id', initials: 'RP', bg: '#ffe3cf', fg: '#9a3e06', avatarId: 'avatar-1' },
    { id: 'u2', name: 'Nadia Prameswari', role: 'Art Director', email: 'nadia@gecreativ.id', initials: 'NP', bg: '#e6e9fd', fg: '#3444b8', avatarId: 'avatar-2' },
    { id: 'u3', name: 'Bima Saputra', role: 'Motion Designer', email: 'bima@gecreativ.id', initials: 'BS', bg: '#e3f3ea', fg: '#25704c', avatarId: 'avatar-3' },
    { id: 'u4', name: 'Cinta Maharani', role: 'Copywriter', email: 'cinta@gecreativ.id', initials: 'CM', bg: '#fbe1e9', fg: '#9e3656', avatarId: 'avatar-4' },
    { id: 'u5', name: 'Yoga Ardiansyah', role: 'Account Manager', email: 'yoga@gecreativ.id', initials: 'YA', bg: '#fbf2dd', fg: '#8f6818', avatarId: 'avatar-5' }
  ];

  const clients = [
    { id: 'c1', name: 'Kopi Senja', industry: 'F&B — Coffee Shop', contact: 'Dinda Larasati', email: 'dinda@kopisenja.id', phone: '0812-3456-7801', status: 'aktif', since: y - 1, bg: '#fde7d8', fg: '#b24e08', notes: 'Klien retainer brand dan kampanye. Menyukai arah visual hangat, editorial, dan dekat dengan cerita pelanggan.' },
    { id: 'c2', name: 'Loka Living', industry: 'Interior & Furnitur', contact: 'Aditya Wirawan', email: 'aditya@lokliving.id', phone: '0813-9021-4412', status: 'aktif', since: y - 1, bg: '#e3f3ea', fg: '#25704c', notes: 'Fokus pada konten edukasi produk dan video profil. Approval desain melalui tim marketing internal.' },
    { id: 'c3', name: 'Nara Skincare', industry: 'Beauty & Wellness', contact: 'Salsabila Putri', email: 'sasa@naraskincare.co.id', phone: '0857-2210-8890', status: 'aktif', since: y, bg: '#fbe1e9', fg: '#9e3656', notes: 'Peluncuran serum baru. Butuh kampanye lintas kanal: key visual, video pendek, dan iklan berbayar.' },
    { id: 'c4', name: 'Bumi Karya', industry: 'Properti & Konstruksi', contact: 'Hendra Gunawan', email: 'hendra@bumikarya.co.id', phone: '0811-7788-201', status: 'prospek', since: y, bg: '#e6e9fd', fg: '#3444b8', notes: 'Prospek website company profile. Penawaran sudah disetujui, menunggu kickoff bersama tim internal.' },
    { id: 'c5', name: 'Ruang Rasa', industry: 'F&B — Restoran', contact: 'Maya Anggraini', email: 'maya@ruangrasa.id', phone: '0821-4455-9901', status: 'aktif', since: y - 1, bg: '#fbf2dd', fg: '#8f6818', notes: 'Proyek identitas visual selesai. Potensi kerja sama untuk desain menu musiman kuartal depan.' },
    { id: 'c6', name: 'Aroma Nusantara', industry: 'F&B — Rempah & Bumbu', contact: 'Maya Lestari', email: 'maya@aromanusantara.id', phone: '0857-1122-9080', status: 'aktif', since: y, bg: '#eae4fb', fg: '#5b3ca8', notes: 'Klien dari CRM. Menunggu persetujuan penawaran paket konten sosial.' },
    { id: 'c7', name: 'Bengkel Kustom Andi', industry: 'Otomotif & Bengkel', contact: 'Andi Wijaya', email: 'andi@bengkelkustom.id', phone: '0821-4455-7712', status: 'aktif', since: y, bg: '#e3f3ea', fg: '#25704c', notes: 'Klien baru dari CRM. Fokus pada foto produk dan konten media sosial.' }
  ];

  const projects = [
    { id: 'p1', name: 'Rebranding Kopi Senja', clientId: 'c1', category: 'Brand Identity', status: 'produksi', startDate: h(-24), deadline: h(6), budget: 28000000, team: ['u1', 'u2', 'u4'], description: 'Peremajaan identitas visual Kopi Senja: logo, palet warna, tipografi, aplikasi kemasan, dan panduan merek untuk seluruh cabang.' },
    { id: 'p2', name: 'Peluncuran Nara Glow Serum', clientId: 'c3', category: 'Kampanye', status: 'produksi', startDate: h(-12), deadline: h(14), budget: 35000000, team: ['u1', 'u2', 'u3', 'u4'], description: 'Kampanye digital peluncuran serum baru: key visual, video teaser, salinan iklan, dan pelacakan performa Meta Ads.' },
    { id: 'p3', name: 'Konten Sosial Januari', clientId: 'c2', category: 'Media Sosial', status: 'review', startDate: h(-9), deadline: h(3), budget: 12000000, team: ['u2', 'u4', 'u5'], description: 'Perencanaan dan produksi 20 konten feed serta story untuk Januari, termasuk jadwal publikasi dan laporan performa.' },
    { id: 'p4', name: 'Website Company Profile', clientId: 'c4', category: 'Website', status: 'briefing', startDate: h(-3), deadline: h(21), budget: 24000000, team: ['u1', 'u2', 'u3', 'u4'], description: 'Desain dan pengembangan website profil perusahaan Bumi Karya: struktur halaman, copywriting, kurasi aset, dan prototipe.' },
    { id: 'p5', name: 'Identitas Visual Ruang Rasa', clientId: 'c5', category: 'Brand Identity', status: 'selesai', startDate: h(-48), deadline: h(-8), budget: 18500000, team: ['u1', 'u2'], description: 'Perancangan identitas visual Ruang Rasa dari logo, sistem warna, tipografi, hingga template menu dan media sosial.' },
    { id: 'p6', name: 'Video Profil Loka Living', clientId: 'c2', category: 'Video', status: 'selesai', startDate: h(-55), deadline: h(-18), budget: 15000000, team: ['u1', 'u3'], description: 'Produksi video profil perusahaan berdurasi 90 detik: konsep, storyboard, pengambilan gambar, editing, dan penyerahan aset.' },
    { id: 'p7', name: 'Iklan Akhir Tahun Kopi Senja', clientId: 'c1', category: 'Kampanye', status: 'review', startDate: h(-8), deadline: h(2), budget: 9000000, team: ['u1', 'u2', 'u3'], description: 'Kampanye iklan akhir tahun: enam varian kreatif, pemasangan Meta Ads, pemantauan performa, dan laporan mingguan.' }
  ];

  const T = (id, title, projectId, assigneeId, status, priority, dueOffset, doneOffset = null, notes = '') => ({
    id, title, projectId, assigneeId, status, priority, due: h(dueOffset), notes,
    completedAt: status === 'done' ? h(doneOffset === null ? dueOffset : doneOffset) : null
  });
  const tasks = [
    T('t1', 'Eksplorasi 3 arah logo', 'p1', 'u2', 'done', 'high', -14, -15),
    T('t2', 'Palet warna & tipografi', 'p1', 'u2', 'done', 'medium', -9, -8),
    T('t3', 'Desain aplikasi kemasan', 'p1', 'u2', 'progress', 'high', 1),
    T('t4', 'Finalisasi brand guideline', 'p1', 'u4', 'todo', 'medium', 4),
    T('t5', 'Presentasi konsep ke klien', 'p1', 'u1', 'review', 'high', 0),
    T('t6', 'Riset kompetitor & moodboard', 'p2', 'u4', 'done', 'medium', -7, -7),
    T('t7', 'Desain key visual 4:5', 'p2', 'u2', 'review', 'high', 0),
    T('t8', 'Storyboard video teaser', 'p2', 'u3', 'progress', 'high', 2),
    T('t9', 'Setup pelacakan Meta Ads', 'p2', 'u1', 'todo', 'medium', 5),
    T('t10', 'Copy iklan 3 varian', 'p2', 'u4', 'todo', 'medium', 3),
    T('t11', 'Content plan 20 postingan', 'p3', 'u4', 'done', 'high', -6, -6),
    T('t12', 'Desain feed batch 1', 'p3', 'u2', 'done', 'medium', -2, -1),
    T('t13', 'Caption & hashtag batch 2', 'p3', 'u4', 'review', 'medium', 0),
    T('t14', 'Jadwalkan publikasi minggu 1', 'p3', 'u5', 'todo', 'low', 1),
    T('t15', 'Wawancara kebutuhan klien', 'p4', 'u1', 'done', 'high', -2, -2),
    T('t16', 'Susun sitemap & wireframe', 'p4', 'u2', 'progress', 'high', -1),
    T('t17', 'Tulis copy halaman utama', 'p4', 'u4', 'todo', 'medium', 6),
    T('t18', 'Kurasi aset foto & video', 'p4', 'u3', 'todo', 'low', 8),
    T('t19', 'Moodboard & riset visual', 'p5', 'u2', 'done', 'medium', -35, -35),
    T('t20', 'Desain logo & sistem identitas', 'p5', 'u2', 'done', 'high', -25, -24),
    T('t21', 'Brand guideline akhir', 'p5', 'u1', 'done', 'medium', -12, -13),
    T('t22', 'Concept & storyboard', 'p6', 'u3', 'done', 'medium', -40, -40),
    T('t23', 'Produksi & editing video', 'p6', 'u3', 'done', 'high', -25, -25),
    T('t24', 'Serah terima aset', 'p6', 'u1', 'done', 'low', -20, -20),
    T('t25', 'Riset audiens & keyword', 'p7', 'u5', 'done', 'medium', -6, -6),
    T('t26', 'Desain 6 varian iklan', 'p7', 'u2', 'done', 'high', -4, -3),
    T('t27', 'Review performa kreatif', 'p7', 'u1', 'review', 'high', 0),
    T('t28', 'Laporan performa mingguan', 'p7', 'u5', 'todo', 'low', 2)
  ];
  ensureTaskOrder(tasks);

  const invoices = [
    { id: 'i1', number: `INV-${y}-041`, clientId: 'c5', projectId: 'p5', amount: 18500000, issued: cur(10), due: addDays(2), status: 'lunas', paidDate: cur(5) },
    { id: 'i2', number: `INV-${y}-042`, clientId: 'c2', projectId: 'p3', amount: 8000000, issued: cur(4), due: h(8), status: 'lunas', paidDate: cur(1) },
    { id: 'i3', number: `INV-${y}-043`, clientId: 'c3', projectId: 'p2', amount: 17500000, issued: cur(6), due: h(4), status: 'terkirim', paidDate: null },
    { id: 'i4', number: `INV-${y}-044`, clientId: 'c4', projectId: 'p4', amount: 12000000, issued: h(-9), due: h(-2), status: 'terkirim', paidDate: null },
    { id: 'i5', number: `INV-${y}-045`, clientId: 'c1', projectId: 'p1', amount: 14000000, issued: h(-3), due: h(10), status: 'terkirim', paidDate: null },
    { id: 'i6', number: `INV-${y}-046`, clientId: 'c2', projectId: 'p3', amount: 4000000, issued: todayISO(), due: h(14), status: 'draft', paidDate: null },
    { id: 'i7', number: `INV-${y}-040`, clientId: 'c2', projectId: '', amount: 21000000, issued: prev(-1, 4), due: prev(-1, 18), status: 'lunas', paidDate: prev(-1, 16) },
    { id: 'i8', number: `INV-${y}-039`, clientId: 'c3', projectId: '', amount: 24000000, issued: prev(-2, 5), due: prev(-2, 19), status: 'lunas', paidDate: prev(-2, 17) },
    { id: 'i9', number: `INV-${y}-038`, clientId: 'c1', projectId: '', amount: 27500000, issued: prev(-3, 6), due: prev(-3, 20), status: 'lunas', paidDate: prev(-3, 18) },
    { id: 'i10', number: `INV-${y}-037`, clientId: 'c5', projectId: '', amount: 16000000, issued: prev(-4, 3), due: prev(-4, 17), status: 'lunas', paidDate: prev(-4, 15) },
    { id: 'i11', number: `INV-${y}-036`, clientId: 'c2', projectId: '', amount: 19000000, issued: prev(-5, 5), due: prev(-5, 19), status: 'lunas', paidDate: prev(-5, 17) }
  ];

  const X = (id, title, category, amount, date) => ({ id, title, category, amount, date, projectId: '' });
  const expenses = [
    X('x1', 'Iklan Meta Ads — Kopi Senja', 'Media', 3200000, cur(2)),
    X('x2', 'Lisensi stok foto & video', 'Produksi', 1850000, cur(3)),
    X('x3', 'Honor freelance motion designer', 'Tim', 4500000, cur(5)),
    X('x4', 'Sewa studio foto', 'Produksi', 2750000, cur(7)),
    X('x5', 'Langganan tools desain', 'Software', 1200000, cur(10)),
    X('x6', 'Produksi & operasional', 'Operasional', 12400000, prev(-1, 20)),
    X('x7', 'Media & iklan', 'Media', 11800000, prev(-2, 20)),
    X('x8', 'Honor tim & freelance', 'Tim', 14000000, prev(-3, 21)),
    X('x9', 'Produksi konten', 'Produksi', 10200000, prev(-4, 19)),
    X('x10', 'Operasional studio', 'Operasional', 9500000, prev(-5, 18))
  ];

  const E = (id, title, dateOffset, time, type, projectId = '') => ({ id, title, date: h(dateOffset), time, type, projectId });
  const events = [
    E('e1', 'Weekly studio check-in', 0, '09:30', 'meeting', ''),
    E('e2', 'Kickoff website Bumi Karya', 1, '11:00', 'meeting', 'p4'),
    E('e3', 'Review konten Loka Januari', 1, '15:00', 'meeting', 'p3'),
    E('e4', 'Presentasi konsep Kopi Senja', 2, '14:00', 'meeting', 'p1'),
    E('e5', 'Rapat evaluasi iklan akhir tahun', 3, '15:00', 'meeting', 'p7'),
    E('e6', 'Publish teaser Nara Glow', 4, '19:00', 'publish', 'p2'),
    E('e7', 'Mulai produksi konten Februari', 10, '09:00', 'lainnya', '')
  ];

  const leads = [
    { id: 'l1', name: 'Fitri Handayani', company: 'Kopi Pagi', email: 'fitri@kopipagi.id', phone: '0812-8801-2233', source: 'Instagram', stage: 'baru', value: 15000000, ownerId: 'u5', nextFollowUp: h(1), notes: 'Tertarik paket branding dan konten bulanan.', clientId: '', createdAt: h(-2) },
    { id: 'l2', name: 'Rangga Setiawan', company: 'Setia Properti', email: 'rangga@setiaproperti.id', phone: '0813-7702-1188', source: 'Referral', stage: 'dihubungi', value: 32000000, ownerId: 'u5', nextFollowUp: h(2), notes: 'Butuh company profile dan video tur properti.', clientId: '', createdAt: h(-6) },
    { id: 'l3', name: 'Maya Lestari', company: 'Aroma Nusantara', email: 'maya@aromanusantara.id', phone: '0857-1122-9080', source: 'Networking', stage: 'penawaran', value: 22000000, ownerId: 'u1', nextFollowUp: h(0), notes: 'Penawaran paket konten sosial sudah dikirim, menunggu keputusan.', clientId: 'c6', createdAt: h(-14) },
    { id: 'l4', name: 'Dewi Kartika', company: 'Klinik Sehat Prima', email: 'dewi@sehatprima.co.id', phone: '0811-9090-3344', source: 'Website', stage: 'negosiasi', value: 18000000, ownerId: 'u5', nextFollowUp: h(-1), notes: 'Sedang membandingkan ruang lingkup dengan vendor lain.', clientId: '', createdAt: h(-12) },
    { id: 'l5', name: 'Andi Wijaya', company: 'Bengkel Kustom Andi', email: 'andi@bengkelkustom.id', phone: '0821-4455-7712', source: 'Klien lama', stage: 'menang', value: 14000000, ownerId: 'u1', nextFollowUp: '', notes: 'Paket foto produk dan konten media sosial disetujui.', clientId: 'c7', createdAt: h(-22) },
    { id: 'l6', name: 'Sarah Amelia', company: 'Toko Bunga Amelia', email: 'sarah@bungaamelia.id', phone: '0812-3344-5566', source: 'Website', stage: 'kalah', value: 9000000, ownerId: 'u5', nextFollowUp: '', notes: 'Anggaran belum tersedia tahun ini. Tindak lanjuti kuartal depan.', clientId: '', createdAt: h(-20) }
  ];

  const Q = (id, num, title, clientId, leadId, projectId, invoiceId, category, status, issuedOffset, validOffset, items, notes = '') => ({
    id, number: `QUO-${y}-${num}`, title, clientId, leadId, projectId, invoiceId, category, status,
    issued: h(issuedOffset), validUntil: h(validOffset), notes, items
  });
  const offers = [
    Q('o1', '001', 'Paket Konten Sosial Aroma Nusantara', 'c6', 'l3', '', '', 'Media Sosial', 'terkirim', -2, 12, [
      { id: 'oi1', description: 'Desain 20 konten feed & story', qty: 20, price: 750000 },
      { id: 'oi2', description: 'Copywriting & jadwal publikasi', qty: 1, price: 4000000 },
      { id: 'oi3', description: 'Laporan performa bulanan', qty: 1, price: 3000000 }
    ], 'Termasuk revisi dua kali per batch konten.'),
    Q('o2', '002', 'Kampanye Peluncuran Nara Glow Serum', 'c3', '', 'p2', 'i3', 'Kampanye', 'diterima', -18, -4, [
      { id: 'oi4', description: 'Key visual & video teaser', qty: 1, price: 20000000 },
      { id: 'oi5', description: 'Copy iklan & laporan performa', qty: 1, price: 15000000 }
    ]),
    Q('o3', '003', 'Rebranding Kopi Senja Tahap 2', 'c1', '', '', '', 'Brand Identity', 'draft', 0, 14, [
      { id: 'oi6', description: 'Panduan kemasan & label', qty: 1, price: 12000000 },
      { id: 'oi7', description: 'Desain menu musiman', qty: 1, price: 6000000 }
    ]),
    Q('o4', '004', 'Video Profil Loka Living Series 2', 'c2', '', '', '', 'Video', 'ditolak', -25, -11, [
      { id: 'oi8', description: 'Produksi video profil 60 detik', qty: 1, price: 15000000 }
    ], 'Klien menunda produksi ke kuartal depan.'),
    Q('o5', '005', 'Website Company Profile Bumi Karya', 'c4', '', 'p4', 'i4', 'Website', 'diterima', -15, -1, [
      { id: 'oi9', description: 'Desain & pengembangan website', qty: 1, price: 20000000 },
      { id: 'oi10', description: 'Copywriting & kurasi aset', qty: 1, price: 4000000 }
    ])
  ];

  return {
    version: DATA_VERSION, profile: { name: 'Raka Pratama', role: 'Studio Lead', studio: 'GECREATIV', avatarId: DEFAULT_AVATAR_ID, photo: '' },
    team, clients, projects, tasks, invoices, expenses, events, leads, offers,
    reminders: { enabled: true, daysBefore: 3 }
  };
}

/* ---------- state ---------- */
let storageWarned = false;
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(state)); }
  catch (err) {
    if (!storageWarned) { storageWarned = true; showToast(tr('Data tidak dapat disimpan di browser ini.'), 'error'); }
  }
  if (api.enabled && api.user) scheduleServerSave();
}
function scheduleServerSave() {
  if (api.timer) clearTimeout(api.timer);
  api.timer = setTimeout(() => { api.timer = null; pushServerState(); }, 250);
}
async function apiRequest(path, options) {
  const opts = Object.assign({}, options || {});
  const headers = Object.assign({}, opts.headers || {});
  if (opts.body && !headers['Content-Type']) headers['Content-Type'] = 'application/json';
  if (api.token) headers.Authorization = 'Bearer ' + api.token;
  opts.headers = headers;
  opts.credentials = 'same-origin';
  let res = await fetch(path, opts);
  if (res.status === 401 && !(opts.noRetry)) {
    const ok = await refreshSession();
    if (ok) {
      opts.noRetry = true;
      if (api.token) opts.headers.Authorization = 'Bearer ' + api.token;
      res = await fetch(path, opts);
    }
  }
  return res;
}
async function refreshSession() {
  try {
    const res = await fetch('/api/auth/refresh', { method: 'POST', credentials: 'same-origin' });
    if (!res.ok) return false;
    const body = await res.json();
    api.token = body.accessToken;
    api.user = body.user;
    return true;
  } catch (err) { return false; }
}
async function loadServerState() {
  try {
    const res = await apiRequest('/api/state');
    if (!res.ok) throw new Error('state');
    const body = await res.json();
    if (!body.data) {
      let local = null;
      try { const raw = localStorage.getItem(STORE_KEY); if (raw) local = normalizeState(JSON.parse(raw)); } catch (err) { /* noop */ }
      if (!local) local = seedData();
      const mig = await apiRequest('/api/migrate', { method: 'POST', body: JSON.stringify({ data: local }) });
      if (!mig.ok) throw new Error('migrate');
      const res2 = await apiRequest('/api/state');
      const body2 = await res2.json();
      state = normalizeState(body2.data) || seedData();
      api.version = body2.version || 1;
    } else {
      state = normalizeState(body.data) || seedData();
      api.version = body.version || 0;
    }
    render();
    startNotificationPolling();
  } catch (err) {
    showToast(tr('Gagal memuat data dari server.'), 'error');
    state = load();
    render();
  }
}
async function syncStateFromServer() {
  const res = await apiRequest('/api/state');
  if (!res.ok) return false;
  const body = await res.json();
  if (body.data) {
    state = normalizeState(body.data) || state;
    api.version = body.version || api.version;
    render();
  }
  return true;
}
async function pushServerState() {
  if (!api.enabled || !api.user) return;
  const snapshot = JSON.parse(JSON.stringify(state));
  const version = api.version;
  try {
    const res = await apiRequest('/api/state', { method: 'PUT', body: JSON.stringify({ version, data: snapshot }) });
    if (res.status === 409) {
      const body = await res.json();
      api.version = body.version || api.version;
      const normalized = normalizeState(body.data);
      if (normalized) { state = normalized; render(); }
      showToast(tr('Data di server berubah. Memuat versi terbaru.'), 'error');
      return;
    }
    if (res.status === 401) { await logout(); return; }
    if (!res.ok) {
      const body = await res.json().catch(() => ({}));
      showToast(body.error || tr('Data gagal disimpan ke server.'), 'error');
      return;
    }
    const body = await res.json();
    api.version = body.version || api.version;
  } catch (err) {
    showToast(tr('Koneksi ke server gagal.'), 'error');
  }
}
async function handleLogin(form) {
  const fd = new FormData(form);
  const email = String(fd.get('email') || '').trim();
  const password = String(fd.get('password') || '');
  const errEl = document.getElementById('login-error');
  if (errEl) errEl.textContent = '';
  try {
    const res = await fetch('/api/auth/login', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) { if (errEl) errEl.textContent = body.error || tr('Login gagal.'); return; }
    api.token = body.accessToken;
    api.user = body.user;
    await loadServerState();
  } catch (err) {
    if (errEl) errEl.textContent = tr('Tidak dapat terhubung ke server.');
  }
}
async function handleRegister(form) {
  const fd = new FormData(form);
  const payload = {
    studioName: String(fd.get('studioName') || '').trim(),
    name: String(fd.get('name') || '').trim(),
    email: String(fd.get('email') || '').trim(),
    password: String(fd.get('password') || '')
  };
  const errEl = document.getElementById('register-error');
  if (errEl) errEl.textContent = '';
  try {
    const res = await fetch('/api/auth/register', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) { if (errEl) errEl.textContent = body.error || tr('Pendaftaran gagal.'); return; }
    api.token = body.accessToken;
    api.user = body.user;
    await loadServerState();
    showToast(tr('Ruang kerja berhasil dibuat.'));
  } catch (err) {
    if (errEl) errEl.textContent = tr('Tidak dapat terhubung ke server.');
  }
}
async function logout() {
  try { await fetch('/api/auth/logout', { method: 'POST', credentials: 'same-origin' }); } catch (err) { /* noop */ }
  if (notifyState.timer) { clearInterval(notifyState.timer); notifyState.timer = null; }
  api.token = null;
  api.user = null;
  api.version = 0;
  notifyState.open = false; notifyState.items = []; notifyState.unread = 0; notifyState.initialized = false;
  ui.notifPanel = false; ui.authMode = 'login';
  state = load();
  renderLogin();
}

/* ---------- notifications ---------- */
async function loadNotifications(silent) {
  if (!api.enabled || !api.user || !api.token) return;
  try {
    const res = await apiRequest('/api/notifications');
    if (!res.ok) return;
    const body = await res.json();
    notifyState.items = Array.isArray(body.notifications) ? body.notifications : [];
    notifyState.unread = Number(body.unread) || 0;
    notifyState.loading = false;
    notifyState.initialized = true;
    if (ui.notifPanel) render();
    else updateNotificationBadge();
    announceNotifications();
  } catch (err) { notifyState.loading = false; }
}
function startNotificationPolling() {
  if (notifyState.timer) clearInterval(notifyState.timer);
  notifyState.initialized = false;
  loadNotifications(true);
  notifyState.timer = setInterval(() => loadNotifications(true), 60000);
}
function updateNotificationBadge() {
  const btn = document.querySelector('[data-action="toggle-notifications"]');
  if (!btn) return;
  let badge = btn.querySelector('.notif-count');
  if (notifyState.unread > 0) {
    if (!badge) { badge = document.createElement('span'); badge.className = 'notif-count'; btn.appendChild(badge); }
    badge.textContent = notifyState.unread > 9 ? '9+' : String(notifyState.unread);
  } else if (badge) badge.remove();
}
function announceNotifications() {
  if (typeof Notification === 'undefined' || Notification.permission !== 'granted') return;
  const seen = notifyState.seenIds || (notifyState.seenIds = new Set());
  const firstRun = !notifyState.announcedOnce;
  notifyState.announcedOnce = true;
  for (const n of notifyState.items) {
    if (n.read || seen.has(n.id)) continue;
    seen.add(n.id);
    if (firstRun) continue;
    try { new Notification(n.title, { body: n.body, tag: n.id }); } catch (err) { /* noop */ }
  }
}
async function toggleNotifications() {
  ui.notifPanel = !ui.notifPanel;
  notifyState.open = ui.notifPanel;
  if (ui.notifPanel) {
    notifyState.loading = true;
    render();
    await loadNotifications(false);
  } else render();
}
async function readNotification(id) {
  if (!id) return;
  try { await apiRequest(`/api/notifications/${encodeURIComponent(id)}/read`, { method: 'POST' }); } catch (err) { /* noop */ }
  notifyState.items.forEach(n => { if (n.id === id) n.read = true; });
  notifyState.unread = notifyState.items.filter(n => !n.read).length;
}
async function openNotification(id, link) {
  await readNotification(id);
  ui.notifPanel = false; notifyState.open = false;
  if (link && link.startsWith('/#')) location.hash = link.slice(2);
  render();
  await loadNotifications(true);
}
async function markAllNotificationsRead() {
  try { await apiRequest('/api/notifications/read-all', { method: 'POST' }); } catch (err) { /* noop */ }
  notifyState.items.forEach(n => { n.read = true; });
  notifyState.unread = 0;
  render();
}
async function runRemindersNow() {
  if (!can('manageReminders')) { showToast(tr('Peran Anda tidak memiliki akses untuk aksi ini.'), 'error'); return; }
  try {
    const res = await apiRequest('/api/notifications/run', { method: 'POST' });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) { showToast(body.error || tr('Gagal menjalankan pengingat.'), 'error'); return; }
    showToast(tr('Pengingat selesai dijalankan. {n} pengingat baru.', { n: body.created || 0 }));
    await loadNotifications(true);
    render();
  } catch (err) { showToast(tr('Koneksi ke server gagal.'), 'error'); }
}
async function enableBrowserNotifications() {
  if (typeof Notification === 'undefined') { showToast(tr('Browser ini tidak mendukung notifikasi.'), 'error'); return; }
  try {
    const perm = await Notification.requestPermission();
    if (perm === 'granted') showToast(tr('Notifikasi browser diaktifkan.'));
    else showToast(tr('Izin notifikasi browser ditolak.'), 'error');
  } catch (err) { showToast(tr('Gagal meminta izin notifikasi.'), 'error'); }
}
async function changePassword(fd) {
  const currentPassword = String(fd.get('currentPassword') || '');
  const newPassword = String(fd.get('newPassword') || '');
  if (newPassword.length < 6) { showToast(tr('Kata sandi baru minimal 6 karakter.'), 'error'); return; }
  const wasRequired = Boolean(api.user && api.user.mustChangePassword);
  const errEl = document.getElementById('login-error');
  try {
    const res = await apiRequest('/api/auth/change-password', { method: 'POST', body: JSON.stringify({ currentPassword, newPassword }) });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      if (errEl) errEl.textContent = body.error || tr('Gagal mengubah kata sandi.');
      showToast(body.error || tr('Gagal mengubah kata sandi.'), 'error');
      return;
    }
    api.token = body.accessToken;
    api.user = body.user;
    showToast(tr('Kata sandi berhasil diubah.'));
    if (wasRequired) render();
  } catch (err) {
    if (errEl) errEl.textContent = tr('Koneksi ke server gagal.');
    showToast(tr('Koneksi ke server gagal.'), 'error');
  }
}
function renderLoginChart() {
  const labels = [];
  const d = new Date();
  for (let i = 5; i >= 0; i--) {
    const dd = new Date(d.getFullYear(), d.getMonth() - i, 1);
    labels.push(MONTHS_SHORT[dd.getMonth()]);
  }
  const values = [14, 9, 21, 13, 19, 48];
  const W = 560, H = 230, padX = 12, padTop = 40, padBottom = 16;
  const max = Math.max(1, ...values);
  const n = values.length;
  const x = i => padX + (n === 1 ? (W - padX * 2) / 2 : i * (W - padX * 2) / (n - 1));
  const y = v => padTop + (1 - v / max) * (H - padTop - padBottom);
  const pts = values.map((v, i) => [x(i), y(v)]);
  const line = smoothPath(pts);
  const base = H - padBottom;
  const area = `${line} L ${pts[n - 1][0].toFixed(1)} ${base} L ${pts[0][0].toFixed(1)} ${base} Z`;
  const last = pts[n - 1];
  const tipLeft = Math.min(91, Math.max(9, last[0] / W * 100));
  const svg = `<div class="login-area-chart">
    <div class="login-area-plot">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(tr('Grafik pendapatan 6 bulan terakhir'))}">
        <defs>
          <linearGradient id="loginAreaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2563eb" stop-opacity=".35"/>
            <stop offset="100%" stop-color="#2563eb" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${base}" x2="${W - padX}" y2="${base}" stroke="rgba(255,255,255,.25)" stroke-width="1"/>
        <path d="${area}" fill="url(#loginAreaFill)"/>
        <path d="${line}" fill="none" stroke="#2563eb" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="${last[0].toFixed(1)}" y1="${last[1].toFixed(1)}" x2="${last[0].toFixed(1)}" y2="${base}" stroke="rgba(37,99,235,.35)" stroke-width="1" stroke-dasharray="3 4"/>
        <circle class="login-area-marker" cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="5" fill="#fff" stroke="#2563eb" stroke-width="2.6"/>
      </svg>
      <span class="login-area-tip" style="left:${tipLeft.toFixed(1)}%;top:${(last[1] / H * 100).toFixed(1)}%">${esc(tr('puncak'))}</span>
    </div>
    <div class="login-area-labels">${labels.map(l => `<span>${esc(l)}</span>`).join('')}</div>
  </div>`;
  return `<div class="login-portfolio" aria-hidden="true">
    <div class="login-portfolio-top">
      <div>
        <div class="login-portfolio-label">${esc(tr('Simulasi pertumbuhan 6 bulan'))}</div>
        <div class="login-portfolio-value">Rp 0 jt</div>
        <div class="login-portfolio-sub">${esc(tr('target naik setiap bulan'))}</div>
      </div>
      <div class="login-portfolio-badge">+548%</div>
    </div>
    ${svg}
    <div class="login-portfolio-foot">
      <span>${esc(tr('Bertumbuh setiap bulan'))}</span>
    </div>
  </div>`;
}
function animateLoginChart() {
  const valueEl = document.querySelector('.login-portfolio-value');
  const path = document.querySelector('.login-area-chart path[stroke="#2563eb"]');
  const tip = document.querySelector('.login-area-tip');
  const marker = document.querySelector('.login-area-marker');
  const W = 560, H = 230;
  if (tip) tip.style.opacity = '0';
  let len = 0;
  if (path) {
    try { len = path.getTotalLength(); } catch (e) { len = 0; }
    if (len) {
      path.style.strokeDasharray = String(len);
      path.style.strokeDashoffset = String(len);
      path.style.transition = 'stroke-dashoffset 1.8s ease-out';
      requestAnimationFrame(() => { path.style.strokeDashoffset = '0'; });
    }
  }
  if (valueEl) {
    const target = 1000000000;
    const duration = 1800;
    const start = performance.now();
    function tick(now) {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = Math.round(target * eased);
      valueEl.textContent = val >= 1000000000 ? 'Rp 1 Miliar' : ('Rp ' + Math.round(val / 1000000) + ' jt');
      if (len && path) {
        const pt = path.getPointAtLength(len * t);
        if (marker) { marker.setAttribute('cx', pt.x.toFixed(1)); marker.setAttribute('cy', pt.y.toFixed(1)); }
        if (tip) {
          tip.style.left = (pt.x / W * 100).toFixed(1) + '%';
          tip.style.top = (pt.y / H * 100).toFixed(1) + '%';
        }
      }
      if (t < 1) requestAnimationFrame(tick);
      else {
        valueEl.textContent = 'Rp 1 Miliar';
        if (tip) { tip.style.transition = 'opacity .5s ease'; tip.style.opacity = '1'; }
      }
    }
    requestAnimationFrame(tick);
  }
}
function renderLogin() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="login-screen">
      <div class="login-shell">
        <div class="login-left">
          <div class="login-brandmark">
            <span class="login-brandname">Geflow<span class="login-branddot">.</span></span>
            <span class="login-brandsub">created by gecreativ</span>
          </div>
          <h1 class="login-title">${esc(tr(ui.authMode === 'register' ? 'Buat ruang kerja baru' : 'Login to your account'))}</h1>
          <p class="login-note">${esc(tr(ui.authMode === 'register' ? 'Isi data studio. Anda menjadi CEO pertama dan bisa mengundang tim setelah masuk.' : 'Gunakan akun yang diberikan oleh CEO.'))}</p>
          <button type="button" class="login-google" id="google-login-btn"${ui.authMode === 'register' ? ' hidden' : ''}>
            <svg width="18" height="18" viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>
            ${esc(tr('Continue with Google'))}
          </button>
          <div class="login-divider"${ui.authMode === 'register' ? ' hidden' : ''}><span>${esc(tr('atau'))}</span></div>
          <form id="login-form" class="login-form"${ui.authMode === 'register' ? ' hidden' : ''}>
            <label>${esc(tr('Email'))}<input class="input" name="email" type="email" required autocomplete="username" placeholder="nama@gecreativ.id" /></label>
            <label>${esc(tr('Kata sandi'))}<input class="input" name="password" type="password" required autocomplete="current-password" placeholder="••••••••" /></label>
            <div id="login-error" class="login-error" role="alert"></div>
            <button type="submit" class="btn btn-primary login-submit">${esc(tr('Masuk'))}</button>
          </form>
          <form id="register-form" class="login-form"${ui.authMode === 'register' ? '' : ' hidden'}>
            <label>${esc(tr('Nama studio'))}<input class="input" name="studioName" type="text" required placeholder="${esc(tr('Contoh: Studio Kreatif Anda'))}" /></label>
            <label>${esc(tr('Nama lengkap'))}<input class="input" name="name" type="text" required autocomplete="name" placeholder="${esc(tr('Contoh: Nama Anda'))}" /></label>
            <label>${esc(tr('Email'))}<input class="input" name="email" type="email" required autocomplete="username" placeholder="nama@studio.id" /></label>
            <label>${esc(tr('Kata sandi'))}<input class="input" name="password" type="password" required minlength="6" autocomplete="new-password" placeholder="${esc(tr('Minimal 6 karakter'))}" /></label>
            <div id="register-error" class="login-error" role="alert"></div>
            <button type="submit" class="btn btn-primary login-submit">${esc(tr('Buat ruang kerja'))}</button>
          </form>
          <button type="button" class="login-switch" data-action="toggle-auth-mode">${esc(tr(ui.authMode === 'register' ? 'Sudah punya akun? Masuk' : 'Belum punya ruang kerja? Daftarkan studio'))}</button>
        </div>
        <div class="login-right">
          <div class="login-right-mid">
            <p class="login-valueprop">${esc(tr('Kelola proyek, tim, dan keuangan studio kreatif dalam satu ruang kerja.'))}</p>
            ${renderLoginChart()}
          </div>
          <div class="login-right-bottom">
            <a href="mailto:gadriecreative@gmail.com">${esc(tr('Bantuan'))}</a>
            <a href="#">${esc(tr('Kebijakan privasi'))}</a>
            <a href="#">${esc(tr('Ketentuan'))}</a>
          </div>
          <div class="login-grain" aria-hidden="true"></div>
        </div>
      </div>
    </div>`;
  const gb = app.querySelector('#google-login-btn');
  if (gb) gb.addEventListener('click', async () => {
    try {
      const r = await fetch('/api/auth/google');
      const j = await r.json();
      if (j && j.url) { window.location.href = j.url; }
      else showToast(j && j.error ? j.error : tr('Login dengan Google belum diaktifkan.'), 'error');
    } catch (e) { showToast(tr('Login dengan Google belum diaktifkan.'), 'error'); }
  });  const first = app.querySelector('input[name="email"]');
  if (first) first.focus();
  animateLoginChart();
}
function renderPasswordChange() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <div class="login-screen">
      <div class="login-shell">
        <div class="login-left">
          <div class="login-brandmark">
            <span class="login-brandname">Geflow<span class="login-branddot">.</span></span>
            <span class="login-brandsub">created by gecreativ</span>
          </div>
          <h1 class="login-title">${esc(tr('Ubah kata sandi sementara'))}</h1>
          <p class="login-note">${esc(tr('Kata sandi Anda masih sementara. Ubah sekarang sebelum menggunakan aplikasi.'))}</p>
          <form id="password-form" class="login-form">
            <label>${esc(tr('Kata sandi saat ini'))}<input class="input" name="currentPassword" type="password" required autocomplete="current-password" /></label>
            <label>${esc(tr('Kata sandi baru'))}<input class="input" name="newPassword" type="password" required minlength="6" autocomplete="new-password" /></label>
            <div id="login-error" class="login-error" role="alert"></div>
            <button type="submit" class="btn btn-primary login-submit">${esc(tr('Ubah kata sandi'))}</button>
          </form>
        </div>
        <div class="login-right">
          <div class="login-right-mid">
            <p class="login-valueprop">${esc(tr('Kelola proyek, tim, dan keuangan studio kreatif dalam satu ruang kerja.'))}</p>
            ${renderLoginChart()}
          </div>
          <div class="login-right-bottom">
            <a href="mailto:gadriecreative@gmail.com">${esc(tr('Bantuan'))}</a>
            <a href="#">${esc(tr('Kebijakan privasi'))}</a>
            <a href="#">${esc(tr('Ketentuan'))}</a>
          </div>
          <div class="login-grain" aria-hidden="true"></div>
        </div>
      </div>
    </div>`;
  const first = app.querySelector('input[name="currentPassword"]');
  if (first) first.focus();
  animateLoginChart();
}
function load() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const migrated = normalizeState(JSON.parse(raw));
      if (migrated) return migrated;
    }
  } catch (err) { /* abaikan, pakai data contoh */ }
  return seedData();
}
let state = load();
const api = { enabled: false, token: null, user: null, version: 0, timer: null, saving: false };
const notifyState = { open: false, items: [], unread: 0, loading: false, initialized: false, timer: null };
function can(perm) {
  if (!api.enabled || !api.user) return true;
  if (api.user.permissions) return Boolean(api.user.permissions[perm]);
  return api.user.systemRole === 'ceo';
}
function roleLabel(role) { return tr(ROLE_LABELS[role] || role || 'Anggota'); }
let pendingAfterRoute = null;
let dragTaskId = null;
let dragPlaceholder = null;
let dragCardHeight = 0;
let dragOverCol = null;

function parseHash() {
  const r = location.hash.replace(/^#\/?/, '').split('?')[0];
  if (LEGACY_ROUTES[r]) return { route: LEGACY_ROUTES[r][0], view: LEGACY_ROUTES[r][1] };
  return { route: ROUTES.includes(r) ? r : 'dashboard', view: null };
}
const initialRoute = parseHash();
const ui = {
  route: initialRoute.route,
  studioView: initialRoute.view || 'papan',
  projectFilter: 'semua', projectQuery: '',
  clientQuery: '',
  taskProject: 'semua', taskAssignee: 'semua', taskQuery: '',
  invoiceFilter: 'semua',
  leadFilter: 'semua', leadQuery: '',
  offerFilter: 'semua', offerQuery: '',
  calMonth: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
  selectedDate: todayISO(),
  drawer: null, modal: null,
  sidebarOpen: false, searchOpen: false, searchQuery: '',
  authMode: 'login',
  auditFilter: 'semua',
  monitorData: null, monitorLoading: false, auditData: null, auditLoading: false, sessionsData: null, sessionsLoading: false,
  ownerData: null, ownerLoading: false, ownerQuery: '', ownerSort: 'activity', ownerDetail: null,
  notifPanel: false,
  chartRange: 6
};

/* ---------- data accessors & calculations ---------- */
function clientById(id) { return state.clients.find(c => c.id === id) || null; }
function projectById(id) { return state.projects.find(p => p.id === id) || null; }
function teamById(id) { return state.team.find(t => t.id === id) || null; }
function taskById(id) { return state.tasks.find(t => t.id === id) || null; }
function legacyTaskCompare(a, b) {
  return PRIO_RANK[a.priority] - PRIO_RANK[b.priority] || a.due.localeCompare(b.due);
}
function ensureTaskOrder(tasks) {
  TASK_ORDER.forEach(status => {
    const group = tasks.filter(t => t.status === status);
    if (!group.length) return;
    const ordered = group.filter(t => Number.isFinite(t.order));
    if (!ordered.length) {
      group.slice().sort(legacyTaskCompare).forEach((t, i) => { t.order = i; });
      return;
    }
    let next = Math.max(...ordered.map(t => t.order)) + 1;
    group.filter(t => !Number.isFinite(t.order)).forEach(t => { t.order = next++; });
  });
}
function compareTaskOrder(a, b) {
  const ao = Number.isFinite(a.order) ? a.order : Number.MAX_SAFE_INTEGER;
  const bo = Number.isFinite(b.order) ? b.order : Number.MAX_SAFE_INTEGER;
  return (ao - bo) || legacyTaskCompare(a, b);
}
function nextTaskOrder(status) {
  const orders = state.tasks.filter(t => t.status === status && Number.isFinite(t.order)).map(t => t.order);
  return orders.length ? Math.max(...orders) + 1 : 0;
}
function orderTaskInColumn(task, status, index) {
  const others = state.tasks.filter(x => x.status === status && x.id !== task.id).sort(compareTaskOrder);
  const at = index == null ? others.length : Math.max(0, Math.min(Number(index) || 0, others.length));
  others.splice(at, 0, task);
  others.forEach((x, i) => { x.order = i; });
}
function invoiceById(id) { return state.invoices.find(i => i.id === id) || null; }
function expenseById(id) { return state.expenses.find(x => x.id === id) || null; }
function eventById(id) { return state.events.find(ev => ev.id === id) || null; }
function leadById(id) { return state.leads.find(l => l.id === id) || null; }
function offerById(id) { return state.offers.find(o => o.id === id) || null; }
function projectTasks(pid) { return state.tasks.filter(t => t.projectId === pid); }
function clientName(id) { const c = clientById(id); return c ? c.name : tr('Tanpa klien'); }
function projectName(id) { const p = projectById(id); return p ? p.name : tr('Umum'); }
function assigneeName(id) { const t = teamById(id); return t ? t.name : tr('Belum ada PIC'); }
function byActiveDeadline(a, b) {
  const da = a.status === 'selesai' ? 1 : 0, db = b.status === 'selesai' ? 1 : 0;
  return da - db || a.deadline.localeCompare(b.deadline);
}
function offerTotal(o) {
  return (o && Array.isArray(o.items) ? o.items : []).reduce((s, it) => s + Math.max(0, Number(it.qty) || 0) * Math.max(0, Number(it.price) || 0), 0);
}
function crmSummary() {
  const active = state.leads.filter(l => LEAD_ACTIVE_STAGES.includes(l.stage));
  const won = state.leads.filter(l => l.stage === 'menang').length;
  const lost = state.leads.filter(l => l.stage === 'kalah').length;
  return {
    total: state.leads.length, active: active.length, pipeline: active.reduce((s, l) => s + (Number(l.value) || 0), 0),
    won, lost, winRate: won + lost ? Math.round(won / (won + lost) * 100) : null
  };
}
function offersSummary() {
  const sum = st => state.offers.filter(o => o.status === st).reduce((s, o) => s + offerTotal(o), 0);
  const accepted = state.offers.filter(o => o.status === 'diterima').length;
  const rejected = state.offers.filter(o => o.status === 'ditolak').length;
  return {
    total: state.offers.length, sentCount: state.offers.filter(o => o.status === 'terkirim').length,
    sentValue: sum('terkirim'), acceptedValue: sum('diterima'), accepted, rejected,
    winRate: accepted + rejected ? Math.round(accepted / (accepted + rejected) * 100) : null
  };
}
function memberStats(t) {
  const open = state.tasks.filter(x => x.assigneeId === t.id && x.status !== 'done').length;
  const done = state.tasks.filter(x => x.assigneeId === t.id && x.status === 'done').length;
  const projects = state.projects.filter(p => (p.team || []).includes(t.id) && p.status !== 'selesai').length;
  return { open, done, projects, load: Math.min(100, Math.round(open / 5 * 100)) };
}

function projectProgress(p) {
  if (!p) return 0;
  if (p.status === 'selesai') return 100;
  const ts = projectTasks(p.id);
  if (!ts.length) return 0;
  return Math.round(ts.filter(t => t.status === 'done').length / ts.length * 100);
}
function deadlineInfo(p) {
  if (p.status === 'selesai') return { label: tr('Selesai'), tone: 'green', diff: 0 };
  const diff = dayDiff(p.deadline, todayISO());
  if (diff < 0) return { label: tr('Terlambat {n} hari', { n: Math.abs(diff) }), tone: 'red', diff };
  if (diff === 0) return { label: tr('Hari ini'), tone: 'orange', diff };
  if (diff === 1) return { label: tr('Besok'), tone: 'orange', diff };
  return { label: tr('{n} hari lagi', { n: diff }), tone: diff <= 3 ? 'orange' : 'muted', diff };
}
function taskDueInfo(t) {
  const diff = dayDiff(t.due, todayISO());
  if (t.status === 'done') return { label: fmtShort(t.due), tone: 'done', diff };
  if (diff < 0) return { label: tr('Lewat {n} hr', { n: Math.abs(diff) }), tone: 'overdue', diff };
  if (diff === 0) return { label: tr('Hari ini'), tone: 'today', diff };
  if (diff === 1) return { label: tr('Besok'), tone: 'soon', diff };
  return { label: fmtShort(t.due), tone: 'normal', diff };
}
function invoiceState(inv) {
  if (inv.status === 'lunas') return { label: tr('Lunas'), tone: 'green' };
  if (inv.status === 'draft') return { label: tr('Draft'), tone: 'muted' };
  if (dayDiff(inv.due, todayISO()) < 0) return { label: tr('Lewat tenggat'), tone: 'red' };
  return { label: tr('Terkirim'), tone: 'blue' };
}
function overdueInvoices() {
  return state.invoices.filter(inv => inv.status === 'terkirim' && dayDiff(inv.due, todayISO()) < 0);
}
function financeSummary() {
  const now = new Date();
  const curKey = `${now.getFullYear()}-${pad(now.getMonth() + 1)}`;
  const prevD = new Date(now.getFullYear(), now.getMonth() - 1, 1);
  const prevKey = `${prevD.getFullYear()}-${pad(prevD.getMonth() + 1)}`;
  const monthOf = iso => monthKey(iso);
  const income = state.invoices.filter(i => i.status === 'lunas' && monthOf(i.paidDate || i.issued) === curKey).reduce((s, i) => s + Number(i.amount || 0), 0);
  const prevIncome = state.invoices.filter(i => i.status === 'lunas' && monthOf(i.paidDate || i.issued) === prevKey).reduce((s, i) => s + Number(i.amount || 0), 0);
  const expense = state.expenses.filter(x => monthOf(x.date) === curKey).reduce((s, x) => s + Number(x.amount || 0), 0);
  const receivable = state.invoices.filter(i => i.status === 'terkirim');
  const outstanding = receivable.reduce((s, i) => s + Number(i.amount || 0), 0);
  const overdue = overdueInvoices();
  const overdueAmount = overdue.reduce((s, i) => s + Number(i.amount || 0), 0);
  const draft = state.invoices.filter(i => i.status === 'draft');
  const paidCount = state.invoices.filter(i => i.status === 'lunas' && monthOf(i.paidDate || i.issued) === curKey).length;
  return {
    income, prevIncome, expense, net: income - expense, outstanding, overdueCount: overdue.length, overdueAmount,
    receivableCount: receivable.length, draftCount: draft.length, paidCount,
    monthExpenseCount: state.expenses.filter(x => monthOf(x.date) === curKey).length,
    growth: prevIncome > 0 ? Math.round((income - prevIncome) / prevIncome * 100) : null,
    margin: income > 0 ? Math.round((income - expense) / income * 100) : 0
  };
}
function monthlySeries(n = 6) {
  const now = new Date();
  const arr = [];
  for (let i = n - 1; i >= 0; i--) {
    const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const key = `${d.getFullYear()}-${pad(d.getMonth() + 1)}`;
    const income = state.invoices.filter(inv => inv.status === 'lunas' && monthKey(inv.paidDate || inv.issued) === key).reduce((s, inv) => s + Number(inv.amount || 0), 0);
    const expense = state.expenses.filter(x => monthKey(x.date) === key).reduce((s, x) => s + Number(x.amount || 0), 0);
    arr.push({ key, label: MONTHS_SHORT[d.getMonth()], income, expense });
  }
  return arr;
}
function getAgenda(daysAhead = 7) {
  const start = todayISO();
  const end = addDays(daysAhead);
  const items = [];
  state.events.forEach(ev => {
    if (ev.date >= start && ev.date <= end) {
      items.push({ kind: 'event', id: ev.id, date: ev.date, time: ev.time || '', type: ev.type, title: ev.title, projectId: ev.projectId || '' });
    }
  });
  state.projects.forEach(p => {
    if (p.status !== 'selesai' && p.deadline >= start && p.deadline <= end) {
      items.push({ kind: 'deadline', id: p.id, date: p.deadline, time: '', type: 'deadline', title: `Deadline ${p.name}`, projectId: p.id });
    }
  });
  items.sort((a, b) => a.date.localeCompare(b.date) || (a.time || '00:00').localeCompare(b.time || '00:00'));
  return items;
}
function getDayItems(iso) {
  const items = [];
  state.events.forEach(ev => {
    if (ev.date === iso) items.push({ kind: 'event', id: ev.id, date: ev.date, time: ev.time || '', type: ev.type, title: ev.title, projectId: ev.projectId || '' });
  });
  state.projects.forEach(p => {
    if (p.status !== 'selesai' && p.deadline === iso) items.push({ kind: 'deadline', id: p.id, date: p.deadline, time: '', type: 'deadline', title: `Deadline ${p.name}`, projectId: p.id });
  });
  items.sort((a, b) => (a.time || '00:00').localeCompare(b.time || '00:00'));
  return items;
}

/* ---------- shared small view helpers ---------- */
function clientMark(c, size = 'md') {
  if (!c) return `<span class="cmark ${size}" style="background:#eee9e1;color:#716b62">?</span>`;
  return `<span class="cmark ${size}" style="background:${c.bg};color:${c.fg}">${esc(initials(c.name))}</span>`;
}
function avatar(t, size = 'sm') {
  if (!t) return '';
  const photo = safePhoto(t.photo);
  if (photo) return `<span class="avatar ${size}" title="${esc(t.name)}"><img src="${esc(photo)}" alt="" /></span>`;
  const opt = findAvatar(t.avatarId);
  if (opt) return `<span class="avatar ${size}" title="${esc(t.name)}"><img src="${opt.src}" alt="" /></span>`;
  return `<span class="avatar ${size}" style="background:${t.bg};color:${t.fg}" title="${esc(t.name)}">${esc(t.initials)}</span>`;
}
function findAvatar(id) {
  return AVATAR_OPTIONS.find(a => a.id === id) || null;
}
function safeAvatarId(id) {
  return findAvatar(id) ? id : DEFAULT_AVATAR_ID;
}
function isPhotoData(v) {
  return typeof v === 'string' && /^data:image\/(png|jpeg|webp);base64,/.test(v) && v.length <= 500000;
}
function safePhoto(v) {
  return isPhotoData(v) ? v : '';
}
function updateProfile(patch) {
  state.profile = Object.assign({}, state.profile || {}, patch);
  save(); render();
}
async function updateOwnAvatar(patch) {
  if (api.enabled && api.user) {
    try {
      const res = await apiRequest('/api/users/' + encodeURIComponent(api.user.id), { method: 'PATCH', body: JSON.stringify(patch) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) { showToast(body.error || tr('Gagal menyimpan avatar.'), 'error'); return false; }
      api.user = body.user;
      render();
      return true;
    } catch (err) { showToast(tr('Koneksi ke server gagal.'), 'error'); return false; }
  }
  updateProfile(patch);
  return true;
}
function profileImageSrc(p) {
  const photo = p && safePhoto(p.photo);
  if (photo) return photo;
  const opt = findAvatar(p && p.avatarId) || AVATAR_OPTIONS[0];
  return opt.src;
}
function accountProfile() {
  if (api.enabled && api.user) {
    const u = api.user;
    const base = state.profile || {};
    return {
      name: u.name || base.name || '',
      role: u.position || tr('Anggota tim'),
      studio: base.studio || 'GECREATIV',
      avatarId: safeAvatarId(u.avatarId || ''),
      photo: safePhoto(u.photo || '')
    };
  }
  return state.profile;
}
function profileAvatar(p) {
  return `<span class="profile-avatar"><img src="${esc(profileImageSrc(p))}" alt="" /></span>`;
}
function avatarStack(ids, size = 'xs', max = 3) {
  const list = (ids || []).map(teamById).filter(Boolean);
  if (!list.length) return `<span class="avatar-more">${tr('Belum ada tim')}</span>`;
  const shown = list.slice(0, max);
  const rest = list.length - shown.length;
  return `<span class="avatar-stack">${shown.map(t => avatar(t, size)).join('')}${rest > 0 ? `<span class="avatar-more">+${rest}</span>` : ''}</span>`;
}
function pill(label, tone = 'muted', dot = true) {
  return `<span class="pill pill-${tone}${dot ? '' : ' no-dot'}">${esc(tr(label))}</span>`;
}
function statusPill(p) { const s = PROJECT_STATUS[p.status] || PROJECT_STATUS.briefing; return pill(s.label, s.tone); }
function clientStatusPill(status) { return status === 'aktif' ? pill('Aktif', 'green') : pill('Prospek', 'gold'); }
function invoicePill(inv) { const s = invoiceState(inv); return pill(s.label, s.tone); }
function options(list, selected) {
  return list.map(o => `<option value="${esc(o.value)}"${String(o.value) === String(selected) ? ' selected' : ''}>${esc(o.label)}</option>`).join('');
}
function showToast(message, tone = 'success') {
  const root = document.getElementById('toast-root');
  if (!root) return;
  const el = document.createElement('div');
  el.className = 'toast ' + (tone === 'error' ? 'error' : '');
  el.setAttribute('role', 'status');
  el.innerHTML = `<span class="t-ic">${icon(tone === 'error' ? 'alert' : 'check', 13)}</span><span>${esc(message)}</span>`;
  root.appendChild(el);
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 220); }, 2800);
}

/* ---------- render shell ---------- */
function render() {
  if (api.enabled && !api.user) { renderLogin(); return; }
  if (api.enabled && api.user && api.user.mustChangePassword) { renderPasswordChange(); return; }
  const app = document.getElementById('app');
  const scrollY = window.scrollY;
  app.innerHTML = renderShell() + renderDrawer() + renderModal();
  document.body.classList.toggle('locked', Boolean(ui.modal || ui.drawer || ui.sidebarOpen));
  window.scrollTo(0, scrollY);
  if (ui.modal) {
    const first = app.querySelector('.modal input:not([type="hidden"]):not([type="checkbox"]), .modal select, .modal textarea');
    if (first) first.focus();
  }
  if (ui.searchOpen) {
    const input = document.getElementById('global-search');
    if (input) { input.focus(); const len = input.value.length; try { input.setSelectionRange(len, len); } catch (e) { /* noop */ } }
    updateSearchResults();
  }
}

function renderShell() {
  const p = accountProfile();
  const active = state.projects.filter(x => x.status !== 'selesai');
  const openTasks = state.tasks.filter(t => t.status !== 'done').length;
  const doneTasks = state.tasks.filter(t => t.status === 'done').length;
  const totalTasks = state.tasks.length;
  const pct = totalTasks ? Math.round(doneTasks / totalTasks * 100) : 0;
  const hasOverdue = overdueInvoices().length > 0;

  const nav = NAV.map(group => {
    const items = group.items.filter(item => (!item.perm || can(item.perm)) && (!item.ownerOnly || isOwnerUser()));
    if (!items.length) return '';
    return `
    <div class="nav-group">
      <div class="nav-label">${esc(tr(group.section))}</div>
      ${items.map(item => {
        const isActive = ui.route === item.route;
        let badge = '';
        if (item.badge === 'projects') { const n = active.length; if (n) badge = `<span class="nav-badge">${n}</span>`; }
        if (item.badge === 'tasks') { const n = openTasks; if (n) badge = `<span class="nav-badge">${n}</span>`; }
        if (item.badge === 'leads') { const n = state.leads.filter(l => LEAD_ACTIVE_STAGES.includes(l.stage)).length; if (n) badge = `<span class="nav-badge">${n}</span>`; }
        if (item.badge === 'offers') { const n = state.offers.filter(o => o.status === 'terkirim').length; if (n) badge = `<span class="nav-badge">${n}</span>`; }
        if (item.alert === 'overdue' && hasOverdue) badge = '<span class="nav-dot"></span>';
        return `<a class="nav-item${isActive ? ' active' : ''}" href="#/${item.route}" data-tip="${esc(tr(item.label))}"${isActive ? ' aria-current="page"' : ''}>
          <span class="nav-ic">${icon(item.icon, 19)}</span><span class="nav-text">${esc(tr(item.label))}</span>${badge}
        </a>`;
      }).join('')}
    </div>`;
  }).join('');

  const sidebar = `
    <input id="import-file" type="file" accept=".json,application/json" hidden />
    <aside class="sidebar${ui.sidebarOpen ? ' open' : ''}" aria-label="${esc(tr('Navigasi utama'))}">
      <a class="brand" href="#/dashboard" aria-label="Geflow. by gecreativ">
        <span class="brand-name">Geflow<span class="brand-dot">.</span></span>
        <span class="brand-sub">created by gecreativ</span>
      </a>
      <nav>${nav}</nav>
      <div class="sidebar-spacer"></div>
      <div class="studio-card">
        <div class="studio-card-head"><span>${esc(tr('Progres studio'))}</span><b>${pct}%</b></div>
        <div class="studio-bar"><i style="width:${pct}%"></i></div>
        <div class="studio-note"><b>${esc(tr('{done} dari {total} tugas', { done: doneTasks, total: totalTasks }))}</b> ${esc(tr('selesai.'))} ${esc(tr('{open} tugas masih berjalan.', { open: openTasks }))}</div>
      </div>
      <div class="profile" title="${esc(p.name)} · ${esc(p.role)}">
        ${profileAvatar(p)}
        <div class="profile-info"><div class="profile-name">${esc(p.name)}</div><div class="profile-role">${esc(p.role)}</div></div>
        ${isCeoUser() ? `<button type="button" class="sidebar-reset" data-action="reset-data" title="${esc(tr('Kembalikan data contoh'))}" aria-label="${esc(tr('Kembalikan data contoh'))}">${icon('repeat', 16)}</button>` : ''}
        <button type="button" class="sidebar-reset" data-action="logout" title="${esc(tr('Keluar'))}" aria-label="${esc(tr('Keluar'))}">${icon('arrowRight', 16)}</button>
      </div>
    </aside>
    ${ui.sidebarOpen ? '<div class="scrim" data-action="close-sidebar"></div>' : ''}`;

  return `<div class="app-shell">${sidebar}
    <div class="main-wrap">
      <header class="topbar">${renderTopbar()}</header>
      <main class="page" id="main">${renderPage()}</main>
    </div>
  </div>`;
}

function renderNotificationPanel() {
  const items = notifyState.items || [];
  const list = notifyState.loading && !items.length
    ? `<div class="notif-empty">${esc(tr('Memuat notifikasi...'))}</div>`
    : (items.length ? items.map(n => `
      <button type="button" class="notif-item${n.read ? '' : ' unread'} notif-${esc(n.kind)}" data-action="notif-open" data-id="${esc(n.id)}" data-link="${esc(n.link || '')}">
        <span class="notif-kind">${icon(n.kind === 'invoice' ? 'receipt' : n.kind === 'task' ? 'tasks' : n.kind === 'error' ? 'alert' : 'bell', 15)}</span>
        <span class="notif-main"><b>${esc(n.title)}</b><span>${esc(n.body)}</span><small>${esc(fmtDateTime(n.createdAt))}</small></span>
      </button>`).join('') : `<div class="notif-empty">${esc(tr('Belum ada notifikasi. Pengingat tagihan dan tenggat tugas muncul di sini.'))}</div>`);
  return `<div class="notif-panel" role="dialog" aria-label="${esc(tr('Notifikasi'))}">
    <div class="notif-head"><div><b>${esc(tr('Notifikasi'))}</b><span>${notifyState.unread ? esc(tr('{n} belum dibaca', { n: notifyState.unread })) : esc(tr('Semua sudah dibaca'))}</span></div>
      <button type="button" class="icon-btn sm" data-action="toggle-notifications" aria-label="${esc(tr('Tutup notifikasi'))}">${icon('x', 14)}</button></div>
    <div class="notif-list">${list}</div>
    <div class="notif-foot">
      <button type="button" class="btn btn-ghost btn-sm" data-action="notif-read-all"${items.some(n => !n.read) ? '' : ' disabled'}>${icon('check', 14)} ${esc(tr('Tandai semua dibaca'))}</button>
      ${can('manageReminders') ? `<button type="button" class="btn btn-ghost btn-sm" data-action="run-reminders">${icon('repeat', 14)} ${esc(tr('Jalankan pengingat'))}</button>` : ''}
    </div>
  </div>`;
}
function fmtDateTime(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  const now = new Date();
  const sameDay = d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && d.getDate() === now.getDate();
  if (sameDay) return `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  return `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()} ${pad(d.getHours())}:${pad(d.getMinutes())}`;
}
function renderTopbar() {
  const addItem = (modal, ic, label) => `<button type="button" data-action="open-modal" data-modal="${modal}"><span class="add-menu-ic">${icon(ic, 15)}</span>${label}</button>`;
  return `
    <div class="topbar-left">
      <button type="button" class="icon-btn mobile-only" data-action="open-sidebar" aria-label="${esc(tr('Buka menu'))}">${icon('menu', 19)}</button>
      <div class="search-wrap">
        <span class="search-ic">${icon('search', 17)}</span>
        <input id="global-search" class="search-input" type="search" placeholder="${esc(tr('Cari proyek, klien, lead, penawaran...'))}" value="${esc(ui.searchQuery)}" autocomplete="off" aria-label="${esc(tr('Cari di ruang kerja'))}" />
        <kbd>⌘K</kbd>
        <div class="search-results" id="search-results" hidden></div>
      </div>
    </div>
    <div class="topbar-right">
      <button type="button" class="icon-btn notif-btn${ui.notifPanel ? ' active' : ''}" data-action="toggle-notifications" aria-label="${esc(tr('Notifikasi'))}" aria-expanded="${ui.notifPanel}">
        ${icon('bell', 18)}${notifyState.unread > 0 ? `<span class="notif-count">${notifyState.unread > 9 ? '9+' : notifyState.unread}</span>` : ''}
      </button>
      <div class="lang-switch" role="group" aria-label="${esc(tr('Bahasa'))}">
        <button type="button" class="${lang === 'id' ? 'active' : ''}" data-action="set-lang" data-value="id" aria-pressed="${lang === 'id'}" title="Bahasa Indonesia">ID</button>
        <button type="button" class="${lang === 'en' ? 'active' : ''}" data-action="set-lang" data-value="en" aria-pressed="${lang === 'en'}" title="English">EN</button>
      </div>
      <div class="today-chip">${icon('calendar', 15)}<span>${fmtMedium(todayISO())}</span></div>
      ${ui.notifPanel ? renderNotificationPanel() : ''}
      <div class="add-wrap">
        <button type="button" class="btn btn-primary btn-sm" data-action="toggle-add-menu" aria-haspopup="true" aria-expanded="false">${icon('plus', 16)}<span class="btn-add-label">${esc(tr('Tambah'))}</span></button>
        <div class="add-menu" id="add-menu" hidden>
          ${can('manageOperations') ? addItem('lead', 'target', esc(tr('Lead baru'))) : ''}
          ${can('manageOperations') ? addItem('client', 'users', esc(tr('Klien baru'))) : ''}
          ${can('manageOperations') ? addItem('project', 'folder', esc(tr('Proyek baru'))) : ''}
          ${can('manageOperations') ? addItem('offer', 'fileText', esc(tr('Penawaran baru'))) : ''}
          ${can('manageFinance') ? addItem('invoice', 'receipt', esc(tr('Invoice baru'))) : ''}
          ${can('manageFinance') ? addItem('expense', 'wallet', esc(tr('Pengeluaran baru'))) : ''}
          ${can('manageOperations') ? addItem('task', 'tasks', esc(tr('Tugas baru'))) : ''}
          ${can('manageOperations') ? addItem('event', 'calendar', esc(tr('Jadwal baru'))) : ''}
        </div>
      </div>
    </div>`;
}

/* ---------- global search ---------- */
function updateSearchResults() {
  const box = document.getElementById('search-results');
  if (!box) return;
  if (!ui.searchOpen) { box.hidden = true; return; }
  box.hidden = false;
  const q = ui.searchQuery.trim().toLowerCase();
  if (!q) {
    box.innerHTML = `<div class="search-hint">${esc(tr('Ketik nama proyek, klien, lead, penawaran, tugas, atau invoice.'))}</div>`;
    return;
  }
  const hit = (...vals) => vals.join(' ').toLowerCase().includes(q);
  const res = [];
  state.projects.filter(p => hit(p.name, clientName(p.clientId), p.category)).slice(0, 3).forEach(p => {
    res.push({ type: 'project', id: p.id, ic: 'folder', tone: '', title: p.name, sub: `${tr('Proyek')} · ${clientName(p.clientId)} · ${PROJECT_STATUS[p.status].label}` });
  });
  state.clients.filter(c => hit(c.name, c.industry, c.contact)).slice(0, 3).forEach(c => {
    res.push({ type: 'client', id: c.id, ic: 'users', tone: 'green', title: c.name, sub: `${tr('Klien')} · ${c.industry}` });
  });
  state.tasks.filter(t => hit(t.title, projectName(t.projectId), assigneeName(t.assigneeId))).slice(0, 3).forEach(t => {
    res.push({ type: 'task', id: t.id, ic: 'tasks', tone: 'blue', title: t.title, sub: `${tr('Tugas')} · ${projectName(t.projectId)} · ${TASK_STATUS[t.status].label}` });
  });
  state.invoices.filter(inv => hit(inv.number, clientName(inv.clientId), projectName(inv.projectId))).slice(0, 3).forEach(inv => {
    res.push({ type: 'invoice', id: inv.id, ic: 'receipt', tone: 'gold', title: inv.number, sub: `Invoice · ${clientName(inv.clientId)} · ${fmtCompact(inv.amount)}` });
  });
  state.leads.filter(l => hit(l.name, l.company, l.email, l.source)).slice(0, 3).forEach(l => {
    res.push({ type: 'lead', id: l.id, ic: 'target', tone: 'green', title: l.company ? `${l.name} — ${l.company}` : l.name, sub: `${tr('Lead')} · ${(LEAD_STAGES[l.stage] || LEAD_STAGES.baru).label} · ${fmtCompact(l.value)}` });
  });
  state.offers.filter(o => hit(o.number, o.title, clientName(o.clientId))).slice(0, 3).forEach(o => {
    res.push({ type: 'offer', id: o.id, ic: 'fileText', tone: '', title: `${o.number} · ${o.title}`, sub: `${tr('Penawaran')} · ${clientName(o.clientId)} · ${fmtCompact(offerTotal(o))}` });
  });
  if (!res.length) {
    box.innerHTML = `<div class="search-empty">${esc(tr('Tidak ada hasil untuk “{q}”.', { q: ui.searchQuery }))}</div>`;
    return;
  }
  box.innerHTML = res.slice(0, 8).map(r => `
    <button type="button" class="search-item" data-action="search-open" data-type="${r.type}" data-id="${r.id}">
      <span class="si-ic ${r.tone}">${icon(r.ic, 16)}</span>
      <span class="si-text"><span class="si-title">${esc(r.title)}</span><span class="si-sub">${esc(r.sub)}</span></span>
      ${icon('arrowUpRight', 15, 'si-arrow')}
    </button>`).join('');
}

/* ---------- page headings ---------- */
const HEADINGS = {
  projects: { id: ['Proyek', 'studio.'], en: ['Studio', 'projects.'] },
  clients: { id: ['Klien', 'kami.'], en: ['Our', 'clients.'] },
  finance: { id: ['Keuangan', 'studio.'], en: ['Studio', 'finance.'] },
  crm: { id: ['Pipeline', 'leads.'], en: ['Leads', 'pipeline.'] },
  offers: { id: ['Penawaran', 'studio.'], en: ['Studio', 'offers.'] },
  team: { id: ['Tim', 'kami.'], en: ['Our', 'team.'] },
  reports: { id: ['Laporan', 'studio.'], en: ['Studio', 'reports.'] },
  settings: { id: ['Pengaturan', 'studio.'], en: ['Studio', 'settings.'] },
  tasks: { id: ['Papan', 'tugas.'], en: ['Task', 'board.'] },
  calendar: { id: ['Kalender', 'kerja.'], en: ['Work', 'calendar.'] },
  audit: { id: ['Audit', 'log.'], en: ['Audit', 'log.'] },
  monitor: { id: ['Pemantauan', 'server.'], en: ['Server', 'monitoring.'] },
  owner: { id: ['Studio', 'terdaftar.'], en: ['Registered', 'studios.'] }
};
function heading(key) { const h = HEADINGS[key][lang]; return `${h[0]} <em>${h[1]}</em>`; }

/* ---------- page router ---------- */
function readonlyBanner(perm, message) {
  if (can(perm)) return '';
  return `<div class="readonly-banner" role="status">${icon('shield', 15)}<span>${esc(tr(message))}</span></div>`;
}
function renderPage() {
  if ((ui.route === 'audit' && !can('viewAudit')) || (ui.route === 'monitor' && !can('viewMonitor')) || (ui.route === 'owner' && !isOwnerUser())) return renderDashboardPage();
  switch (ui.route) {
    case 'crm': return readonlyBanner('manageOperations', 'Peran Anda hanya dapat melihat data operasional.') + renderCrmPage();
    case 'klien': return readonlyBanner('manageOperations', 'Peran Anda hanya dapat melihat data operasional.') + renderClientsPage();
    case 'proyek': return readonlyBanner('manageOperations', 'Peran Anda hanya dapat melihat data operasional.') + renderProjectsPage();
    case 'studio': return readonlyBanner('manageOperations', 'Peran Anda hanya dapat melihat data operasional.') + renderStudioPage();
    case 'penawaran': return readonlyBanner('manageOperations', 'Peran Anda hanya dapat melihat data operasional.') + renderOffersPage();
    case 'keuangan': return readonlyBanner('manageFinance', 'Peran Anda hanya dapat melihat data keuangan.') + renderFinancePage();
    case 'laporan': return renderReportsPage();
    case 'tim': return readonlyBanner('manageUsers', 'Hanya CEO yang dapat mengelola anggota tim.') + renderTeamPage();
    case 'audit': return renderAuditPage();
    case 'monitor': return renderMonitorPage();
    case 'owner': return renderOwnerPage();
    case 'pengaturan': return renderSettingsPage();
    default: return renderDashboardPage();
  }
}

/* ---------- dashboard ---------- */
function renderChart(series) {
  const max = Math.max(1, ...series.map(s => Math.max(s.income, s.expense)));
  return `<div class="bar-chart" role="img" aria-label="${esc(tr('Grafik pendapatan dan pengeluaran enam bulan terakhir'))}">
    ${series.map(s => {
      const ih = s.income > 0 ? Math.max(3, Math.round(s.income / max * 100)) : 0;
      const eh = s.expense > 0 ? Math.max(3, Math.round(s.expense / max * 100)) : 0;
      return `<div class="chart-group" title="${s.label} · ${esc(tr('Pendapatan'))} ${fmtRp(s.income)} · ${esc(tr('Pengeluaran'))} ${fmtRp(s.expense)}">
        <div class="chart-bars"><span class="bar income" style="height:${ih}%"></span><span class="bar expense" style="height:${eh}%"></span></div>
        <span class="chart-label">${s.label}</span>
      </div>`;
    }).join('')}
  </div>`;
}

function renderAgendaRow(item) {
  const tone = EVENT_TONE[item.type] || 'muted';
  const d = parseISO(item.date);
  const project = item.projectId ? projectById(item.projectId) : null;
  let metaRight = tr('Studio internal');
  if (item.kind === 'deadline') metaRight = project ? clientName(project.clientId) : '';
  else if (project) metaRight = project.name;
  const action = item.kind === 'deadline' ? 'open-project' : 'open-event';
  return `<button type="button" class="agenda-item" data-action="${action}" data-id="${item.id}">
    <span class="agenda-date ${tone}"><b>${d.getDate()}</b><span>${MONTHS_SHORT[d.getMonth()]}</span></span>
    <span class="agenda-body">
      <span class="agenda-title">${esc(item.title)}</span>
      <span class="agenda-meta">${item.time ? `<span class="time">${icon('clock', 12)}${esc(item.time)}</span>` : ''}<span>${esc(metaRight)}</span></span>
    </span>
  </button>`;
}

function smoothPath(pts) {
  if (!pts.length) return '';
  if (pts.length === 1) return `M ${pts[0][0]} ${pts[0][1]}`;
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
    const c1x = p1[0] + (p2[0] - p0[0]) / 6, c1y = p1[1] + (p2[1] - p0[1]) / 6;
    const c2x = p2[0] - (p3[0] - p1[0]) / 6, c2y = p2[1] - (p3[1] - p1[1]) / 6;
    d += ` C ${c1x.toFixed(1)} ${c1y.toFixed(1)}, ${c2x.toFixed(1)} ${c2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  return d;
}

function renderAreaChart(series) {
  const W = 560, H = 176, padX = 12, padTop = 36, padBottom = 12;
  const vals = series.map(s => s.income);
  const max = Math.max(1, ...vals);
  const n = vals.length;
  const x = i => padX + (n === 1 ? (W - padX * 2) / 2 : i * (W - padX * 2) / (n - 1));
  const y = v => padTop + (1 - v / max) * (H - padTop - padBottom);
  const pts = vals.map((v, i) => [x(i), y(v)]);
  const line = smoothPath(pts);
  const base = H - padBottom;
  const area = `${line} L ${pts[n - 1][0].toFixed(1)} ${base} L ${pts[0][0].toFixed(1)} ${base} Z`;
  const last = pts[n - 1];
  const tipLeft = Math.min(91, Math.max(9, last[0] / W * 100));
  return `<div class="area-chart">
    <div class="area-plot">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(tr('Grafik pendapatan {n} bulan terakhir', { n }))}">
        <defs>
          <linearGradient id="areaFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4f8df5" stop-opacity=".42"/>
            <stop offset="100%" stop-color="#4f8df5" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${base}" x2="${W - padX}" y2="${base}" stroke="rgba(60,90,140,.16)" stroke-width="1"/>
        <path d="${area}" fill="url(#areaFill)"/>
        <path d="${line}" fill="none" stroke="#a8c8f5" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="${last[0].toFixed(1)}" y1="${last[1].toFixed(1)}" x2="${last[0].toFixed(1)}" y2="${base}" stroke="rgba(40,70,120,.3)" stroke-width="1" stroke-dasharray="3 4"/>
        <circle cx="${last[0].toFixed(1)}" cy="${last[1].toFixed(1)}" r="5" fill="#fff" stroke="#a8c8f5" stroke-width="2.6"/>
      </svg>
      <span class="area-tip" style="left:${tipLeft.toFixed(1)}%;top:${(last[1] / H * 100).toFixed(1)}%">${fmtCompact(vals[n - 1])}</span>
    </div>
    <div class="area-labels">${series.map(s => `<span>${esc(s.label)}</span>`).join('')}</div>
  </div>`;
}

function renderCashflowChart(series, opts = {}) {
  const color = opts.color || '#16a34a';
  const padX = opts.padX ?? 40;
  const labelPad = opts.labelPad ?? 7.14;
  const W = 560, H = 176, padTop = 36, padBottom = 12;
  const inc = series.map(s => s.income);
  const exp = series.map(s => s.expense);
  const max = Math.max(1, ...inc, ...exp);
  const n = series.length;
  const x = i => padX + (n === 1 ? (W - padX * 2) / 2 : i * (W - padX * 2) / (n - 1));
  const y = v => padTop + (1 - v / max) * (H - padTop - padBottom);
  const ptsI = inc.map((v, i) => [x(i), y(v)]);
  const ptsE = exp.map((v, i) => [x(i), y(v)]);
  const lineI = smoothPath(ptsI);
  const base = H - padBottom;
  const areaI = `${lineI} L ${ptsI[n - 1][0].toFixed(1)} ${base} L ${ptsI[0][0].toFixed(1)} ${base} Z`;
  const lineE = smoothPath(ptsE);
  const lastI = ptsI[n - 1];
  const tipLeft = Math.min(91, Math.max(9, lastI[0] / W * 100));
  return `<div class="area-chart">
    <div class="area-plot">
      <svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(tr('Grafik arus kas {n} bulan terakhir', { n }))}">
        <defs>
          <linearGradient id="areaFillCf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="${color}" stop-opacity=".28"/>
            <stop offset="100%" stop-color="${color}" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <line x1="${padX}" y1="${base}" x2="${W - padX}" y2="${base}" stroke="rgba(60,90,140,.16)" stroke-width="1"/>
        <path d="${areaI}" fill="url(#areaFillCf)"/>
        <path d="${lineI}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="${lineE}" fill="none" stroke="#94a3b8" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="4 4"/>
        <line x1="${lastI[0].toFixed(1)}" y1="${lastI[1].toFixed(1)}" x2="${lastI[0].toFixed(1)}" y2="${base}" stroke="rgba(40,70,120,.3)" stroke-width="1" stroke-dasharray="3 4"/>
        <circle cx="${lastI[0].toFixed(1)}" cy="${lastI[1].toFixed(1)}" r="5" fill="#fff" stroke="${color}" stroke-width="2.6"/>
      </svg>
      <span class="area-tip" style="left:${tipLeft.toFixed(1)}%;top:${(lastI[1] / H * 100).toFixed(1)}%">${fmtCompact(inc[n - 1])}</span>
    </div>
    <div class="area-labels" style="padding-left:${labelPad}%;padding-right:${labelPad}%">${series.map(s => `<span>${esc(s.label)}</span>`).join('')}</div>
  </div>`;
}

function renderDashboardPage() {
  const today = todayISO();
  const fin = financeSummary();
  const active = state.projects.filter(p => p.status !== 'selesai');
  const activeSorted = [...active].sort((a, b) => a.deadline.localeCompare(b.deadline));
  const doneTasks = state.tasks.filter(t => t.status === 'done');
  const totalTasks = state.tasks.length;
  const taskPct = totalTasks ? Math.round(doneTasks.length / totalTasks * 100) : 0;
  const weekDone = doneTasks.filter(t => t.completedAt && dayDiff(today, t.completedAt) >= 0 && dayDiff(today, t.completedAt) <= 7).length;
  const focus = state.tasks
    .filter(t => t.status !== 'done' && t.due <= today)
    .sort((a, b) => a.due.localeCompare(b.due) || PRIO_RANK[a.priority] - PRIO_RANK[b.priority])
    .slice(0, 5);
  const overdueActive = active.filter(p => deadlineInfo(p).tone === 'red').length;
  const agenda = getAgenda(7).slice(0, 5);
  const firstName = accountProfile().name.split(' ')[0];
  const range = [3, 6, 12].includes(ui.chartRange) ? ui.chartRange : 6;
  const series = monthlySeries(range);

  const rangePills = [3, 6, 12].map(n => `<button type="button" class="range-pill${range === n ? ' active' : ''}" data-action="set-chart-range" data-value="${n}" aria-pressed="${range === n}">${esc(tr(n + ' bln'))}</button>`).join('');

  const portfolio = `
    <section class="portfolio-card">
      <div class="portfolio-top">
        <div>
          <div class="portfolio-label">${esc(tr('Pendapatan bulan ini'))}</div>
          <div class="portfolio-value" title="${fmtRp(fin.income)}">${fmtRp(fin.income)}</div>
          <div class="portfolio-sub">${esc(tr('dari {n} invoice lunas', { n: fin.paidCount }))}</div>
        </div>
        <div class="portfolio-side">
          <span class="portfolio-badge${fin.growth !== null && fin.growth < 0 ? ' red' : ''}">${fin.growth === null ? esc(tr('Bulan baru')) : `${fin.growth >= 0 ? '+' : ''}${fin.growth}%`}</span>
          <div class="range-pills" role="group" aria-label="${esc(tr('Rentang grafik'))}">${rangePills}</div>
        </div>
      </div>
      ${renderAreaChart(series)}
      <div class="portfolio-foot">
        <span class="portfolio-foot-stat">${esc(tr('Laba bersih bulan ini'))} <b>${fmtCompact(fin.net)}</b></span>
        <a class="text-link" href="#/keuangan">${esc(tr('Buka keuangan'))} ${icon('arrowRight', 14)}</a>
      </div>
    </section>`;

  const assets = `
    <div class="assets-col">
      <div class="assets-head"><h3>${esc(tr('Status studio'))}</h3><span>${esc(tr('Diperbarui otomatis'))}</span></div>
      <div class="assets-grid">
        <a class="asset-card lavender" href="#/proyek">
          <span class="asset-ic">${icon('folder', 18)}</span>
          <span class="asset-value">${active.length}<small>/ ${state.projects.length}</small></span>
          <span class="asset-label">${esc(tr('Proyek aktif'))}</span>
          <span class="asset-badge${overdueActive ? ' red' : ''}">${overdueActive ? esc(tr('{n} lewat tenggat', { n: overdueActive })) : esc(tr('Sesuai jadwal'))}</span>
        </a>
        <a class="asset-card mint" href="#/studio">
          <span class="asset-ic">${icon('tasks', 18)}</span>
          <span class="asset-value">${doneTasks.length}<small>/ ${totalTasks}</small></span>
          <span class="asset-label">${esc(tr('Tugas selesai'))}</span>
          <span class="asset-badge">${taskPct}% ${esc(tr('selesai'))}</span>
        </a>
        <a class="asset-card butter" href="#/keuangan">
          <span class="asset-ic">${icon('receipt', 18)}</span>
          <span class="asset-value" title="${fmtRp(fin.outstanding)}">${fmtCompact(fin.outstanding)}</span>
          <span class="asset-label">${esc(tr('Invoice menunggu'))}</span>
          <span class="asset-badge${fin.overdueCount ? ' red' : ''}">${fin.overdueCount ? esc(tr('{n} jatuh tempo', { n: fin.overdueCount })) : esc(tr('{n} invoice', { n: fin.receivableCount }))}</span>
        </a>
      </div>
    </div>`;

  const projectRows = activeSorted.slice(0, 5).map(p => {
    const c = clientById(p.clientId);
    const prog = projectProgress(p);
    const dl = deadlineInfo(p);
    const dueNote = dl.tone === 'red' ? tr('Lewat {n} hr', { n: Math.abs(dl.diff) }) : dl.label;
    return `<button type="button" class="project-row" data-action="open-project" data-id="${p.id}">
      ${clientMark(c, 'md')}
      <span class="pr-main"><span class="pr-title">${esc(p.name)}</span><span class="pr-sub">${esc(c ? c.name : tr('Tanpa klien'))} · ${esc(tr(p.category))}</span></span>
      <span class="pr-progress"><span class="pr-progress-top"><span></span><b>${prog}%</b></span><span class="bar-fill ${prog >= 100 ? 'green' : ''}"><i style="width:${prog}%"></i></span></span>
      <span class="pr-due ${dl.tone}"><b>${fmtShort(p.deadline)}</b>${esc(dueNote)}</span>
      <span class="pr-status">${statusPill(p)}</span>
      ${icon('chevronRight', 16, 'chev')}
    </button>`;
  }).join('');

  const focusList = focus.length ? focus.map(t => {
    const diff = dayDiff(t.due, today);
    const dueLabel = diff < 0 ? tr('Terlambat {n} hari', { n: Math.abs(diff) }) : diff === 0 ? tr('Hari ini') : fmtShort(t.due);
    return `<div class="focus-item">
      <button type="button" class="tcheck" data-action="toggle-task" data-id="${t.id}" aria-label="${esc(tr('Tandai selesai: {title}', { title: t.title }))}">${icon('check', 12)}</button>
      <div class="focus-body">
        <button type="button" class="focus-title" data-action="open-task" data-id="${t.id}">${esc(t.title)}</button>
        <div class="focus-meta"><span>${esc(projectName(t.projectId))}</span><span>·</span><span class="${diff < 0 ? 'late' : diff === 0 ? 'today' : ''}">${dueLabel}</span></div>
      </div>
      <span class="prio-dot ${t.priority}" title="${esc(tr('Prioritas {label}', { label: PRIORITY[t.priority].label }))}"></span>
    </div>`;
  }).join('') : `<div class="empty"><span class="empty-ic">${icon('sparkles', 20)}</span><h4>${esc(tr('Semua beres untuk hari ini'))}</h4><p>${esc(tr('Tidak ada tugas yang jatuh tempo. Waktu yang tepat untuk menyiapkan rencana berikutnya.'))}</p></div>`;

  const agendaList = agenda.length ? agenda.map(renderAgendaRow).join('') : `<div class="empty"><span class="empty-ic">${icon('calendar', 20)}</span><h4>${esc(tr('Agenda masih lapang'))}</h4><p>${esc(tr('Belum ada jadwal atau tenggat dalam tujuh hari ke depan.'))}</p></div>`;

  const promo = `
    <section class="promo-card">
      <span class="promo-eyebrow">${esc(tr('Progres studio'))}</span>
      <div class="promo-value">${taskPct}<small>%</small></div>
      <p class="promo-text">${esc(tr('{done} dari {total} tugas selesai', { done: doneTasks.length, total: totalTasks }))}. ${esc(tr('{open} tugas masih berjalan.', { open: totalTasks - doneTasks.length }))}</p>
      <div class="promo-bar"><i style="width:${taskPct}%"></i></div>
      <a class="promo-cta" href="#/laporan">${esc(tr('Buka laporan'))} ${icon('arrowRight', 14)}</a>
    </section>`;

  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Ringkasan studio'))}</span>
        <h1>${greeting()}, <em>${esc(firstName)}.</em></h1>
        <p class="lead">${esc(tr('{a} proyek aktif dan {b} tugas menunggu perhatian hari ini. Semua yang penting, dalam satu layar.', { a: active.length, b: focus.length }))}</p>
      </div>
      <div class="head-actions">
        <a class="btn btn-ghost" href="#/kalender">${icon('calendar', 16)} ${esc(tr('Lihat agenda'))}</a>
        <button type="button" class="btn btn-primary" data-action="open-modal" data-modal="project">${icon('plus', 16)} ${esc(tr('Proyek baru'))}</button>
      </div>
    </div>
    <div class="hero-grid">${portfolio}${assets}</div>
    <div class="dash-grid">
      <div class="dash-col">
        <section class="card">
          <div class="card-head">
            <div><h3>${esc(tr('Proyek berjalan'))}</h3><p class="card-sub">${esc(tr('{n} proyek aktif · urut tenggat terdekat', { n: active.length }))}</p></div>
            <a class="text-link" href="#/proyek">${esc(tr('Lihat semua'))} ${icon('arrowRight', 14)}</a>
          </div>
          <div class="project-head"><span></span><span>${esc(tr('Proyek'))}</span><span>${esc(tr('Progres'))}</span><span>${esc(tr('Tenggat'))}</span><span>${esc(tr('Status'))}</span><span></span></div>
          <div class="project-list">${projectRows || `<div class="empty"><span class="empty-ic">${icon('folder', 20)}</span><h4>${esc(tr('Belum ada proyek aktif'))}</h4><p>${esc(tr('Mulai proyek baru untuk melihat perkembangannya di sini.'))}</p></div>`}</div>
        </section>
        <section class="card">
          <div class="card-head">
            <div><h3>${esc(tr('Fokus hari ini'))}</h3><p class="card-sub">${focus.length ? esc(tr('{n} tugas perlu ditutup', { n: focus.length })) : esc(tr('Tidak ada tugas mendesak'))}</p></div>
            <span class="pill pill-orange no-dot">${fmtShort(today)}</span>
          </div>
          <div class="focus-list">${focusList}</div>
          <a class="card-foot-link" href="#/tugas">${esc(tr('Buka papan tugas'))} ${icon('arrowRight', 14)}</a>
        </section>
      </div>
      <div class="dash-col">
        ${promo}
        <section class="card">
          <div class="card-head">
            <div><h3>${esc(tr('Agenda terdekat'))}</h3><p class="card-sub">${esc(tr('Tujuh hari ke depan'))}</p></div>
            <a class="text-link" href="#/kalender">${esc(tr('Kalender'))} ${icon('arrowRight', 14)}</a>
          </div>
          <div class="agenda-list">${agendaList}</div>
        </section>
      </div>
    </div>`;
}

/* ---------- projects page ---------- */
function renderProjectsPage() {
  const all = state.projects;
  const counts = { semua: all.length };
  PROJECT_STATUS_ORDER.forEach(s => { counts[s] = all.filter(p => p.status === s).length; });
  const q = ui.projectQuery.trim().toLowerCase();
  const list = all.filter(p => {
    if (ui.projectFilter !== 'semua' && p.status !== ui.projectFilter) return false;
    if (!q) return true;
    return `${p.name} ${clientName(p.clientId)} ${p.category}`.toLowerCase().includes(q);
  }).sort(byActiveDeadline);

  const chips = [['semua', tr('Semua')]].concat(PROJECT_STATUS_ORDER.map(s => [s, PROJECT_STATUS[s].label])).map(([key, label]) => `
    <button type="button" class="chip${ui.projectFilter === key ? ' active' : ''}" data-action="set-project-filter" data-value="${key}">${esc(label)}<span class="chip-count">${counts[key] || 0}</span></button>`).join('');

  const cards = list.map(p => {
    const c = clientById(p.clientId);
    const prog = projectProgress(p);
    const dl = deadlineInfo(p);
    const dueText = p.status === 'selesai' ? tr('Selesai') : dl.label;
    return `<article class="pcard" role="button" tabindex="0" data-action="open-project" data-id="${p.id}" aria-label="${esc(tr('Buka proyek {name}', { name: p.name }))}">
      <div class="pcard-top">
        <span class="cat-tag">${icon(CAT_ICON[p.category] || 'folder', 13)} ${esc(tr(p.category))}</span>
        ${statusPill(p)}
      </div>
      <h3>${esc(p.name)}</h3>
      <div class="pcard-client">${clientMark(c, 'sm')}<span>${esc(c ? c.name : tr('Tanpa klien'))}</span></div>
      <div class="pcard-progress"><div class="pr-progress-top"><span>${esc(tr('Progres'))}</span><b>${prog}%</b></div><span class="bar-fill ${prog >= 100 ? 'green' : ''}"><i style="width:${prog}%"></i></span></div>
      <div class="pcard-meta">
        <span class="pcard-date ${dl.tone}">${icon('clock', 13)}<b>${fmtShort(p.deadline)}</b>${dl.tone === 'green' ? '' : ` · ${esc(dueText)}`}</span>
        <span>${icon('wallet', 13)}<b>${fmtCompact(p.budget)}</b></span>
      </div>
      <div class="pcard-foot">${avatarStack(p.team, 'sm', 3)}<span class="chev">${icon('arrowUpRight', 16)}</span></div>
    </article>`;
  }).join('');

  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Portofolio'))}</span>
        <h1>${heading('projects')}</h1>
        <p class="lead">${esc(tr('Pantau semua pekerjaan dari briefing sampai selesai. Klik kartu untuk melihat detail, timeline, dan tugas terkait.'))}</p>
      </div>
      <div class="head-actions"><button type="button" class="btn btn-primary" data-action="open-modal" data-modal="project">${icon('plus', 16)} ${esc(tr('Proyek baru'))}</button></div>
    </div>
    <div class="toolbar">
      <div class="chips" role="group" aria-label="${esc(tr('Filter status proyek'))}">${chips}</div>
      <div class="toolbar-right">
        <span class="input-ic-wrap">${icon('search', 15)}<input id="project-search" class="filter-input" type="search" placeholder="${esc(tr('Cari proyek atau klien...'))}" value="${esc(ui.projectQuery)}" data-filter="projectQuery" aria-label="${esc(tr('Cari proyek'))}" /></span>
      </div>
    </div>
    ${list.length ? `<div class="project-grid">${cards}</div>` : `<div class="card"><div class="empty"><span class="empty-ic">${icon('folder', 20)}</span><h4>${esc(tr('Proyek tidak ditemukan'))}</h4><p>${esc(tr('Ubah kata kunci atau tampilkan semua status proyek.'))}</p><button type="button" class="btn btn-ghost btn-sm" data-action="clear-project-filters">${esc(tr('Reset filter'))}</button></div></div>`}
  `;
}

/* ---------- creative studio ---------- */
function renderStudioTabs() {
  const tab = (value, label, ic) => `<button type="button" role="tab" aria-selected="${ui.studioView === value}" class="seg-tab${ui.studioView === value ? ' active' : ''}" data-action="set-studio-view" data-value="${value}">${icon(ic, 15)}${label}</button>`;
  return `<div class="seg-tabs" role="tablist" aria-label="${esc(tr('Tampilan creative studio'))}">${tab('papan', esc(tr('Papan tugas')), 'tasks')}${tab('kalender', esc(tr('Kalender')), 'calendar')}</div>`;
}
function renderStudioPage() {
  return ui.studioView === 'kalender' ? renderCalendarView() : renderTasksView();
}

/* ---------- tasks view (kanban) ---------- */
function renderTasksView() {
  const projectOpts = [{ value: 'semua', label: tr('Semua proyek') }]
    .concat(state.projects.map(p => ({ value: p.id, label: p.name })))
    .concat([{ value: 'none', label: tr('Tanpa proyek') }]);
  const assigneeOpts = [{ value: 'semua', label: tr('Semua anggota') }].concat(state.team.map(t => ({ value: t.id, label: t.name })));
  const q = ui.taskQuery.trim().toLowerCase();
  const list = state.tasks.filter(t => {
    if (ui.taskProject === 'none' && t.projectId) return false;
    if (ui.taskProject !== 'semua' && ui.taskProject !== 'none' && t.projectId !== ui.taskProject) return false;
    if (ui.taskAssignee !== 'semua' && t.assigneeId !== ui.taskAssignee) return false;
    if (!q) return true;
    return `${t.title} ${projectName(t.projectId)} ${assigneeName(t.assigneeId)}`.toLowerCase().includes(q);
  });
  const filtersActive = ui.taskProject !== 'semua' || ui.taskAssignee !== 'semua' || q !== '';
  const defaultProject = (ui.taskProject !== 'semua' && ui.taskProject !== 'none') ? ui.taskProject : '';

  const cols = TASK_ORDER.map(status => {
    const meta = TASK_STATUS[status];
    const items = list.filter(t => t.status === status).sort(compareTaskOrder);
    const cards = items.map(t => {
      const proj = projectById(t.projectId);
      const cl = proj ? clientById(proj.clientId) : null;
      const due = taskDueInfo(t);
      const nextIdx = TASK_ORDER.indexOf(t.status) + 1;
      const nextStatus = TASK_ORDER[nextIdx];
      return `<article class="tcard" draggable="true" role="button" tabindex="0" data-action="open-task" data-id="${t.id}" aria-label="${esc(tr('Buka tugas {title}', { title: t.title }))}">
        <div class="tcard-top">
          <span class="prio ${t.priority}">${PRIORITY[t.priority].label}</span>
          ${nextStatus ? `<button type="button" class="tmove" data-action="advance-task" data-id="${t.id}" title="${esc(tr('Pindahkan ke {label}', { label: TASK_STATUS[nextStatus].label }))}" aria-label="${esc(tr('Pindahkan ke {label}', { label: TASK_STATUS[nextStatus].label }))}">${icon('arrowRight', 14)}</button>` : ''}
        </div>
        <h4>${esc(t.title)}</h4>
        <div class="tproj"><i style="background:${cl ? cl.fg : '#b9b2a7'}"></i><span>${esc(proj ? proj.name : tr('Umum'))}</span></div>
        <div class="tcard-foot">
          <span class="tdate ${due.tone}">${icon(due.tone === 'done' ? 'check' : 'clock', 13)}${esc(due.label)}</span>
          ${avatar(teamById(t.assigneeId), 'sm')}
        </div>
      </article>`;
    }).join('');
    return `<section class="kcol" data-status="${status}" aria-label="${esc(tr('Kolom {label}', { label: meta.label }))}">
      <div class="kcol-head">
        <span class="kdot ${status}"></span>
        <span class="kcol-title">${meta.label}</span>
        <span class="kcol-count">${items.length}</span>
        <button type="button" class="kcol-add" data-action="open-modal" data-modal="task" data-status="${status}"${defaultProject ? ` data-project-id="${defaultProject}"` : ''} title="${esc(tr('Tambah tugas'))}" aria-label="${esc(tr('Tambah tugas di {label}', { label: meta.label }))}">${icon('plus', 15)}</button>
      </div>
      <div class="kcol-body">${cards || `<div class="kempty">${esc(tr('Belum ada tugas di sini'))}</div>`}</div>
    </section>`;
  }).join('');

  const totalShown = list.length;
  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Creative studio'))}</span>
        <h1>${heading('tasks')}</h1>
        <p class="lead">${esc(tr('Atur alur kerja kreatif: tarik kartu ke kolom lain atau klik panah untuk memindahkan tugas. Klik kartu untuk membuka detailnya.'))}</p>
      </div>
      <div class="head-actions">
        ${renderStudioTabs()}
        <button type="button" class="btn btn-primary" data-action="open-modal" data-modal="task" data-assignee-id="" data-status="todo">${icon('plus', 16)} ${esc(tr('Tugas baru'))}</button>
      </div>
    </div>
    <div class="toolbar">
      <div class="chips"><span class="chip active" style="pointer-events:none">${esc(tr('{n} tugas tampil', { n: totalShown }))}</span></div>
      <div class="toolbar-right">
        <select id="task-project-filter" class="filter-select" data-filter="taskProject" aria-label="${esc(tr('Filter proyek'))}">${options(projectOpts, ui.taskProject)}</select>
        <select id="task-assignee-filter" class="filter-select" data-filter="taskAssignee" aria-label="${esc(tr('Filter anggota tim'))}">${options(assigneeOpts, ui.taskAssignee)}</select>
        <span class="input-ic-wrap">${icon('search', 15)}<input id="task-search" class="filter-input" type="search" placeholder="${esc(tr('Cari tugas...'))}" value="${esc(ui.taskQuery)}" data-filter="taskQuery" aria-label="${esc(tr('Cari tugas'))}" /></span>
        ${filtersActive ? `<button type="button" class="btn btn-ghost btn-sm" data-action="clear-task-filters">${esc(tr('Reset'))}</button>` : ''}
      </div>
    </div>
    <div class="kanban">${cols}</div>
  `;
}

/* ---------- calendar view ---------- */
function renderCalendarView() {
  const view = ui.calMonth;
  const vy = view.getFullYear(), vm = view.getMonth();
  const first = new Date(vy, vm, 1);
  const offset = (first.getDay() + 6) % 7;
  const start = new Date(vy, vm, 1 - offset);
  const today = todayISO();
  const dow = lang === 'en' ? ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] : ['Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab', 'Min'];

  let cellsHtml = '';
  for (let i = 0; i < 42; i++) {
    const d = new Date(start.getFullYear(), start.getMonth(), start.getDate() + i);
    const iso = toISO(d);
    const out = d.getMonth() !== vm;
    const items = getDayItems(iso);
    const chips = items.slice(0, 2).map(it => `<button type="button" class="cal-chip ${it.type}" data-action="${it.kind === 'deadline' ? 'open-project' : 'open-event'}" data-id="${it.id}" title="${esc(it.title)}">${it.time ? esc(it.time) + ' · ' : ''}${esc(it.title)}</button>`).join('');
    const more = items.length > 2 ? `<span class="cal-more">${esc(tr('+{n} jadwal lain', { n: items.length - 2 }))}</span>` : '';
    const cls = ['cal-cell', out ? 'out' : '', iso === today ? 'today' : '', iso === ui.selectedDate ? 'selected' : ''].filter(Boolean).join(' ');
    cellsHtml += `<div class="${cls}" role="button" tabindex="0" data-action="select-day" data-date="${iso}" aria-label="${esc(items.length ? tr('{date}, {n} agenda', { date: fmtLong(iso), n: items.length }) : fmtLong(iso))}">
      <span class="cal-daynum">${d.getDate()}</span>
      <div class="cal-chips">${chips}${more}</div>
    </div>`;
  }

  const dayItems = getDayItems(ui.selectedDate);
  const dayList = dayItems.length ? dayItems.map(it => {
    const proj = it.projectId ? projectById(it.projectId) : null;
    const metaRight = it.kind === 'deadline' ? (proj ? clientName(proj.clientId) : '') : (proj ? proj.name : tr('Studio internal'));
    const tLabel = EVENT_TYPES[it.type] ? EVENT_TYPES[it.type].label : tr('Agenda');
    return `<button type="button" class="evt-row" data-action="${it.kind === 'deadline' ? 'open-project' : 'open-event'}" data-id="${it.id}">
      <span class="evt-bar ${it.type}"></span>
      <span class="evt-info">
        <span class="evt-title">${esc(it.title)}</span>
        <span class="evt-meta"><span class="evt-time">${it.time ? esc(it.time) : esc(tr('Sepanjang hari'))}</span>${pill(tLabel, EVENT_TONE[it.type] || 'muted', false)}<span>${esc(metaRight)}</span></span>
      </span>
    </button>`;
  }).join('') : `<div class="empty" style="padding:26px 14px"><span class="empty-ic">${icon('calendar', 20)}</span><h4>${esc(tr('Belum ada agenda'))}</h4><p>${esc(tr('Tambahkan meeting, jadwal publikasi, atau pengingat untuk tanggal ini.'))}</p></div>`;

  const selDate = parseISO(ui.selectedDate);
  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Creative studio'))}</span>
        <h1>${heading('calendar')}</h1>
        <p class="lead">${esc(tr('Lihat tenggat proyek, meeting klien, dan jadwal publikasi dalam satu tampilan. Klik tanggal untuk melihat agendanya.'))}</p>
      </div>
      <div class="head-actions">
        ${renderStudioTabs()}
        <button type="button" class="btn btn-primary" data-action="open-modal" data-modal="event" data-date="${ui.selectedDate}">${icon('plus', 16)} ${esc(tr('Tambah jadwal'))}</button>
      </div>
    </div>
    <div class="cal-layout">
      <section class="card cal-card">
        <div class="cal-head">
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap">
            <span class="cal-month">${MONTHS[vm]} ${vy}</span>
            <button type="button" class="btn btn-ghost btn-sm" data-action="go-today">${esc(tr('Hari ini'))}</button>
          </div>
          <div class="cal-nav">
            <button type="button" class="icon-btn sm" data-action="prev-month" aria-label="${esc(tr('Bulan sebelumnya'))}">${icon('chevronLeft', 16)}</button>
            <button type="button" class="icon-btn sm" data-action="next-month" aria-label="${esc(tr('Bulan berikutnya'))}">${icon('chevronRight', 16)}</button>
          </div>
        </div>
        <div class="cal-legend">
          <span><i style="background:var(--red)"></i>${esc(tr('Deadline'))}</span>
          <span><i style="background:var(--brand)"></i>${esc(tr('Meeting'))}</span>
          <span><i style="background:var(--blue)"></i>${esc(tr('Publikasi'))}</span>
          <span><i style="background:var(--green)"></i>${esc(tr('Lainnya'))}</span>
        </div>
        <div class="cal-scroll">
          <div class="cal-grid">
            ${dow.map(x => `<div class="cal-dow">${x}</div>`).join('')}
            ${cellsHtml}
          </div>
        </div>
      </section>
      <aside class="cal-side">
        <section class="card">
          <div class="cal-day-head">
            <div>
              <span class="eyebrow">${ui.selectedDate === today ? esc(tr('Hari ini')) : esc(tr('Agenda harian'))}</span>
              <h3>${fmtLong(ui.selectedDate)}</h3>
            </div>
            <span class="cal-day-big">${selDate.getDate()}</span>
          </div>
          <div class="evt-list">${dayList}</div>
          <button type="button" class="card-foot-link" style="width:100%;border-left:0;border-right:0;border-bottom:0;background:none;" data-action="open-modal" data-modal="event" data-date="${ui.selectedDate}">${icon('plus', 14)} ${esc(tr('Tambah jadwal di tanggal ini'))}</button>
        </section>
      </aside>
    </div>`;
}

/* ---------- clients page ---------- */
function renderClientsPage() {
  const all = state.clients;
  const aktif = all.filter(c => c.status === 'aktif').length;
  const prospek = all.filter(c => c.status === 'prospek').length;
  const q = ui.clientQuery.trim().toLowerCase();
  const list = all.filter(c => {
    if (!q) return true;
    return `${c.name} ${c.industry} ${c.contact} ${c.email} ${c.status}`.toLowerCase().includes(q);
  });

  const cards = list.map(c => {
    const projs = state.projects.filter(p => p.clientId === c.id);
    const activeCount = projs.filter(p => p.status !== 'selesai').length;
    const totalValue = projs.reduce((s, p) => s + Number(p.budget || 0), 0);
    return `<article class="card client-card" role="button" tabindex="0" data-action="open-client" data-id="${c.id}" aria-label="${esc(tr('Buka klien {name}', { name: c.name }))}">
      <div class="client-top">${clientMark(c, 'lg')}${clientStatusPill(c.status)}</div>
      <h3>${esc(c.name)}</h3>
      <div class="client-industry">${esc(c.industry)}</div>
      <div class="client-contact">
        <div class="contact-line">${icon('users', 14)}<span>${esc(c.contact)}</span></div>
        <div class="contact-line">${icon('mail', 14)}<span>${esc(c.email)}</span></div>
        <div class="contact-line">${icon('phone', 14)}<span>${esc(c.phone)}</span></div>
      </div>
      <div class="client-stats">
        <div><b>${esc(tr('{n} proyek', { n: activeCount }))}</b><span>${esc(tr('Sedang berjalan'))}</span></div>
        <div><b>${fmtCompact(totalValue)}</b><span>${esc(tr('Total nilai proyek'))}</span></div>
      </div>
      <div class="client-foot"><span>${esc(tr('Klien sejak {year}', { year: c.since }))}</span><span class="chev">${icon('arrowUpRight', 16)}</span></div>
    </article>`;
  }).join('');

  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Relasi'))}</span>
        <h1>${heading('clients')}</h1>
        <p class="lead">${esc(tr('Simpan kontak, catatan, dan riwayat proyek setiap klien. Semua informasi penting siap sebelum rapat berikutnya.'))}</p>
        <div class="clients-summary"><span><b>${all.length}</b> ${esc(tr('klien'))}</span><i></i><span><b>${aktif}</b> ${esc(tr('aktif'))}</span><i></i><span><b>${prospek}</b> ${esc(tr('prospek'))}</span></div>
      </div>
      <div class="head-actions"><button type="button" class="btn btn-primary" data-action="open-modal" data-modal="client">${icon('plus', 16)} ${esc(tr('Klien baru'))}</button></div>
    </div>
    <div class="toolbar">
      <div class="chips"><span class="chip active" style="pointer-events:none">${esc(tr('{n} klien tampil', { n: list.length }))}</span></div>
      <div class="toolbar-right">
        <span class="input-ic-wrap">${icon('search', 15)}<input id="client-search" class="filter-input" type="search" placeholder="${esc(tr('Cari nama, kontak, atau industri...'))}" value="${esc(ui.clientQuery)}" data-filter="clientQuery" aria-label="${esc(tr('Cari klien'))}" style="min-width:250px" /></span>
      </div>
    </div>
    ${list.length ? `<div class="client-grid">${cards}</div>` : `<div class="card"><div class="empty"><span class="empty-ic">${icon('users', 20)}</span><h4>${esc(tr('Klien tidak ditemukan'))}</h4><p>${esc(tr('Coba kata kunci lain atau tambahkan klien baru.'))}</p><button type="button" class="btn btn-ghost btn-sm" data-action="clear-client-query">${esc(tr('Reset pencarian'))}</button></div></div>`}
  `;
}

/* ---------- finance page ---------- */
function renderFinancePage() {
  const fin = financeSummary();
  const invFilters = [
    ['semua', tr('Semua'), state.invoices.length],
    ['belum', tr('Belum lunas'), state.invoices.filter(i => i.status !== 'lunas').length],
    ['lunas', tr('Lunas'), state.invoices.filter(i => i.status === 'lunas').length]
  ];
  const invChips = invFilters.map(([key, label, n]) => `<button type="button" class="chip${ui.invoiceFilter === key ? ' active' : ''}" data-action="set-invoice-filter" data-value="${key}">${label}<span class="chip-count">${n}</span></button>`).join('');

  const invList = state.invoices.filter(inv => {
    if (ui.invoiceFilter === 'lunas') return inv.status === 'lunas';
    if (ui.invoiceFilter === 'belum') return inv.status !== 'lunas';
    return true;
  }).sort((a, b) => (b.issued || '').localeCompare(a.issued || '') || (b.number || '').localeCompare(a.number || ''));

  const rows = invList.map(inv => {
    const st = invoiceState(inv);
    const overdue = inv.status === 'terkirim' && dayDiff(inv.due, todayISO()) < 0;
    let action = '';
    if (can('manageFinance')) {
      if (inv.status === 'terkirim') action = `<button type="button" class="btn-mini dark" data-action="pay-invoice" data-id="${inv.id}">${icon('check', 12)} ${esc(tr('Lunas'))}</button>`;
      else if (inv.status === 'draft') action = `<button type="button" class="btn-mini" data-action="send-invoice" data-id="${inv.id}">${esc(tr('Kirim'))}</button>`;
    }
    else action = `<span class="paid-mark" title="${esc(tr('Pembayaran diterima'))}">${icon('check', 13)}</span>`;
    return `<tr>
      <td><button type="button" class="inv-link" data-action="open-invoice" data-id="${inv.id}">${esc(inv.number)}${inv.status === 'lunas' ? `<span class="inv-sub">${esc(tr('Dibayar {date}', { date: fmtShort(inv.paidDate || inv.due) }))}</span>` : ''}</button></td>
      <td><div class="cell-client">${esc(clientName(inv.clientId))}</div><div class="cell-project">${esc(inv.projectId ? projectName(inv.projectId) : tr('Tanpa proyek'))}</div></td>
      <td><div class="cell-date${overdue ? ' red' : ''}">${fmtShort(inv.due)}</div>${overdue ? `<span class="inv-sub" style="color:var(--red)">${esc(tr('Lewat {n} hari', { n: Math.abs(dayDiff(inv.due, todayISO())) }))}</span>` : ''}</td>
      <td class="cell-amount${inv.status === 'draft' ? ' muted' : ''}">${fmtRp(inv.amount)}</td>
      <td>${pill(st.label, st.tone)}</td>
      <td><div class="row-actions">${action}<button type="button" class="icon-btn sm" data-action="print-invoice" data-id="${inv.id}" title="${esc(tr('Cetak / PDF'))}" aria-label="${esc(tr('Cetak invoice {number}', { number: inv.number }))}">${icon('fileText', 13)}</button><button type="button" class="icon-btn sm" data-action="open-invoice" data-id="${inv.id}" title="${esc(tr('Ubah invoice'))}" aria-label="${esc(tr('Ubah invoice {number}', { number: inv.number }))}">${icon('edit', 13)}</button></div></td>
    </tr>`;
  }).join('');

  const expenseList = [...state.expenses].sort((a, b) => (b.date || '').localeCompare(a.date || '')).map(x => {
    const catCls = String(x.category || 'Lainnya').toLowerCase();
    return `<button type="button" class="expense-item" data-action="open-expense" data-id="${x.id}">
      <span class="exp-ic ${esc(catCls)}">${icon('receipt', 16)}</span>
      <span class="exp-main"><span class="exp-title">${esc(x.title)}</span><span class="exp-meta">${fmtShort(x.date)} · ${esc(tr(x.category))}${x.projectId ? ' · ' + esc(projectName(x.projectId)) : ''}</span></span>
      <span class="exp-amount">−${fmtRp(x.amount)}</span>
    </button>`;
  }).join('');

  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Bisnis'))}</span>
        <h1>${heading('finance')}</h1>
        <p class="lead">${esc(tr('Pantau pemasukan, piutang, dan pengeluaran. Tandai invoice lunas untuk memperbarui arus kas secara otomatis.'))}</p>
      </div>
      <div class="head-actions">
        ${can('exportReports') ? `<button type="button" class="btn btn-ghost" data-action="export-invoices-csv">${icon('download', 15)} CSV</button>
        <button type="button" class="btn btn-ghost" data-action="export-invoices-xlsx">${icon('download', 15)} Excel</button>
        <button type="button" class="btn btn-ghost" data-action="export-invoices-pdf">${icon('fileText', 15)} PDF</button>` : ''}
        ${can('manageFinance') ? `<button type="button" class="btn btn-ghost" data-action="open-modal" data-modal="expense">${icon('wallet', 16)} ${esc(tr('Pengeluaran'))}</button>
        <button type="button" class="btn btn-primary" data-action="open-modal" data-modal="invoice">${icon('plus', 16)} ${esc(tr('Invoice baru'))}</button>` : ''}
      </div>
    </div>
    <div class="kpi-grid">
      <article class="kpi kpi-dark">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Pendapatan bulan ini'))}</span><span class="kpi-ic">${icon('trendUp', 17)}</span></div>
        <div class="kpi-value">${fmtCompact(fin.income)}</div>
        <div class="kpi-foot"><span class="kpi-note light">${esc(tr('{n} invoice lunas', { n: fin.paidCount }))}</span><span class="kpi-badge ${fin.growth !== null && fin.growth < 0 ? 'red' : ''}">${fin.growth === null ? tr('Bulan baru') : `${fin.growth >= 0 ? '+' : ''}${fin.growth}%`}</span></div>
      </article>
      <article class="kpi">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Piutang berjalan'))}</span><span class="kpi-ic orange">${icon('receipt', 17)}</span></div>
        <div class="kpi-value" title="${fmtRp(fin.outstanding)}">${fmtCompact(fin.outstanding)}</div>
        <div class="kpi-foot"><span class="kpi-note ${fin.overdueCount ? 'red' : ''}">${fin.overdueCount ? esc(tr('{n} jatuh tempo · {amount}', { n: fin.overdueCount, amount: fmtCompact(fin.overdueAmount) })) : esc(tr('Belum ada yang jatuh tempo'))}</span><span class="kpi-badge ${fin.overdueCount ? 'red' : 'orange'}">${fin.receivableCount} ${esc(tr('invoice'))}</span></div>
      </article>
      <article class="kpi">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Pengeluaran bulan ini'))}</span><span class="kpi-ic blue">${icon('wallet', 17)}</span></div>
        <div class="kpi-value">${fmtCompact(fin.expense)}</div>
        <div class="kpi-foot"><span class="kpi-note">${esc(tr('produksi, tim, dan media'))}</span><span class="kpi-badge muted">${esc(tr('{n} transaksi', { n: fin.monthExpenseCount }))}</span></div>
      </article>
      <article class="kpi">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Laba bersih'))}</span><span class="kpi-ic ${fin.net >= 0 ? 'green' : 'orange'}">${icon('sparkles', 17)}</span></div>
        <div class="kpi-value">${fmtCompact(fin.net)}</div>
        <div class="kpi-foot"><span class="kpi-note">${esc(tr('pendapatan dikurangi pengeluaran'))}</span><span class="kpi-badge ${fin.net >= 0 ? '' : 'red'}">Margin ${fin.margin}%</span></div>
      </article>
    </div>
    <div class="finance-grid">
      <section class="card">
        <div class="card-head">
          <div><h3>Invoice</h3><p class="card-sub">${esc(tr('{n} invoice ditampilkan', { n: invList.length }))}</p></div>
          <div class="chips">${invChips}</div>
        </div>
        <div class="table-wrap">
          <table class="table">
            <thead><tr><th>Invoice</th><th>${esc(tr('Klien & proyek'))}</th><th>${esc(tr('Jatuh tempo'))}</th><th class="num">${esc(tr('Nominal'))}</th><th>Status</th><th></th></tr></thead>
            <tbody>${rows || `<tr><td colspan="6"><div class="empty"><span class="empty-ic">${icon('receipt', 20)}</span><h4>${esc(tr('Tidak ada invoice'))}</h4><p>${esc(tr('Belum ada invoice untuk filter ini.'))}</p></div></td></tr>`}</tbody>
          </table>
        </div>
      </section>
      <div class="finance-side">
        <section class="card">
          <div class="card-head">
            <div><h3>${esc(tr('Arus kas'))}</h3><p class="card-sub">${esc(tr('Enam bulan terakhir'))}</p></div>
            <div class="legend"><span><i style="background:#16a34a"></i>${esc(tr('Masuk'))}</span><span><i style="background:#94a3b8"></i>${esc(tr('Keluar'))}</span></div>
          </div>
          ${renderCashflowChart(monthlySeries(6))}
          <div class="chart-foot"><span class="chart-foot-stat">${esc(tr('Laba bersih bulan ini'))} <b>${fmtCompact(fin.net)}</b></span></div>
        </section>
        <section class="card">
          <div class="card-head">
            <div><h3>${esc(tr('Pengeluaran'))}</h3><p class="card-sub">${esc(tr('{n} transaksi tercatat', { n: state.expenses.length }))}</p></div>
            <button type="button" class="text-link" data-action="open-modal" data-modal="expense">${icon('plus', 13)} ${esc(tr('Tambah'))}</button>
          </div>
          <div class="expense-list">${expenseList || `<div class="empty"><span class="empty-ic">${icon('wallet', 20)}</span><h4>${esc(tr('Belum ada pengeluaran'))}</h4><p>${esc(tr('Catat pengeluaran studio agar laba bersih selalu akurat.'))}</p></div>`}</div>
        </section>
      </div>
    </div>`;
}

/* ---------- CRM leads page ---------- */
function leadFollowInfo(l) {
  if (!l.nextFollowUp || !LEAD_ACTIVE_STAGES.includes(l.stage)) return null;
  const diff = dayDiff(l.nextFollowUp, todayISO());
  if (diff < 0) return { label: tr('Lewat {n} hari', { n: Math.abs(diff) }), tone: 'red' };
  if (diff === 0) return { label: tr('Tindak lanjut hari ini'), tone: 'orange' };
  return { label: tr('Tindak lanjut {date}', { date: fmtShort(l.nextFollowUp) }), tone: 'muted' };
}
function renderCrmPage() {
  const crm = crmSummary();
  const today = todayISO();
  const dueNow = state.leads.filter(l => LEAD_ACTIVE_STAGES.includes(l.stage) && l.nextFollowUp && l.nextFollowUp <= today).length;
  const counts = { semua: state.leads.length };
  Object.keys(LEAD_STAGES).forEach(s => { counts[s] = state.leads.filter(l => l.stage === s).length; });
  const q = ui.leadQuery.trim().toLowerCase();
  const list = state.leads.filter(l => {
    if (ui.leadFilter !== 'semua' && l.stage !== ui.leadFilter) return false;
    if (!q) return true;
    return `${l.name} ${l.company} ${l.email} ${l.source}`.toLowerCase().includes(q);
  }).sort((a, b) => {
    const doneA = ['menang', 'kalah'].includes(a.stage) ? 1 : 0, doneB = ['menang', 'kalah'].includes(b.stage) ? 1 : 0;
    if (doneA !== doneB) return doneA - doneB;
    return (a.nextFollowUp || '9999').localeCompare(b.nextFollowUp || '9999');
  });

  const chips = [['semua', tr('Semua')]].concat(Object.keys(LEAD_STAGES).map(s => [s, LEAD_STAGES[s].label])).map(([key, label]) => `
    <button type="button" class="chip${ui.leadFilter === key ? ' active' : ''}" data-action="set-lead-filter" data-value="${key}">${esc(label)}<span class="chip-count">${counts[key] || 0}</span></button>`).join('');

  const cards = list.map(l => {
    const st = LEAD_STAGES[l.stage] || LEAD_STAGES.baru;
    const follow = leadFollowInfo(l);
    const nextStage = LEAD_ORDER[LEAD_ORDER.indexOf(l.stage) + 1];
    const client = l.clientId ? clientById(l.clientId) : null;
    const actions = [`<button type="button" class="btn-mini" data-action="open-lead" data-id="${l.id}">${icon('edit', 12)} ${esc(tr('Edit'))}</button>`];
    if (nextStage) actions.push(`<button type="button" class="btn-mini dark" data-action="advance-lead" data-id="${l.id}" title="${esc(tr('Pindahkan ke tahap {label}', { label: LEAD_STAGES[nextStage].label }))}">${icon('arrowRight', 12)} ${esc(LEAD_STAGES[nextStage].label)}</button>`);
    if (l.stage === 'menang' && !client) actions.push(`<button type="button" class="btn-mini brand" data-action="convert-lead" data-id="${l.id}">${icon('userPlus', 12)} ${esc(tr('Jadikan klien'))}</button>`);
    if (client) actions.push(`<button type="button" class="btn-mini brand" data-action="open-modal" data-modal="offer" data-lead-id="${l.id}" data-client-id="${client.id}">${icon('fileText', 12)} ${esc(tr('Buat penawaran'))}</button>`);
    return `<article class="card lead-card">
      <div class="lead-top">
        <span class="lead-value" title="${fmtRp(l.value)}">${fmtCompact(l.value)}</span>
        ${pill(st.label, st.tone)}
      </div>
      <div>
        <button type="button" class="lead-name" data-action="open-lead" data-id="${l.id}">${esc(l.name)}</button>
        <div class="lead-company">${esc(l.company || tr('Tanpa perusahaan'))}</div>
      </div>
      <div class="lead-contact">
        <div class="contact-line">${icon('mail', 14)}<span>${esc(l.email || tr('Belum ada email'))}</span></div>
        <div class="contact-line">${icon('phone', 14)}<span>${esc(l.phone || tr('Belum ada telepon'))}</span></div>
      </div>
      <div class="lead-meta">
        <span class="lead-chip">${icon('sparkles', 12)} ${esc(tr(l.source))}</span>
        <span class="lead-owner">${avatar(teamById(l.ownerId), 'sm')}<span>${esc(assigneeName(l.ownerId))}</span></span>
      </div>
      ${follow ? `<div class="lead-follow ${follow.tone}">${icon('clock', 13)}<span>${esc(follow.label)}</span></div>` : ''}
      ${client ? `<div class="lead-linked">${clientMark(client, 'sm')}<span>${esc(tr('Klien: {name}', { name: client.name }))}</span></div>` : ''}
      <div class="lead-actions">${actions.join('')}</div>
    </article>`;
  }).join('');

  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">CRM</span>
        <h1>${heading('crm')}</h1>
        <p class="lead">${esc(tr('Lacak prospek dari kontak pertama sampai jadi klien. Pindahkan tahap lead, lalu buat penawaran atau klien langsung dari kartunya.'))}</p>
      </div>
      <div class="head-actions"><button type="button" class="btn btn-primary" data-action="open-modal" data-modal="lead">${icon('plus', 16)} ${esc(tr('Lead baru'))}</button></div>
    </div>
    <div class="kpi-grid">
      <article class="kpi kpi-dark">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Lead aktif'))}</span><span class="kpi-ic">${icon('target', 17)}</span></div>
        <div class="kpi-value">${crm.active}<small>/ ${crm.total} ${esc(tr('lead'))}</small></div>
        <div class="kpi-foot"><span class="kpi-note light">${dueNow ? esc(tr('{n} perlu ditindaklanjuti', { n: dueNow })) : esc(tr('Tidak ada yang terlambat'))}</span><span class="kpi-badge ${dueNow ? 'orange' : ''}">${crm.active} ${esc(tr('aktif'))}</span></div>
      </article>
      <article class="kpi">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Nilai pipeline'))}</span><span class="kpi-ic orange">${icon('wallet', 17)}</span></div>
        <div class="kpi-value" title="${fmtRp(crm.pipeline)}">${fmtCompact(crm.pipeline)}</div>
        <div class="kpi-foot"><span class="kpi-note">${esc(tr('dari lead yang masih berjalan'))}</span><span class="kpi-badge orange">${crm.active} ${esc(tr('lead'))}</span></div>
      </article>
      <article class="kpi">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Lead menang'))}</span><span class="kpi-ic green">${icon('check', 17)}</span></div>
        <div class="kpi-value">${crm.won}<small> ${esc(tr('lead'))}</small></div>
        <div class="kpi-foot"><span class="kpi-note">${esc(tr('{n} lead kalah', { n: crm.lost }))}</span><span class="kpi-badge muted">${esc(tr('{n} selesai', { n: crm.won + crm.lost }))}</span></div>
      </article>
      <article class="kpi">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Tingkat konversi'))}</span><span class="kpi-ic blue">${icon('trendUp', 17)}</span></div>
        <div class="kpi-value">${crm.winRate === null ? '—' : `${crm.winRate}%`}</div>
        <div class="kpi-foot"><span class="kpi-note">${esc(tr('lead menang dari yang selesai'))}</span><span class="kpi-badge ${crm.winRate !== null && crm.winRate >= 50 ? '' : 'orange'}">${esc(tr('{n} menang', { n: crm.won }))}</span></div>
      </article>
    </div>
    <div class="toolbar" style="margin-top:18px">
      <div class="chips" role="group" aria-label="${esc(tr('Filter tahap lead'))}">${chips}</div>
      <div class="toolbar-right">
        <span class="input-ic-wrap">${icon('search', 15)}<input id="lead-search" class="filter-input" type="search" placeholder="${esc(tr('Cari nama, perusahaan, email...'))}" value="${esc(ui.leadQuery)}" data-filter="leadQuery" aria-label="${esc(tr('Cari lead'))}" /></span>
      </div>
    </div>
    ${list.length ? `<div class="lead-grid">${cards}</div>` : `<div class="card"><div class="empty"><span class="empty-ic">${icon('target', 20)}</span><h4>${esc(tr('Lead tidak ditemukan'))}</h4><p>${esc(tr('Ubah kata kunci atau tampilkan semua tahap lead.'))}</p><button type="button" class="btn btn-ghost btn-sm" data-action="clear-lead-filters">${esc(tr('Reset filter'))}</button></div></div>`}
  `;
}

/* ---------- penawaran page ---------- */
function renderOffersPage() {
  const off = offersSummary();
  const today = todayISO();
  const counts = { semua: state.offers.length };
  OFFER_ORDER.forEach(s => { counts[s] = state.offers.filter(o => o.status === s).length; });
  const q = ui.offerQuery.trim().toLowerCase();
  const list = state.offers.filter(o => {
    if (ui.offerFilter !== 'semua' && o.status !== ui.offerFilter) return false;
    if (!q) return true;
    return `${o.number} ${o.title} ${clientName(o.clientId)}`.toLowerCase().includes(q);
  }).sort((a, b) => (b.issued || '').localeCompare(a.issued || '') || (b.number || '').localeCompare(a.number || ''));

  const chips = [['semua', tr('Semua')]].concat(OFFER_ORDER.map(s => [s, OFFER_STATUS[s].label])).map(([key, label]) => `
    <button type="button" class="chip${ui.offerFilter === key ? ' active' : ''}" data-action="set-offer-filter" data-value="${key}">${esc(label)}<span class="chip-count">${counts[key] || 0}</span></button>`).join('');

  const cards = list.map(o => {
    const st = OFFER_STATUS[o.status] || OFFER_STATUS.draft;
    const client = clientById(o.clientId);
    const total = offerTotal(o);
    const items = Array.isArray(o.items) ? o.items : [];
    const validDiff = dayDiff(o.validUntil, today);
    const validNote = validDiff < 0 ? tr('Lewat {n} hari', { n: Math.abs(validDiff) }) : validDiff === 0 ? tr('Berakhir hari ini') : tr('Sisa {n} hari', { n: validDiff });
    const proj = o.projectId ? projectById(o.projectId) : null;
    const inv = o.invoiceId ? invoiceById(o.invoiceId) : null;
    const lead = o.leadId ? leadById(o.leadId) : null;
    const actions = [`<button type="button" class="btn-mini" data-action="open-offer" data-id="${o.id}">${icon('edit', 12)} ${esc(tr('Edit'))}</button>`];
    if (o.status === 'draft') actions.push(`<button type="button" class="btn-mini dark" data-action="send-offer" data-id="${o.id}">${icon('send', 12)} ${esc(tr('Kirim'))}</button>`);
    if (o.status === 'terkirim') {
      actions.push(`<button type="button" class="btn-mini dark" data-action="accept-offer" data-id="${o.id}">${icon('check', 12)} ${esc(tr('Terima'))}</button>`);
      actions.push(`<button type="button" class="btn-mini" data-action="reject-offer" data-id="${o.id}">${esc(tr('Tolak'))}</button>`);
    }
    return `<article class="card offer-card">
      <div class="offer-top">
        <span class="offer-num">${icon('fileText', 13)} ${esc(o.number)}</span>
        ${pill(st.label, st.tone)}
      </div>
      <button type="button" class="offer-title" data-action="open-offer" data-id="${o.id}">${esc(o.title)}</button>
      <div class="pcard-client">${clientMark(client, 'sm')}<span>${esc(client ? client.name : tr('Tanpa klien'))}</span></div>
      <div class="offer-lines">
        <span>${icon(CAT_ICON[o.category] || 'layers', 13)} ${esc(tr(o.category))}</span>
        <span>${icon('receipt', 13)} ${esc(tr('{n} item', { n: items.length }))}</span>
        <span class="${o.status !== 'diterima' && o.status !== 'ditolak' && validDiff < 0 ? 'red' : ''}">${icon('calendar', 13)} ${fmtShort(o.validUntil)}${o.status === 'draft' || o.status === 'terkirim' ? ` · ${esc(validNote)}` : ''}</span>
      </div>
      <div class="offer-total-row"><span>${esc(tr('Total penawaran'))}</span><b title="${fmtRp(total)}">${fmtRp(total)}</b></div>
      ${(proj || inv || lead) ? `<div class="offer-links">
        ${lead ? `<span class="offer-link-note">${icon('target', 12)} Lead: ${esc(lead.name)}</span>` : ''}
        ${proj ? `<button type="button" class="text-link" data-action="open-project" data-id="${proj.id}">${icon('folder', 13)} ${esc(proj.name)}</button>` : ''}
        ${inv ? `<button type="button" class="text-link" data-action="open-invoice" data-id="${inv.id}">${icon('receipt', 13)} ${esc(inv.number)}</button>` : ''}
      </div>` : ''}
      <div class="offer-actions">${actions.join('')}</div>
    </article>`;
  }).join('');

  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Penawaran'))}</span>
        <h1>${heading('offers')}</h1>
        <p class="lead">${esc(tr('Susun penawaran dari item layanan, kirim ke klien, lalu terima untuk membuat proyek dan invoice draft secara otomatis.'))}</p>
      </div>
      <div class="head-actions"><button type="button" class="btn btn-primary" data-action="open-modal" data-modal="offer">${icon('plus', 16)} ${esc(tr('Penawaran baru'))}</button></div>
    </div>
    <div class="kpi-grid">
      <article class="kpi kpi-dark">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Total penawaran'))}</span><span class="kpi-ic">${icon('fileText', 17)}</span></div>
        <div class="kpi-value">${off.total}<small> ${esc(tr('dokumen'))}</small></div>
        <div class="kpi-foot"><span class="kpi-note light">${esc(tr('{n} menunggu jawaban · {amount}', { n: off.sentCount, amount: fmtCompact(off.sentValue) }))}</span><span class="kpi-badge">${fmtCompact(off.acceptedValue)}</span></div>
      </article>
      <article class="kpi">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Nilai diterima'))}</span><span class="kpi-ic green">${icon('check', 17)}</span></div>
        <div class="kpi-value" title="${fmtRp(off.acceptedValue)}">${fmtCompact(off.acceptedValue)}</div>
        <div class="kpi-foot"><span class="kpi-note">${esc(tr('{n} penawaran diterima', { n: off.accepted }))}</span><span class="kpi-badge">${esc(tr('{n} diterima', { n: off.accepted }))}</span></div>
      </article>
      <article class="kpi">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Menunggu jawaban'))}</span><span class="kpi-ic orange">${icon('clock', 17)}</span></div>
        <div class="kpi-value" title="${fmtRp(off.sentValue)}">${fmtCompact(off.sentValue)}</div>
        <div class="kpi-foot"><span class="kpi-note">${esc(tr('{n} penawaran terkirim', { n: off.sentCount }))}</span><span class="kpi-badge orange">${esc(tr('{n} terkirim', { n: off.sentCount }))}</span></div>
      </article>
      <article class="kpi">
        <div class="kpi-top"><span class="kpi-label">${esc(tr('Tingkat diterima'))}</span><span class="kpi-ic blue">${icon('trendUp', 17)}</span></div>
        <div class="kpi-value">${off.winRate === null ? '—' : `${off.winRate}%`}</div>
        <div class="kpi-foot"><span class="kpi-note">${esc(tr('{a} diterima · {b} ditolak', { a: off.accepted, b: off.rejected }))}</span><span class="kpi-badge muted">${esc(tr('{n} selesai', { n: off.accepted + off.rejected }))}</span></div>
      </article>
    </div>
    <div class="toolbar" style="margin-top:18px">
      <div class="chips" role="group" aria-label="${esc(tr('Filter status penawaran'))}">${chips}</div>
      <div class="toolbar-right">
        <span class="input-ic-wrap">${icon('search', 15)}<input id="offer-search" class="filter-input" type="search" placeholder="${esc(tr('Cari nomor, judul, atau klien...'))}" value="${esc(ui.offerQuery)}" data-filter="offerQuery" aria-label="${esc(tr('Cari penawaran'))}" /></span>
      </div>
    </div>
    ${list.length ? `<div class="offer-grid">${cards}</div>` : `<div class="card"><div class="empty"><span class="empty-ic">${icon('fileText', 20)}</span><h4>${esc(tr('Penawaran tidak ditemukan'))}</h4><p>${esc(tr('Ubah kata kunci atau tampilkan semua status penawaran.'))}</p><button type="button" class="btn btn-ghost btn-sm" data-action="clear-offer-filters">${esc(tr('Reset filter'))}</button></div></div>`}
  `;
}

/* ---------- tim page ---------- */
function renderTeamPage() {
  const team = state.team;
  const busy = team.filter(t => memberStats(t).open > 0).length;
  const cards = team.map(t => {
    const st = memberStats(t);
    return `<article class="card team-card" role="button" tabindex="0" data-action="open-member" data-id="${t.id}" aria-label="${esc(tr('Buka anggota {name}', { name: t.name }))}">
      <div class="team-head">
        ${avatar(t, 'lg')}
        <div class="team-id"><h3>${esc(t.name)}</h3><span>${esc(t.role || tr('Anggota tim'))}</span></div>
      </div>
      <div class="team-email">${icon('mail', 14)}<span>${esc(t.email || tr('Belum ada email'))}</span></div>
      <div class="team-load">
        <div class="pr-progress-top"><span>${esc(tr('Beban tugas aktif'))}</span><b>${st.load}%</b></div>
        <span class="bar-fill ${st.load >= 100 ? 'red' : st.load >= 60 ? '' : 'green'}"><i style="width:${st.load}%"></i></span>
      </div>
      <div class="client-stats team-stats">
        <div><b>${esc(tr('{n} tugas', { n: st.open }))}</b><span>${esc(tr('Sedang dikerjakan'))}</span></div>
        <div><b>${esc(tr('{n} proyek', { n: st.projects }))}</b><span>${esc(tr('Proyek aktif'))}</span></div>
      </div>
      <div class="client-foot"><span>${esc(tr('{n} tugas selesai', { n: st.done }))}</span><span class="chev">${icon('arrowUpRight', 16)}</span></div>
    </article>`;
  }).join('');

  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Tim studio'))}</span>
        <h1>${heading('team')}</h1>
        <p class="lead">${esc(tr('Lihat siapa yang memegang tugas dan proyek aktif. Klik kartu anggota untuk membuka detail beban kerja dan daftar tugasnya.'))}</p>
        <div class="clients-summary"><span><b>${team.length}</b> ${esc(tr('anggota'))}</span><i></i><span><b>${busy}</b> ${esc(tr('sedang pegang tugas'))}</span></div>
      </div>
      ${can('manageUsers') ? `<div class="head-actions"><button type="button" class="btn btn-primary" data-action="open-modal" data-modal="team">${icon('plus', 16)} ${esc(tr('Anggota baru'))}</button></div>` : ''}
    </div>
    ${team.length ? `<div class="team-grid">${cards}</div>` : `<div class="card"><div class="empty"><span class="empty-ic">${icon('briefcase', 20)}</span><h4>${esc(tr('Belum ada anggota tim'))}</h4><p>${esc(tr('Tambahkan anggota agar tugas dan proyek bisa ditugaskan.'))}</p></div></div>`}
  `;
}

/* ---------- laporan page ---------- */
function reportRow(label, value, pct, sub = '', color = '') {
  const w = Math.max(0, Math.min(100, Math.round(pct)));
  const bg = color ? `;background:${color}` : '';
  return `<div class="report-row">
    <div class="report-row-top"><span>${esc(label)}${sub ? `<small>${esc(sub)}</small>` : ''}</span><b>${value}</b></div>
    <span class="bar-fill"><i style="width:${w}%${bg}"></i></span>
  </div>`;
}
function renderNetChart(series) {
  const vals = series.map(s => (Number(s.income) || 0) - (Number(s.expense) || 0));
  const max = Math.max(1, ...vals.map(v => Math.abs(v)));
  const W = 520, H = 200, padX = 24, padTop = 18, padBottom = 26;
  const baseY = padTop + (H - padTop - padBottom) / 2;
  const half = (H - padTop - padBottom) / 2;
  const n = vals.length;
  const slot = (W - padX * 2) / n;
  const barW = Math.min(26, slot * 0.58);
  const bars = vals.map((v, i) => {
    const cx = padX + i * slot + slot / 2;
    const h = Math.max(v === 0 ? 0 : 3, Math.round(Math.abs(v) / max * half));
    const x = cx - barW / 2;
    const y = v >= 0 ? baseY - h : baseY;
    const color = v >= 0 ? '#2c6e4f' : '#b23b2e';
    const grad = v >= 0 ? 'url(#netPos)' : 'url(#netNeg)';
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h}" rx="6" fill="${grad}" opacity=".92"><title>${esc(series[i].label)} · ${esc(tr('Laba bersih'))} ${fmtRp(v)}</title></rect>`;
  }).join('');
  const labels = series.map((s, i) => {
    const cx = padX + i * slot + slot / 2;
    return `<text x="${cx.toFixed(1)}" y="${(H - 6).toFixed(1)}" text-anchor="middle" font-size="11" font-weight="500" fill="var(--muted)">${esc(s.label)}</text>`;
  }).join('');
  const last = vals[vals.length - 1];
  return `<div class="net-chart-wrap" role="img" aria-label="${esc(tr('Grafik laba bersih {n} bulan terakhir', { n: series.length }))}">
    <svg viewBox="0 0 ${W} ${H}" class="net-chart-svg">
      <defs>
        <linearGradient id="netPos" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#4ade80"/><stop offset="100%" stop-color="#2c6e4f"/></linearGradient>
        <linearGradient id="netNeg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#f87171"/><stop offset="100%" stop-color="#b23b2e"/></linearGradient>
      </defs>
      <line x1="${padX}" y1="${baseY}" x2="${W - padX}" y2="${baseY}" stroke="var(--line-strong)" stroke-width="1" stroke-dasharray="4 4"/>
      <line x1="${padX}" y1="${padTop}" x2="${padX}" y2="${H - padBottom}" stroke="var(--line)" stroke-width="1"/>
      ${bars}
      ${labels}
    </svg>
    <div class="net-chart-foot"><span>${esc(tr('Bulan terakhir'))}</span><b class="${last >= 0 ? 'pos' : 'neg'}">${fmtRp(last)}</b></div>
  </div>`;
}

function renderDonut(items) {
  const total = items.reduce((s, x) => s + (Number(x.value) || 0), 0) || 1;
  const R = 86, C = 2 * Math.PI * R;
  const cx = 110, cy = 110;
  let offset = 0;
  const arcs = items.map(it => {
    const frac = (Number(it.value) || 0) / total;
    const len = frac * C;
    const arc = `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${it.color}" stroke-width="20" stroke-dasharray="${len.toFixed(1)} ${C.toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}" transform="rotate(-90 ${cx} ${cy})" stroke-linecap="butt"/>`;
    offset += len;
    return arc;
  }).join('');
  return `<svg class="donut" viewBox="0 0 220 220" role="img" aria-label="${esc(tr('Grafik status proyek'))}">
    <circle cx="${cx}" cy="${cy}" r="104" fill="none" stroke="#b8bec9" stroke-width="1.5" stroke-dasharray="3 7" stroke-linecap="round"/>
    <circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="var(--surface-2)" stroke-width="22"/>
    ${arcs}
    <text x="${cx}" y="104" text-anchor="middle" dominant-baseline="middle" font-size="32" font-weight="700" fill="var(--text)" font-variant-numeric="tabular-nums">${total}</text>
    <text x="${cx}" y="136" text-anchor="middle" font-size="12" font-weight="600" fill="var(--muted)">${esc(tr('proyek'))}</text>
  </svg>`;
}

function renderNetProfitCard(series, fin) {
  const vals = series.map(s => (Number(s.income) || 0) - (Number(s.expense) || 0));
  const maxAbs = Math.max(1, ...vals.map(v => Math.abs(v)));
  const sixIncome = series.reduce((s, x) => s + (Number(x.income) || 0), 0);
  const sixExpense = series.reduce((s, x) => s + (Number(x.expense) || 0), 0);
  const avgNet = series.length ? series.reduce((s, x) => s + ((Number(x.income) || 0) - (Number(x.expense) || 0)), 0) / series.length : 0;
  const bars = series.map((s, i) => {
    const v = vals[i];
    const h = v === 0 ? 4 : Math.max(6, Math.round(Math.abs(v) / maxAbs * 100));
    const color = i === series.length - 1 ? '#6C25BE' : '#D8CCFF';
    return `<div class="npc-bar-col"><div class="npc-bar" style="height:${h}%;background:${color}"><span class="npc-bar-val">${fmtCompact(v)}</span></div><span class="npc-bar-label">${esc(s.label)}</span></div>`;
  }).join('');
  const guideBottom = Math.max(0, Math.min(100, 50 + (fin.net / maxAbs) * 50));
  const rangeLabel = series.length;
  return `
    <section class="card net-profit-card">
      <div class="card-head npc-head">
        <div>
          <h3>${esc(tr('Laba bersih bulanan'))}</h3>
          <p class="card-sub">${esc(tr('Pendapatan dikurangi pengeluaran'))}</p>
        </div>
        <div class="npc-head-right">
          <span class="npc-pill">${icon('calendar', 13)} ${esc(tr('{n} bulan', { n: rangeLabel }))}</span>
          <a class="text-link npc-link" href="#/keuangan">${esc(tr('Keuangan'))} ${icon('arrowRight', 14)}</a>
        </div>
      </div>
      <div class="npc-hero">
        <div class="npc-hero-value" title="${fmtRp(fin.net)}">${fmtRp(fin.net)}</div>
        <div class="npc-hero-label">${esc(tr('Laba bersih bulan ini'))}</div>
      </div>
      <div class="npc-chart">
        <div class="npc-guide" style="bottom:${guideBottom.toFixed(1)}%"><span class="npc-guide-pill">${fmtRp(fin.net)}</span></div>
        <div class="npc-bars">${bars}</div>
      </div>
      <div class="npc-breakdown">
        <div class="npc-breakdown-title">${esc(tr('Rincian keuangan'))}</div>
        <div class="npc-row">
          <span class="npc-badge npc-badge-lilac">${icon('wallet', 16)}</span>
          <span class="npc-row-text"><b>${esc(tr('Pendapatan'))}</b><small>${esc(tr('Total masuk'))}</small></span>
          <b class="npc-row-val">${fmtRp(fin.income)}</b>
        </div>
        <div class="npc-row">
          <span class="npc-badge npc-badge-peach">${icon('arrowUpRight', 16)}</span>
          <span class="npc-row-text"><b>${esc(tr('Pengeluaran'))}</b><small>${esc(tr('Total keluar'))}</small></span>
          <b class="npc-row-val">${fmtRp(fin.expense)}</b>
        </div>
        <div class="npc-row">
          <span class="npc-badge npc-badge-mint">${icon('trendUp', 16)}</span>
          <span class="npc-row-text"><b>${esc(tr('Laba bersih'))}</b><small>${esc(tr('Bulan ini'))}</small></span>
          <b class="npc-row-val">${fmtRp(fin.net)}</b>
        </div>
        <div class="npc-row">
          <span class="npc-badge npc-badge-blue">${icon('sparkles', 16)}</span>
          <span class="npc-row-text"><b>${esc(tr('Rata-rata 6 bulan'))}</b><small>${esc(tr('Trend bulanan'))}</small></span>
          <b class="npc-row-val">${fmtRp(avgNet)}</b>
        </div>
      </div>
    </section>`;
}

function renderReportsPage() {
  const fin = financeSummary();
  const crm = crmSummary();
  const off = offersSummary();
  const range = [3, 6, 12].includes(ui.chartRange) ? ui.chartRange : 6;
  const series = monthlySeries(range);
  const sixMonthIncome = series.reduce((s, x) => s + x.income, 0);
  const paidByClient = {};
  let allPaidTotal = 0;
  state.invoices.filter(i => i.status === 'lunas').forEach(i => {
    const amt = Number(i.amount) || 0;
    paidByClient[i.clientId] = (paidByClient[i.clientId] || 0) + amt;
    allPaidTotal += amt;
  });
  const clientRows = Object.entries(paidByClient).map(([cid, total]) => ({ id: cid, name: clientName(cid), total })).sort((a, b) => b.total - a.total).slice(0, 5);
  const maxClient = Math.max(1, ...clientRows.map(r => r.total));
  const teamRows = state.team.map(t => ({ id: t.id, name: t.name, role: t.role || tr('Anggota tim'), ...memberStats(t) })).sort((a, b) => b.open - a.open);
  const maxOpen = Math.max(1, ...teamRows.map(t => t.open));
  const funnel = LEAD_ORDER.map(stage => {
    const ls = state.leads.filter(l => l.stage === stage);
    return { stage, label: LEAD_STAGES[stage].label, count: ls.length, value: ls.reduce((s, l) => s + (Number(l.value) || 0), 0) };
  });
  const maxLeadCount = Math.max(1, ...funnel.map(f => f.count));
  const offerRows = OFFER_ORDER.map(s => {
    const os = state.offers.filter(o => o.status === s);
    return { key: s, label: OFFER_STATUS[s].label, count: os.length, value: os.reduce((sum, o) => sum + offerTotal(o), 0) };
  });
  const maxOfferCount = Math.max(1, ...offerRows.map(r => r.count));
  const STATUS_COLORS = { briefing: '#f2d38a', produksi: '#f7b89a', review: '#a8c8f5', selesai: '#a8d8b8' };
  const statusItems = PROJECT_STATUS_ORDER.map(s => ({ label: PROJECT_STATUS[s].label, value: state.projects.filter(p => p.status === s).length, color: STATUS_COLORS[s] }));
  const statusLegend = statusItems.filter(x => x.value > 0).map(it => `<div class="donut-legend-row"><span><i style="background:${it.color}"></i>${esc(it.label)}</span><b>${it.value}</b></div>`).join('') || `<div class="drawer-empty">${esc(tr('Belum ada proyek.'))}</div>`;
  const statusChart = state.projects.length ? `<div class="status-chart"><div class="status-canvas">${renderDonut(statusItems)}</div><div class="status-rows">${statusLegend}</div></div>` : `<div class="report-list"><div class="drawer-empty">${esc(tr('Belum ada proyek.'))}</div></div>`;

  const clientList = clientRows.length ? clientRows.map(r => reportRow(r.name, `<span title="${fmtRp(r.total)}">${fmtCompact(r.total)}</span>`, r.total / maxClient * 100, '', '#2c6e4f')).join('') : `<div class="drawer-empty">${esc(tr('Belum ada pembayaran lunas.'))}</div>`;
  const teamList = teamRows.length ? teamRows.map(t => reportRow(t.name, `${t.open} ${tr('tugas')} · ${t.projects} ${tr('proyek')}`, t.open / maxOpen * 100, t.role, '#6b5bd6')).join('') : `<div class="drawer-empty">${esc(tr('Belum ada anggota tim.'))}</div>`;
  const funnelList = funnel.map(f => reportRow(f.label, `${f.count} ${tr('lead')} · ${fmtCompact(f.value)}`, f.count / maxLeadCount * 100, '', '#3f7ae0')).join('');
  const offerList = offerRows.map(r => reportRow(r.label, `${r.count} · ${fmtCompact(r.value)}`, r.count / maxOfferCount * 100, '', '#b8860b')).join('');

  const rangePills = [3, 6, 12].map(n => `<button type="button" class="range-pill${range === n ? ' active' : ''}" data-action="set-chart-range" data-value="${n}" aria-pressed="${range === n}">${esc(tr(n + ' bln'))}</button>`).join('');

  const portfolio = `
    <section class="portfolio-card">
      <div class="portfolio-top">
        <div>
          <div class="portfolio-label">${esc(tr('Total pendapatan'))}</div>
          <div class="portfolio-value" title="${fmtRp(sixMonthIncome)}">${fmtCompact(sixMonthIncome)}</div>
          <div class="portfolio-sub">${esc(tr('{n} bulan terakhir', { n: range }))}</div>
        </div>
        <div class="portfolio-side">
          <span class="portfolio-badge${fin.growth !== null && fin.growth < 0 ? ' red' : ''}">${fin.growth === null ? esc(tr('Bulan baru')) : `${fin.growth >= 0 ? '+' : ''}${fin.growth}%`}</span>
          <div class="range-pills" role="group" aria-label="${esc(tr('Rentang grafik'))}">${rangePills}</div>
        </div>
      </div>
      <div class="legend" style="margin:10px 0 4px"><span><i style="background:#3f7ae0"></i>${esc(tr('Masuk'))}</span><span><i style="background:#2c2b28"></i>${esc(tr('Keluar'))}</span></div>
      ${renderCashflowChart(series, { color: '#2563eb', padX: 18, labelPad: 3.2 })}
      <div class="portfolio-foot">
        <span class="portfolio-foot-stat">${esc(tr('Laba bersih bulan ini'))} <b>${fmtCompact(fin.net)}</b></span>
        <a class="text-link" href="#/keuangan">${esc(tr('Keuangan'))} ${icon('arrowRight', 14)}</a>
      </div>
    </section>`;

  const assets = `
    <div class="assets-col">
      <div class="assets-head"><h3>${esc(tr('Ringkasan laporan'))}</h3><span>${esc(tr('Diperbarui otomatis'))}</span></div>
      <div class="assets-grid">
        <a class="asset-card mint" href="#/keuangan">
          <span class="asset-ic">${icon('sparkles', 18)}</span>
          <span class="asset-value" title="${fmtRp(fin.net)}">${fmtCompact(fin.net)}</span>
          <span class="asset-label">${esc(tr('Laba bersih'))}</span>
          <span class="asset-badge">Margin ${fin.margin}%</span>
        </a>
        <a class="asset-card lavender" href="#/penawaran">
          <span class="asset-ic">${icon('fileText', 18)}</span>
          <span class="asset-value">${off.winRate === null ? '—' : `${off.winRate}%`}</span>
          <span class="asset-label">${esc(tr('Tingkat menang'))}</span>
          <span class="asset-badge">${off.accepted} ${esc(tr('diterima'))}</span>
        </a>
        <a class="asset-card butter" href="#/crm">
          <span class="asset-ic">${icon('target', 18)}</span>
          <span class="asset-value">${crm.winRate === null ? '—' : `${crm.winRate}%`}</span>
          <span class="asset-label">${esc(tr('Konversi leads'))}</span>
          <span class="asset-badge">${crm.won} ${esc(tr('menang'))}</span>
        </a>
      </div>
    </div>`;

  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Analitik'))}</span>
        <h1>${heading('reports')}</h1>
        <p class="lead">${esc(tr('Ringkasan lintas modul: keuangan, pipeline leads, penawaran, beban tim, dan status proyek dihitung otomatis dari data yang sama.'))}</p>
      </div>
      <div class="head-actions">
        ${can('exportReports') ? `<button type="button" class="btn btn-ghost" data-action="export-report-csv">${icon('download', 15)} CSV</button>
        <button type="button" class="btn btn-ghost" data-action="export-report-xlsx">${icon('download', 15)} Excel</button>
        <button type="button" class="btn btn-ghost" data-action="export-report-pdf">${icon('fileText', 15)} PDF</button>` : `<span class="form-note">${esc(tr('Ekspor laporan hanya untuk CEO, Manajer, dan Keuangan.'))}</span>`}
      </div>
    </div>
    <div class="hero-grid">${portfolio}${assets}</div>
    <div class="bento-grid">
      <div class="bento-col">
        ${renderNetProfitCard(series, fin)}
        <section class="card">
          <div class="card-head">
            <div><h3>${esc(tr('Pipeline leads'))}</h3><p class="card-sub">${esc(tr('Jumlah dan nilai lead per tahap'))}</p></div>
            <a class="text-link" href="#/crm">CRM ${icon('arrowRight', 14)}</a>
          </div>
          <div class="report-list">${funnelList}</div>
        </section>
      </div>
      <div class="bento-col">
        <section class="card">
          <div class="card-head">
            <div><h3>${esc(tr('Beban tim'))}</h3><p class="card-sub">${esc(tr('Tugas aktif dan proyek berjalan per anggota'))}</p></div>
            <a class="text-link" href="#/tim">${esc(tr('Tim'))} ${icon('arrowRight', 14)}</a>
          </div>
          <div class="report-list">${teamList}</div>
        </section>
        <section class="card">
          <div class="card-head">
            <div><h3>${esc(tr('Pendapatan per klien'))}</h3><p class="card-sub">${esc(tr('Total invoice lunas · 5 klien teratas'))}</p></div>
          </div>
          <div class="report-list">${clientList}</div>
          <div class="report-foot">${esc(tr('Total pembayaran lunas'))} <b>${fmtCompact(allPaidTotal)}</b></div>
        </section>
      </div>
      <div class="bento-col">
        <section class="card">
          <div class="card-head">
            <div><h3>${esc(tr('Status proyek'))}</h3><p class="card-sub">${esc(tr('Sebaran proyek di setiap tahap'))}</p></div>
            <a class="text-link" href="#/proyek">${esc(tr('Proyek'))} ${icon('arrowRight', 14)}</a>
          </div>
          ${statusChart}
        </section>
        <section class="card">
          <div class="card-head">
            <div><h3>${esc(tr('Ringkasan penawaran'))}</h3><p class="card-sub">${esc(tr('Jumlah dan nilai per status'))}</p></div>
            <a class="text-link" href="#/penawaran">${esc(tr('Penawaran'))} ${icon('arrowRight', 14)}</a>
          </div>
          <div class="report-list">${offerList}</div>
        </section>
      </div>
    </div>`;
}

/* ---------- Google Drive integration (frontend) ---------- */
let gdStatus = { configured: false, connected: false, folderId: '', accountEmail: '', connectedAt: null };
async function loadGoogleDriveStatus(silent) {
  if (!api.enabled || !api.user) return;
  try {
    const res = await apiRequest('/api/integrations');
    if (!res.ok) return;
    const body = await res.json();
    const item = (body.integrations || []).find(x => x.provider === 'google-drive');
    if (item) gdStatus = { configured: !!body.configured, connected: !!item.connected, folderId: item.folderId || '', accountEmail: item.accountEmail || '', connectedAt: item.connectedAt || null, configured: !!body.configured, redirectUri: body.redirectUri || '' };
    if (!silent) render();
  } catch (err) { /* noop */ }
}
async function connectGoogleDrive() {
  if (!gdStatus.configured) { showToast(tr('Google Drive belum dikonfigurasi di server.'), 'error'); return; }
  try {
    const res = await apiRequest('/api/integrations/google-drive/auth-url');
    const body = await res.json().catch(() => ({}));
    if (!res.ok) { showToast(body.error || tr('Gagal memulai koneksi.'), 'error'); return; }
    window.open(body.url, '_blank', 'noopener');
    showToast(tr('Selesaikan login Google di tab baru, lalu kembali ke sini.'));
  } catch (err) { showToast(tr('Koneksi ke server gagal.'), 'error'); }
}
async function disconnectGoogleDrive() {
  if (!window.confirm(tr('Putuskan koneksi Google Drive?'))) return;
  try {
    const res = await apiRequest('/api/integrations/google-drive/disconnect', { method: 'POST' });
    if (!res.ok) { const b = await res.json().catch(()=>({})); showToast(b.error || tr('Gagal memutuskan.'), 'error'); return; }
    await loadGoogleDriveStatus(true);
    showToast(tr('Google Drive diputuskan.'));
    render();
  } catch (err) { showToast(tr('Koneksi ke server gagal.'), 'error'); }
}
async function saveGoogleDriveFolder() {
  const input = document.getElementById('gd-folder-input');
  const folderId = input ? String(input.value || '').trim() : '';
  try {
    const res = await apiRequest('/api/integrations/google-drive/config', { method: 'PUT', body: JSON.stringify({ folderId }) });
    if (!res.ok) { const b = await res.json().catch(()=>({})); showToast(b.error || tr('Gagal menyimpan.'), 'error'); return; }
    await loadGoogleDriveStatus(true);
    showToast(tr('Folder Google Drive disimpan.'));
    render();
  } catch (err) { showToast(tr('Koneksi ke server gagal.'), 'error'); }
}
async function uploadToGoogleDrive(file, projectId) {
  if (!file) return;
  if (!gdStatus.connected) { showToast(tr('Google Drive belum terhubung.'), 'error'); return; }
  if (file.size > 20 * 1024 * 1024) { showToast(tr('File terlalu besar (maks 20 MB).'), 'error'); return; }
  const reader = new FileReader();
  reader.onload = async () => {
    const result = String(reader.result || '');
    const base64 = result.includes(',') ? result.split(',')[1] : result;
    showToast(tr('Mengunggah ke Google Drive...'));
    try {
      const res = await apiRequest('/api/integrations/google-drive/upload', { method: 'POST', body: JSON.stringify({ filename: file.name, mimeType: file.type || 'application/octet-stream', data: base64 }) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) { showToast(body.error || tr('Gagal mengunggah.'), 'error'); return; }
      const p = projectId ? projectById(projectId) : null;
      if (p) {
        if (!Array.isArray(p.attachments)) p.attachments = [];
        p.attachments.push({ id: uid('a'), name: body.file.name, url: body.file.url, createdAt: todayISO() });
        scheduleServerSave();
        render();
      }
      showToast(tr('File berhasil diunggah ke Google Drive.'));
    } catch (err) { showToast(tr('Koneksi ke server gagal.'), 'error'); }
  };
  reader.onerror = () => showToast(tr('File gagal dibaca.'), 'error');
  reader.readAsDataURL(file);
}

/* ---------- audit log page ---------- */
const AUDIT_FILTERS = [['semua', 'Semua'], ['auth', 'Login'], ['state', 'Data'], ['user', 'Tim'], ['data', 'Reset/Impor'], ['integration', 'Integrasi'], ['report', 'Ekspor'], ['reminders', 'Pengingat']];
function auditTone(action) {
  if (String(action || '').startsWith('auth')) return 'blue';
  if (String(action || '').startsWith('user')) return 'gold';
  if (String(action || '').startsWith('data')) return 'red';
  if (String(action || '').startsWith('integration')) return 'green';
  return 'muted';
}
function auditLabel(action) {
  const map = {
    'auth.login': 'Masuk', 'auth.logout': 'Keluar', 'auth.password': 'Ubah kata sandi', 'auth.register': 'Pendaftaran',
    'workspace.create': 'Buat ruang kerja', 'state.update': 'Ubah data', 'data.reset': 'Reset data', 'data.import': 'Impor data',
    'data.export': 'Ekspor cadangan', 'report.export': 'Ekspor laporan', 'user.create': 'Tambah anggota', 'user.update': 'Ubah anggota',
    'user.update_self': 'Ubah profil', 'user.delete': 'Hapus anggota', 'integration.connect': 'Hubungkan integrasi',
    'integration.disconnect': 'Putus integrasi', 'integration.config': 'Pengaturan integrasi', 'reminders.run': 'Jalankan pengingat'
  };
  return map[action] || action || '-';
}
async function loadAuditData() {
  ui.auditLoading = true;
  try {
    const filter = ui.auditFilter && ui.auditFilter !== 'semua' ? `?action=${encodeURIComponent(ui.auditFilter)}` : '';
    const res = await apiRequest('/api/audit' + filter);
    if (res.ok) { const body = await res.json(); ui.auditData = body.logs || []; }
  } catch (err) { /* noop */ }
  ui.auditLoading = false;
  render();
}
async function loadAccountSessions() {
  if (!api.enabled || !api.user) return;
  ui.sessionsLoading = true;
  try {
    const res = await apiRequest('/api/auth/sessions');
    if (res.ok) { const body = await res.json(); ui.sessionsData = body.sessions || []; }
  } catch (err) { /* noop */ }
  ui.sessionsLoading = false;
  render();
}
async function logoutOtherSessions() {
  if (!api.enabled || !api.user) return;
  if (!window.confirm(tr('Keluar dari semua perangkat lain? Sesi ini tetap aktif.'))) return;
  try {
    const res = await apiRequest('/api/auth/logout-others', { method: 'POST' });
    if (!res.ok) { const b = await res.json().catch(() => ({})); showToast(b.error || tr('Gagal mengeluarkan perangkat lain.'), 'error'); return; }
    ui.sessionsData = null;
    await loadAccountSessions();
    showToast(tr('Perangkat lain berhasil dikeluarkan.'));
  } catch (err) { showToast(tr('Koneksi ke server gagal.'), 'error'); }
}
async function exportAuditCSV() {
  if (!guardPermission('viewAudit')) return;
  try {
    const res = await apiRequest('/api/audit/export');
    if (!res.ok) { showToast(tr('Gagal mengekspor audit log.'), 'error'); return; }
    const blob = await res.blob();
    downloadBlob(blob, `audit-log-${todayISO()}.csv`);
    showToast(tr('Audit log berhasil diekspor.'));
  } catch (err) { showToast(tr('Koneksi ke server gagal.'), 'error'); }
}
function renderAuditPage() {
  if (!ui.auditData && !ui.auditLoading) loadAuditData();
  const logs = ui.auditData || [];
  const chips = AUDIT_FILTERS.map(([key, label]) => `<button type="button" class="chip${ui.auditFilter === key ? ' active' : ''}" data-action="set-audit-filter" data-value="${key}">${esc(tr(label))}</button>`).join('');
  const rows = logs.map(l => `<tr>
    <td><div class="cell-date">${esc(fmtDateTime(l.createdAt))}</div></td>
    <td><div class="cell-client">${esc(l.userName || '-')}</div>${l.ip ? `<div class="cell-project">${esc(l.ip)}</div>` : ''}</td>
    <td>${pill(auditLabel(l.action), auditTone(l.action), false)}</td>
    <td>${esc(l.summary || '-')}</td>
  </tr>`).join('');
  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Keamanan'))}</span>
        <h1>${heading('audit')}</h1>
        <p class="lead">${esc(tr('Catatan siapa mengubah data apa di ruang kerja ini. Hanya CEO dan Manajer yang dapat melihatnya.'))}</p>
      </div>
      <div class="head-actions">
        <button type="button" class="btn btn-ghost" data-action="refresh-audit">${icon('repeat', 15)} ${esc(tr('Segarkan'))}</button>
        <button type="button" class="btn btn-ghost" data-action="export-audit">${icon('download', 15)} CSV</button>
      </div>
    </div>
    <div class="chip-row" style="margin-bottom:14px">${chips}</div>
    <section class="card">
      ${ui.auditLoading && !logs.length ? `<div class="empty"><p>${esc(tr('Memuat audit log...'))}</p></div>` : logs.length ? `<div class="table-wrap"><table class="inv-table"><thead><tr><th>${esc(tr('Waktu'))}</th><th>${esc(tr('Pengguna'))}</th><th>${esc(tr('Aksi'))}</th><th>${esc(tr('Ringkasan'))}</th></tr></thead><tbody>${rows}</tbody></table></div>` : `<div class="empty"><span class="empty-ic">${icon('shield', 20)}</span><h4>${esc(tr('Belum ada catatan audit'))}</h4><p>${esc(tr('Aktivitas login, perubahan data, dan pengelolaan tim akan muncul di sini.'))}</p></div>`}
    </section>`;
}

/* ---------- owner: studio terdaftar ---------- */
async function loadOwnerData() {
  ui.ownerLoading = true;
  try {
    const res = await apiRequest('/api/owner/workspaces');
    if (res.ok) ui.ownerData = await res.json();
  } catch (err) { /* noop */ }
  ui.ownerLoading = false;
  render();
}
function renderOwnerPage() {
  if (!isOwnerUser()) return renderDashboardPage();
  if (!ui.ownerData && !ui.ownerLoading) loadOwnerData();
  const o = ui.ownerData;
  if (!o) return `<div class="page-head"><div><span class="eyebrow">${esc(tr('Pemilik aplikasi'))}</span><h1>${heading('owner')}</h1><p class="lead">${esc(tr('Memuat daftar studio...'))}</p></div></div><section class="card"><div class="empty"><p>${esc(tr('Memuat data studio...'))}</p></div></section>`;
  const all = o.workspaces || [];
  const q = (ui.ownerQuery || '').trim().toLowerCase();
  let list = q ? all.filter(w => [w.name, w.slug, w.ownerName, w.ownerEmail, w.lastActivitySummary, w.lastLoginBy].join(' ').toLowerCase().includes(q)) : all;
  const sortKey = ui.ownerSort || 'activity';
  if (sortKey === 'members') list = list.slice().sort((a, b) => b.memberCount - a.memberCount || a.name.localeCompare(b.name));
  else if (sortKey === 'logins') list = list.slice().sort((a, b) => b.loginUsers - a.loginUsers || a.name.localeCompare(b.name));
  else if (sortKey === 'name') list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
  else list = list.slice().sort((a, b) => String(b.lastActivityAt || '').localeCompare(String(a.lastActivityAt || '')));
  const s = o.summary || {};
  const rows = list.map(w => `<tr style="cursor:pointer" data-action="open-owner-studio" data-id="${esc(w.id)}" title="${esc(tr('Klik untuk melihat detail studio'))}">
    <td><div class="cell-client">${esc(w.name)}</div><div class="cell-project">${esc(w.slug)} · ${esc(tr('Dibuat'))} ${esc(fmtDateTime(w.createdAt))}</div></td>
    <td><div class="cell-client">${esc(w.ownerName || '-')}</div><div class="cell-project">${esc(w.ownerEmail || '')}</div></td>
    <td>${w.memberCount}</td>
    <td><div class="cell-client">${w.loginUsers} ${esc(tr('dari'))} ${w.memberCount}</div><div class="cell-project" style="max-width:220px" title="${esc(w.lastLoginAt ? (w.lastLoginBy || '-') + ' · ' + fmtDateTime(w.lastLoginAt) : tr('Belum ada login'))}">${w.lastLoginAt ? esc(w.lastLoginBy || '-') + ' · ' + esc(fmtDateTime(w.lastLoginAt)) : esc(tr('Belum ada login'))}</div></td>
    <td>${w.projects}</td>
    <td><div class="cell-date">${esc(fmtDateTime(w.lastActivityAt))}</div><div class="cell-project" style="max-width:280px" title="${esc((w.lastActivitySummary || '') + (w.lastActivityBy ? ' · ' + w.lastActivityBy : ''))}">${esc(w.lastActivitySummary || '')}${w.lastActivityBy ? ' · ' + esc(w.lastActivityBy) : ''}</div></td>
    <td>${w.active ? pill('Aktif', 'green') : pill('Tidak aktif', 'muted')}</td>
  </tr>`).join('');
  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Pemilik aplikasi'))}</span>
        <h1>${heading('owner')}</h1>
        <p class="lead">${esc(tr('Daftar semua studio yang memakai Geflow. Halaman ini hanya terlihat oleh pemilik aplikasi.'))}</p>
      </div>
      <div class="head-actions"><button type="button" class="btn btn-ghost" data-action="refresh-owner">${icon('repeat', 15)} ${esc(tr('Segarkan'))}</button></div>
    </div>
    <div class="monitor-grid">
      <div class="card monitor-stat"><span class="monitor-label">${esc(tr('Total studio'))}</span><b>${s.totalStudios || 0}</b><small>${esc(tr('Semua ruang kerja terdaftar'))}</small></div>
      <div class="card monitor-stat"><span class="monitor-label">${esc(tr('Studio aktif'))}</span><b class="ok"><i></i>${s.activeStudios || 0}</b><small>${esc(tr('Ada aktivitas dalam {n} hari terakhir', { n: o.activeDays || 30 }))}</small></div>
      <div class="card monitor-stat"><span class="monitor-label">${esc(tr('Total anggota aktif'))}</span><b>${s.totalMembers || 0}</b><small>${esc(tr('Akun aktif di semua studio'))}</small></div>
    </div>
    <section class="card">
      <div class="card-head"><div><h3>${esc(tr('Semua studio'))}</h3><p class="card-sub">${esc(tr('Jumlah anggota, pengguna yang pernah login, aktivitas terakhir, dan status tiap studio. Klik Segarkan untuk data terbaru.'))}</p></div></div>
      <div class="settings-body">
        <div class="toolbar" style="margin-bottom:12px">
          <div class="toolbar-right" style="width:100%">
            <span class="input-ic-wrap">${icon('search', 15)}<input id="owner-search" class="filter-input" style="min-width:250px" type="search" placeholder="${esc(tr('Cari studio, CEO, atau email...'))}" value="${esc(ui.ownerQuery || '')}" data-filter="ownerQuery" aria-label="${esc(tr('Cari studio'))}" /></span>
            <select class="filter-select" data-filter="ownerSort" aria-label="${esc(tr('Urutkan studio'))}">${options([
              { value: 'activity', label: tr('Aktivitas terbaru') },
              { value: 'members', label: tr('Anggota terbanyak') },
              { value: 'logins', label: tr('Pemakai terbanyak') },
              { value: 'name', label: tr('Nama studio (A–Z)') }
            ], sortKey)}</select>
            ${q || sortKey !== 'activity' ? `<button type="button" class="btn btn-ghost btn-sm" data-action="clear-owner-filters">${esc(tr('Reset'))}</button>` : ''}
          </div>
        </div>
        ${list.length ? `<div class="table-wrap"><table class="table"><thead><tr><th>${esc(tr('Studio'))}</th><th>${esc(tr('CEO'))}</th><th>${esc(tr('Anggota'))}</th><th>${esc(tr('Pemakai aplikasi'))}</th><th>${esc(tr('Proyek'))}</th><th>${esc(tr('Aktivitas terakhir'))}</th><th>${esc(tr('Status'))}</th></tr></thead><tbody>${rows}</tbody></table></div>` : all.length ? `<div class="empty"><span class="empty-ic">${icon('search', 20)}</span><h4>${esc(tr('Studio tidak ditemukan'))}</h4><p>${esc(tr('Ubah kata kunci pencarian atau reset filter.'))}</p><button type="button" class="btn btn-ghost btn-sm" data-action="clear-owner-filters">${esc(tr('Reset filter'))}</button></div>` : `<div class="empty"><span class="empty-ic">${icon('layers', 20)}</span><h4>${esc(tr('Belum ada studio'))}</h4><p>${esc(tr('Studio baru akan muncul di sini setelah mendaftar.'))}</p></div>`}
      </div>
    </section>`;
}

async function loadOwnerDetail(id) {
  try {
    const res = await apiRequest('/api/owner/workspaces/' + encodeURIComponent(id));
    const body = await res.json().catch(() => ({}));
    if (res.ok && body.workspace) ui.ownerDetail = { id, loading: false, data: body.workspace };
    else ui.ownerDetail = { id, loading: false, data: null, error: body.error || tr('Studio tidak ditemukan.') };
  } catch (err) {
    ui.ownerDetail = { id, loading: false, data: null, error: tr('Tidak dapat terhubung ke server.') };
  }
  if (ui.modal && ui.modal.type === 'owner-studio' && ui.modal.id === id) render();
}
function renderOwnerStudioModal() {
  const id = ui.modal.id;
  const detail = ui.ownerDetail && ui.ownerDetail.id === id ? ui.ownerDetail : null;
  const shell = (title, body, foot) => `<div class="overlay modal-overlay">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-head">
        <div><span class="eyebrow">${esc(tr('Detail studio'))}</span><h2 id="modal-title">${esc(title)}</h2></div>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="${esc(tr('Tutup'))}">${icon('x', 18)}</button>
      </div>
      <div class="modal-body">${body}</div>
      <div class="modal-foot"><div class="foot-spacer"></div>${foot || `<button type="button" class="btn btn-ghost" data-action="close-modal">${esc(tr('Tutup'))}</button>`}</div>
    </div>
  </div>`;
  if (!detail || detail.loading) return shell(tr('Memuat...'), `<div class="empty"><p>${esc(tr('Memuat detail studio...'))}</p></div>`);
  if (detail.error || !detail.data) return shell(tr('Gagal memuat'), `<div class="empty"><p>${esc(detail.error || tr('Studio tidak ditemukan.'))}</p></div>`);
  const w = detail.data;
  const members = w.members || [];
  const activities = w.recentActivity || [];
  const ownerText = w.owner ? `${w.owner.name} · ${w.owner.email}` : tr('Belum ada CEO');
  const memberRows = members.map(m => `<tr>
    <td><div class="cell-client">${esc(m.name)}${m.systemRole === 'ceo' ? ` <span class="pill pill-orange no-dot">${esc(tr('Pemilik'))}</span>` : ''}</div><div class="cell-project" style="max-width:220px" title="${esc(m.email)}">${esc(m.email)}${m.position ? ' · ' + esc(m.position) : ''}</div></td>
    <td>${esc(roleLabel(m.systemRole))}</td>
    <td>${m.lastLoginAt ? `<div class="cell-date">${esc(fmtDateTime(m.lastLoginAt))}</div>` : `<span class="form-note">${esc(tr('Belum pernah login'))}</span>`}</td>
    <td>${m.active ? pill('Aktif', 'green') : pill('Nonaktif', 'muted')}</td>
  </tr>`).join('');
  const activityRows = activities.map(a => `<tr>
    <td><div class="cell-date">${esc(fmtDateTime(a.createdAt))}</div></td>
    <td><div class="cell-client">${esc(a.userName || '-')}</div></td>
    <td><div class="cell-project" style="max-width:280px;white-space:normal" title="${esc(a.summary || '')}">${esc(a.summary || a.action || '')}</div></td>
  </tr>`).join('');
  const body = `
    <div class="data-stats" style="grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:10px">
      <div class="detail-box"><span>${esc(tr('Pemilik'))}</span><b title="${esc(ownerText)}">${esc(w.owner ? w.owner.name : '-')}</b></div>
      <div class="detail-box"><span>${esc(tr('Paket'))}</span><b>${esc(w.plan || 'Gratis')}</b></div>
      <div class="detail-box"><span>${esc(tr('Status'))}</span><b>${w.active ? esc(tr('Aktif')) : esc(tr('Tidak aktif'))}</b></div>
      <div class="detail-box"><span>${esc(tr('Aktivitas terakhir'))}</span><b title="${esc(w.lastActivitySummary || '')}">${esc(fmtDateTime(w.lastActivityAt))}</b></div>
    </div>
    <p class="form-note" style="margin:0 0 4px">${w.owner ? esc(w.owner.email) : esc(tr('Belum ada CEO'))} · ${esc(tr('{p} proyek, {c} klien', { p: w.projects || 0, c: w.clients || 0 }))}${w.lastActivitySummary ? ` · ${esc(w.lastActivitySummary)}${w.lastActivityBy ? ' (' + esc(w.lastActivityBy) + ')' : ''}` : ''}</p>
    <p class="form-note" style="margin:8px 0 0">${esc(tr('Halaman ini hanya untuk dilihat. Data studio tidak dapat diubah dari sini.'))}</p>
    <div class="drawer-section-head"><h4>${esc(tr('Daftar anggota'))}</h4><span>${members.length} ${esc(tr('akun'))}</span></div>
    ${members.length ? `<div class="table-wrap" style="padding:0"><table class="table" style="min-width:0"><thead><tr><th>${esc(tr('Anggota'))}</th><th>${esc(tr('Peran'))}</th><th>${esc(tr('Login terakhir'))}</th><th>${esc(tr('Status'))}</th></tr></thead><tbody>${memberRows}</tbody></table></div>` : `<div class="drawer-empty">${esc(tr('Belum ada anggota.'))}</div>`}
    <div class="drawer-section-head"><h4>${esc(tr('Aktivitas terakhir'))}</h4><span>${activities.length} ${esc(tr('catatan'))}</span></div>
    ${activities.length ? `<div class="table-wrap" style="padding:0"><table class="table" style="min-width:0"><thead><tr><th>${esc(tr('Waktu'))}</th><th>${esc(tr('Pengguna'))}</th><th>${esc(tr('Aktivitas'))}</th></tr></thead><tbody>${activityRows}</tbody></table></div>` : `<div class="drawer-empty">${esc(tr('Belum ada aktivitas tercatat.'))}</div>`}
  `;
  return shell(w.name, body);
}

/* ---------- monitoring page ---------- */
async function loadMonitorData() {
  ui.monitorLoading = true;
  try {
    const res = await apiRequest('/api/monitor');
    if (res.ok) ui.monitorData = await res.json();
  } catch (err) { /* noop */ }
  ui.monitorLoading = false;
  render();
}
function formatDuration(seconds) {
  let s = Math.max(0, Math.floor(Number(seconds) || 0));
  const d = Math.floor(s / 86400); s -= d * 86400;
  const h = Math.floor(s / 3600); s -= h * 3600;
  const m = Math.floor(s / 60); s -= m * 60;
  if (d) return `${d}h ${h}j ${m}m`;
  if (h) return `${h}j ${m}m`;
  if (m) return `${m}m ${s}d`;
  return `${s}d`;
}
function formatBytes(n) {
  const v = Number(n) || 0;
  if (v >= 1024 * 1024) return `${(v / 1024 / 1024).toFixed(1)} MB`;
  if (v >= 1024) return `${(v / 1024).toFixed(1)} KB`;
  return `${v} B`;
}
function renderMonitorPage() {
  if (!ui.monitorData && !ui.monitorLoading) loadMonitorData();
  const m = ui.monitorData;
  if (!m) return `<div class="page-head"><div><span class="eyebrow">${esc(tr('Pemantauan'))}</span><h1>${heading('monitor')}</h1><p class="lead">${esc(tr('Memuat status server...'))}</p></div></div><section class="card"><div class="empty"><p>${esc(tr('Memuat data pemantauan...'))}</p></div></section>`;
  const online = m.status === 'online';
  const checks = m.healthChecks || [];
  const errs = m.errors || [];
  const bars = checks.slice().reverse().map(c => `<span class="health-bar${c.ok ? ' ok' : ' bad'}" title="${esc(fmtDateTime(c.checkedAt))} · ${c.latencyMs} ms"></span>`).join('');
  const errorRows = errs.map(e => `<tr>
    <td><div class="cell-date">${esc(fmtDateTime(e.createdAt))}</div></td>
    <td>${pill(e.source === 'client' ? 'Browser' : 'Server', e.source === 'client' ? 'gold' : 'red', false)}</td>
    <td>${esc(e.method || '')}</td>
    <td><div class="cell-client">${esc(e.path || '-')}</div><div class="cell-project">${esc(e.message || '')}</div></td>
  </tr>`).join('');
  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Kesehatan sistem'))}</span>
        <h1>${heading('monitor')}</h1>
        <p class="lead">${esc(tr('Pantau status server, riwayat pemeriksaan kesehatan, dan kesalahan terbaru. Kesalahan baru juga masuk ke lonceng notifikasi CEO.'))}</p>
      </div>
      <div class="head-actions"><button type="button" class="btn btn-ghost" data-action="refresh-monitor">${icon('repeat', 15)} ${esc(tr('Segarkan'))}</button></div>
    </div>
    <div class="monitor-grid">
      <div class="card monitor-stat"><span class="monitor-label">${esc(tr('Status server'))}</span><b class="${online ? 'ok' : 'bad'}"><i></i>${online ? 'Online' : 'Gangguan'}</b><small>${esc(tr('Database'))}: ${esc(m.db.status)}</small></div>
      <div class="card monitor-stat"><span class="monitor-label">${esc(tr('Uptime proses'))}</span><b>${esc(formatDuration(m.uptimeSeconds))}</b><small>${esc(tr('Mulai'))}: ${esc(fmtDateTime(m.startedAt))}</small></div>
      <div class="card monitor-stat"><span class="monitor-label">${esc(tr('Rata-rata respons API'))}</span><b>${esc(String(m.metrics.avgApiMs))} ms</b><small>${esc(tr('{n} permintaan API', { n: m.metrics.apiRequests }))}</small></div>
      <div class="card monitor-stat"><span class="monitor-label">${esc(tr('Kesalahan tercatat'))}</span><b class="${m.metrics.errors ? 'bad' : 'ok'}">${m.metrics.errors}</b><small>${esc(tr('Memori'))}: ${esc(formatBytes(m.memory.rssBytes))}</small></div>
      <div class="card monitor-stat"><span class="monitor-label">${esc(tr('Ukuran database'))}</span><b>${esc(formatBytes(m.db.sizeBytes))}</b><small>${esc(tr('Pemeriksaan kesehatan terakhir'))}: ${checks[0] ? esc(fmtDateTime(checks[0].checkedAt)) : '-'}</small></div>
    </div>
    <div class="settings-grid">
      <section class="card">
        <div class="card-head"><div><h3>${esc(tr('Riwayat pemeriksaan kesehatan'))}</h3><p class="card-sub">${esc(tr('Server memeriksa dirinya setiap menit.'))}</p></div></div>
        <div class="settings-body">
          <div class="health-bars" aria-label="${esc(tr('Riwayat pemeriksaan kesehatan'))}">${bars || `<span class="form-note">${esc(tr('Belum ada data.'))}</span>`}</div>
          <div class="monitor-url"><span>${esc(tr('URL pemeriksaan uptime untuk pemantau eksternal'))}</span><code>${esc(m.healthUrl)}</code></div>
          <p class="form-note" style="margin:8px 0 0">${esc(tr('Pemantauan di dalam aplikasi hanya berjalan saat server hidup. Untuk pemberitahuan saat server mati total, daftarkan URL di atas ke layanan pemantau uptime eksternal.'))}</p>
        </div>
      </section>
      <section class="card">
        <div class="card-head"><div><h3>${esc(tr('Kesalahan terbaru'))}</h3><p class="card-sub">${esc(tr('Dari server dan browser pengguna. Maksimal 40 terakhir.'))}</p></div></div>
        <div class="settings-body">
          ${errs.length ? `<div class="table-wrap"><table class="inv-table"><thead><tr><th>${esc(tr('Waktu'))}</th><th>${esc(tr('Sumber'))}</th><th>${esc(tr('Metode'))}</th><th>${esc(tr('Detail'))}</th></tr></thead><tbody>${errorRows}</tbody></table></div>` : `<div class="empty"><span class="empty-ic">${icon('check', 20)}</span><h4>${esc(tr('Tidak ada kesalahan'))}</h4><p>${esc(tr('Server berjalan tanpa kesalahan tercatat.'))}</p></div>`}
        </div>
      </section>
    </div>`;
}

/* ---------- pengaturan page ---------- */
function renderSettingsPage() {
  const p = state.profile;
  const canManageStudio = isCeoUser();
  const canManageIntegrations = can('integrations');
  const avatarProfile = accountProfile();
  const hasPhoto = isPhotoData(avatarProfile.photo);
  if (api.enabled && api.user && !ui.sessionsData && !ui.sessionsLoading) loadAccountSessions();
  const activeSessions = Array.isArray(ui.sessionsData) ? ui.sessionsData : [];
  const counts = [
    [tr('Lead'), state.leads.length], [tr('Klien'), state.clients.length], [tr('Proyek'), state.projects.length], [tr('Penawaran'), state.offers.length],
    [tr('Tugas'), state.tasks.length], ['Invoice', state.invoices.length], [tr('Pengeluaran'), state.expenses.length], [tr('Anggota tim'), state.team.length]
  ];
  return `
    <div class="page-head">
      <div>
        <span class="eyebrow">${esc(tr('Preferensi'))}</span>
        <h1>${heading('settings')}</h1>
        <p class="lead">${esc(tr('Atur profil ruang kerja dan kelola data operasional. Data tersimpan di server dan dipakai bersama tim.'))}</p>
      </div>
    </div>
    <div class="settings-grid">
      <section class="card">
        <div class="card-head"><div><h3>${esc(tr('Profil studio'))}</h3><p class="card-sub">${esc(tr('Profil bersama ruang kerja studio. Hanya CEO yang dapat mengubahnya.'))}</p></div></div>
        ${canManageStudio ? `
        <form id="settings-form" class="settings-body">
          <div class="form-grid">
            ${formField(tr('Nama lengkap'), `<input class="input" name="name" type="text" required value="${esc(p.name)}" />`, 'span-2', '', true)}
            ${formField(tr('Jabatan'), `<input class="input" name="role" type="text" value="${esc(p.role)}" placeholder="${esc(tr('Contoh: Studio Lead'))}" />`)}
            ${formField(tr('Nama studio'), `<input class="input" name="studio" type="text" value="${esc(p.studio || 'GECREATIV')}" placeholder="GECREATIV" />`)}
          </div>
          <div class="settings-actions"><button type="submit" class="btn btn-primary">${icon('check', 15)} ${esc(tr('Simpan profil'))}</button></div>
        </form>` : `
        <div class="settings-body">
          <div class="data-stats">
            <div class="detail-box"><span>${esc(tr('Nama lengkap'))}</span><b>${esc(p.name)}</b></div>
            <div class="detail-box"><span>${esc(tr('Jabatan'))}</span><b>${esc(p.role)}</b></div>
            <div class="detail-box"><span>${esc(tr('Nama studio'))}</span><b>${esc(p.studio || 'GECREATIV')}</b></div>
          </div>
          <p class="form-note" style="margin:0;display:flex;align-items:center;gap:6px">${icon('lock', 14)} ${esc(tr('Profil studio terkunci. Hanya CEO yang dapat mengubahnya.'))}</p>
        </div>`}
      </section>
      <section class="card">
        <div class="card-head"><div><h3>${esc(tr('Avatar profil'))}</h3><p class="card-sub">${esc(tr('Ikon profil di sidebar. Pilih salah satu dari 6 avatar atau unggah foto sendiri.'))}</p></div></div>
        <div class="settings-body">
          <div class="avatar-upload">
            <span class="avatar-preview"><img src="${esc(profileImageSrc(avatarProfile))}" alt="" /></span>
            <div class="avatar-upload-main">
              <div class="avatar-upload-actions">
                <button type="button" class="btn btn-ghost btn-sm" data-action="upload-avatar-photo">${icon('upload', 14)} ${esc(tr('Unggah foto'))}</button>
                ${hasPhoto ? `<button type="button" class="btn btn-ghost btn-sm" data-action="remove-avatar-photo">${icon('trash', 14)} ${esc(tr('Hapus foto'))}</button>` : ''}
              </div>
              <p class="form-note" style="margin:0">${esc(tr('Foto disimpan di akun Anda. Maksimal 5 MB. Tanpa foto, avatar yang dipilih tetap dipakai.'))}</p>
            </div>
          </div>
          <input id="avatar-photo-input" type="file" accept="image/png,image/jpeg,image/webp" hidden />
          <div class="avatar-options compact">
            ${AVATAR_OPTIONS.map((a, i) => `<button type="button" class="avatar-option${!hasPhoto && safeAvatarId(avatarProfile.avatarId) === a.id ? ' active' : ''}" data-action="set-avatar" data-value="${a.id}" aria-label="${esc(tr('Pilih avatar {n}', { n: i + 1 }))}"><img src="${a.src}" alt="" loading="lazy" /></button>`).join('')}
          </div>
        </div>
      </section>
      <section class="card settings-account">
        <div class="card-head"><div><h3>${esc(tr('Akun login'))}</h3><p class="card-sub">${esc(tr('Pengguna yang sedang masuk dan pengaturan kata sandi.'))}</p></div></div>
        <div class="settings-body">
          <div class="data-stats" style="grid-template-columns:repeat(2,minmax(0,1fr))"><div class="detail-box"><span>${esc(tr('Email'))}</span><b>${esc(api.user ? api.user.email : tr('Mode lokal'))}</b></div><div class="detail-box"><span>${esc(tr('Peran'))}</span><b>${esc(api.user ? roleLabel(api.user.systemRole) : '-')}</b></div></div>
          ${api.user ? `<p class="form-note" style="margin:0">${esc(tr(ROLE_HINTS[api.user.systemRole] || ''))}</p>` : ''}
          ${api.enabled && api.user ? `
          <form id="password-form" class="settings-body" style="padding:0">
            <div class="form-grid">
              ${formField(tr('Kata sandi saat ini'), `<input class="input" name="currentPassword" type="password" required />`)}
              ${formField(tr('Kata sandi baru'), `<input class="input" name="newPassword" type="password" required minlength="6" />`)}
            </div>
            <div class="settings-actions"><button type="submit" class="btn btn-primary">${icon('check', 15)} ${esc(tr('Ubah kata sandi'))}</button></div>
          </form>

          ` : ''}
          ${api.enabled && api.user ? `
          <div class="data-stats" style="grid-template-columns:repeat(2,minmax(0,1fr))">
            <div class="detail-box"><span>${esc(tr('Perangkat aktif'))}</span><b>${activeSessions.length || (ui.sessionsLoading ? tr('Memuat...') : '-')}</b></div>
            <div class="detail-box"><span>${esc(tr('Perangkat ini'))}</span><b>${esc(tr('Sesi saat ini'))}</b></div>
          </div>
          <div class="data-actions" style="margin-top:10px">
            <button type="button" class="btn btn-ghost btn-sm" data-action="logout-other-sessions">${icon('arrowRight', 14)} ${esc(tr('Keluar dari perangkat lain'))}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="refresh-sessions">${icon('repeat', 14)} ${esc(tr('Segarkan'))}</button>
          </div>` : ''}
        </div>
      </section>
      <section class="card settings-integrations">
        <div class="card-head"><div><h3>${esc(tr('Integrasi'))}</h3><p class="card-sub">${esc(tr('Hubungkan layanan eksternal. Saat ini mendukung Google Drive untuk lampiran file.'))}</p></div></div>
        <div class="settings-body">
          <div class="data-stats" style="grid-template-columns:repeat(2,minmax(0,1fr))">
            <div class="detail-box"><span>${esc(tr('Google Drive'))}</span><b>${gdStatus.configured ? (gdStatus.connected ? esc(tr('Terhubung')) : esc(tr('Belum terhubung'))) : esc(tr('Belum aktif'))}</b></div>
            ${gdStatus.accountEmail ? `<div class="detail-box"><span>${esc(tr('Akun'))}</span><b>${esc(gdStatus.accountEmail)}</b></div>` : ''}
          </div>
          ${!canManageIntegrations ? `<p class="form-note" style="margin:0;display:flex;align-items:center;gap:6px">${icon('lock', 14)} ${esc(tr('Integrasi terkunci. Hanya CEO yang dapat mengubahnya.'))}</p>` : ''}
          ${canManageIntegrations && !gdStatus.configured ? `
          <p class="form-note" style="margin:0">${esc(tr('Google Drive belum diaktifkan di ruang kerja ini. Hubungi pengelola aplikasi untuk mengaktifkannya.'))}</p>` : ''}
          ${canManageIntegrations && gdStatus.configured ? `
          <div class="form-grid" style="margin-bottom:10px">
            ${formField(tr('Folder ID Google Drive (opsional)'), `<input class="input" id="gd-folder-input" type="text" value="${esc(gdStatus.folderId || '')}" placeholder="${esc(tr('Kosongkan untuk root My Drive'))}" />`)}
          </div>
          <div class="data-actions" style="margin-bottom:12px">
            <button type="button" class="btn btn-ghost btn-sm" data-action="gd-save-folder">${icon('check', 14)} ${esc(tr('Simpan folder'))}</button>
            ${gdStatus.connected ? `<button type="button" class="btn btn-ghost btn-sm" data-action="gd-disconnect">${icon('x', 14)} ${esc(tr('Putuskan'))}</button>` : `<button type="button" class="btn btn-primary btn-sm" data-action="gd-connect">${icon('upload', 14)} ${esc(tr('Hubungkan Google Drive'))}</button>`}
            <button type="button" class="btn btn-ghost btn-sm" data-action="gd-refresh">${icon('repeat', 14)} ${esc(tr('Segarkan status'))}</button>
          </div>` : ''}
          ${canManageIntegrations && gdStatus.configured ? `<p class="form-note" style="margin:0">${esc(tr('Setelah terhubung, tombol "Unggah ke Google Drive" muncul di detail proyek untuk lampiran.'))}</p>` : ''}
        </div>
      </section>
      <section class="card" style="grid-column:1 / -1">
        <div class="card-head"><div><h3>${esc(tr('Pengingat otomatis'))}</h3><p class="card-sub">${esc(tr('Server memeriksa invoice jatuh tempo dan tenggat tugas secara berkala. Hasilnya muncul di lonceng notifikasi.'))}</p></div></div>
        <div class="settings-body">
          ${can('manageReminders') ? `
          <form id="reminders-form" class="settings-body" style="padding:0">
            <div class="form-grid">
              <label class="check-field span-2"><input type="checkbox" name="enabled"${state.reminders && state.reminders.enabled === false ? '' : ' checked'} /> <span>${esc(tr('Aktifkan pengingat tagihan dan tenggat tugas'))}</span></label>
              ${formField(tr('Ingatkan invoice sebelum jatuh tempo'), `<select class="input" name="daysBefore">${options([{ value: 1, label: tr('1 hari') }, { value: 3, label: tr('3 hari') }, { value: 7, label: tr('7 hari') }], state.reminders ? state.reminders.daysBefore : 3)}</select>`)}
            </div>
            <div class="settings-actions"><button type="submit" class="btn btn-primary">${icon('check', 15)} ${esc(tr('Simpan pengingat'))}</button></div>
          </form>` : `<p class="form-note" style="margin:0">${esc(tr('Hanya CEO, Manajer, dan Keuangan yang dapat mengubah pengaturan pengingat.'))}</p>`}
          <div class="data-actions" style="margin-top:12px">
            <button type="button" class="btn btn-ghost btn-sm" data-action="enable-browser-notif">${icon('bell', 14)} ${esc(tr('Aktifkan notifikasi browser'))}</button>
            ${can('manageReminders') ? `<button type="button" class="btn btn-ghost btn-sm" data-action="run-reminders">${icon('repeat', 14)} ${esc(tr('Jalankan sekarang'))}</button>` : ''}
          </div>
          <p class="form-note" style="margin:8px 0 0">${esc(tr('Pengingat dihitung otomatis setiap 30 menit dan saat server mulai. Notifikasi browser hanya tampil setelah Anda mengizinkannya.'))}</p>
        </div>
      </section>
      <section class="card" style="grid-column:1 / -1">
        <div class="card-head"><div><h3>${esc(tr('Data & backup'))}</h3><p class="card-sub">${esc(tr('Ekspor semua data ke file JSON, atau pulihkan dari file cadangan.'))}</p></div></div>
        <div class="settings-body">
          <div class="data-stats">${counts.map(([label, n]) => `<div class="detail-box"><span>${esc(label)}</span><b>${n}</b></div>`).join('')}</div>
          ${isCeoUser() ? `
          <div class="data-actions">
            <button type="button" class="btn btn-ghost" data-action="export-data">${icon('download', 15)} ${esc(tr('Ekspor data'))}</button>
            <button type="button" class="btn btn-ghost" data-action="import-data">${icon('upload', 15)} ${esc(tr('Impor data'))}</button>
          </div>
          <p class="form-note" style="margin:14px 0 0">${esc(tr('File cadangan memuat seluruh modul: CRM, klien, proyek, penawaran, keuangan, tim, dan agenda. Impor akan mengganti data yang ada.'))}</p>` : `<p class="form-note" style="margin:14px 0 0">${esc(tr('Ekspor dan impor data hanya dapat dilakukan oleh CEO.'))}</p>`}
        </div>
      </section>
      ${isCeoUser() ? `
      <section class="card settings-danger">
        <div class="card-head"><div><h3>${esc(tr('Mulai ulang data'))}</h3><p class="card-sub">${esc(tr('Ganti semua data dengan data contoh bawaan aplikasi.'))}</p></div></div>
        <div class="settings-body">
          <p class="form-note warn" style="margin:0 0 12px">${esc(tr('Tindakan ini menghapus perubahan yang Anda buat. Ekspor data dulu bila perlu.'))}</p>
          <div class="data-actions" style="flex-wrap:nowrap">
            <button type="button" class="btn btn-danger-ghost" data-action="reset-data">${icon('repeat', 15)} ${esc(tr('Kembalikan data contoh'))}</button>
            <button type="button" class="btn btn-danger-ghost" data-action="reset-empty">${icon('trash', 15)} ${esc(tr('Mulai dari 0'))}</button>
          </div>
        </div>
      </section>` : ''}
      <section class="card settings-lang">
        <div class="card-head"><div><h3>${esc(tr('Bahasa'))}</h3><p class="card-sub">${esc(tr('Pilih bahasa tampilan aplikasi.'))}</p></div></div>
        <div class="settings-body">
          <div class="lang-options">
            <button type="button" class="lang-option${lang === 'id' ? ' active' : ''}" data-action="set-lang" data-value="id"><b>Bahasa Indonesia</b><span>${esc(tr('Tampilan lengkap berbahasa Indonesia.'))}</span></button>
            <button type="button" class="lang-option${lang === 'en' ? ' active' : ''}" data-action="set-lang" data-value="en"><b>English</b><span>${esc(tr('Bahasa Inggris dasar untuk tampilan.'))}</span></button>
          </div>
        </div>
      </section>
    </div>
    <div class="settings-logout-bar" style="margin-top:18px;display:flex;justify-content:flex-start">
      <button type="button" class="btn btn-ghost" data-action="logout" style="min-width:220px">${icon('arrowRight', 15)} ${esc(tr('Keluar'))}</button>
    </div>`;
}

/* ---------- drawers ---------- */
function renderDrawer() {
  if (!ui.drawer) return '';
  if (ui.drawer.type === 'project') return renderProjectDrawer(ui.drawer.id);
  if (ui.drawer.type === 'client') return renderClientDrawer(ui.drawer.id);
  if (ui.drawer.type === 'member') return renderMemberDrawer(ui.drawer.id);
  return '';
}

function deliverableStatusOptions(current) {
  return [
    ['draft', tr('Draf')], ['review', tr('Menunggu review')], ['approved', tr('Disetujui')], ['revision', tr('Revisi')]
  ].map(([v, l]) => `<option value="${v}"${v === current ? ' selected' : ''}>${esc(l)}</option>`).join('');
}
function renderDeliverableList(p) {
  const items = projectDeliverables(p.id);
  if (!items.length) return `<div class="drawer-empty">${esc(tr('Belum ada hasil proyek.'))}</div>`;
  return items.map(d => `
    <div class="deliverable-item">
      <div class="deliverable-main">
        <span class="deliverable-icon">${icon(d.type === 'link' ? 'link' : 'fileText', 14)}</span>
        <div>
          <a class="deliverable-name" href="${esc(d.url)}" target="_blank" rel="noopener">${esc(d.name)} <span class="deliverable-version">v${d.version}</span></a>
          <div class="deliverable-meta">${d.type === 'file' && d.size ? esc(formatBytes(d.size)) + ' · ' : ''}${esc(d.createdBy ? (teamById(d.createdBy)?.name || '') : '')}${d.createdBy ? ' · ' : ''}${fmtShort(d.createdAt)}</div>
          ${d.notes ? `<div class="deliverable-notes">${esc(d.notes)}</div>` : ''}
        </div>
      </div>
      <div class="deliverable-actions">
        ${canManageDeliverables(p) ? `<select class="input input-sm deliverable-status" data-deliverable-id="${d.id}">${deliverableStatusOptions(d.status)}</select>` : `<span class="pill ${d.status === 'approved' ? 'green' : d.status === 'review' ? 'amber' : d.status === 'revision' ? 'red' : 'gray'}">${esc(tr(d.status === 'approved' ? 'Disetujui' : d.status === 'review' ? 'Menunggu review' : d.status === 'revision' ? 'Revisi' : 'Draf'))}</span>`}
        ${canManageDeliverables(p) ? `<button type="button" class="icon-btn sm" data-action="delete-deliverable" data-id="${d.id}" title="${esc(tr('Hapus'))}">${icon('trash', 13)}</button>` : ''}
      </div>
    </div>`).join('');
}
function projectDeliverables(projectId) {
  return (state.deliverables || []).filter(d => d.projectId === projectId).sort((a, b) => (b.createdAt || '').localeCompare(a.createdAt || '') || (b.version || 0) - (a.version || 0));
}
function nextDeliverableVersion(projectId, name) {
  const existing = (state.deliverables || []).filter(d => d.projectId === projectId && d.name === name);
  if (!existing.length) return 1;
  return Math.max(...existing.map(d => Number(d.version) || 1)) + 1;
}
function canManageDeliverables(p) {
  if (!api.enabled) return true;
  if (!api.user) return false;
  if (can('manageOperations')) return true;
  return !!(p && Array.isArray(p.team) && p.team.includes(api.user.id));
}
function renderProjectDrawer(id) {
  const p = projectById(id);
  if (!p) return '';
  const c = clientById(p.clientId);
  const prog = projectProgress(p);
  const dl = deadlineInfo(p);
  const tasks = [...projectTasks(p.id)].sort((a, b) => {
    if (a.status === 'done' && b.status !== 'done') return 1;
    if (a.status !== 'done' && b.status === 'done') return -1;
    return a.due.localeCompare(b.due);
  });
  const doneCount = tasks.filter(t => t.status === 'done').length;
  const invs = state.invoices.filter(i => i.projectId === p.id).sort((a, b) => (b.issued || '').localeCompare(a.issued || ''));
  const today = todayISO();
  const endD = parseISO(p.deadline);
  const startD = parseISO(p.startDate);
  const dateLabel = d => `${d.getDate()} ${MONTHS_SHORT[d.getMonth()]} ${d.getFullYear()}`;

  const taskRows = tasks.map(t => {
    const done = t.status === 'done';
    const late = !done && t.due < today;
    return `<div class="dtask">
      <button type="button" class="tcheck${done ? ' checked' : ''}" data-action="toggle-task" data-id="${t.id}" aria-label="${esc(tr('Tandai selesai: {title}', { title: t.title }))}">${icon('check', 12)}</button>
      <button type="button" class="dtask-title${done ? ' done' : ''}" data-action="open-task" data-id="${t.id}">${esc(t.title)}</button>
      <span class="dtask-due${late ? ' red' : ''}">${done ? esc(tr('Selesai')) : fmtShort(t.due)}</span>
    </div>`;
  }).join('');

  const invoiceRows = invs.map(inv => `
    <button type="button" class="mini-invoice" data-action="open-invoice" data-id="${inv.id}">
      <span><b>${esc(inv.number)}</b><span>${fmtRp(inv.amount)}</span></span>
      <span class="mi-right">${invoicePill(inv)}${icon('chevronRight', 14, 'chev')}</span>
    </button>`).join('');

  return `<div class="drawer-scrim" data-action="close-drawer"></div>
    <aside class="drawer" role="dialog" aria-modal="true" aria-label="${esc(tr('Detail proyek {name}', { name: p.name }))}">
      <div class="drawer-head">
        <div>
          <span class="eyebrow">${esc(p.category)}</span>
          <h2>${esc(p.name)}</h2>
          <div class="drawer-sub">${clientMark(c, 'sm')}<span>${esc(c ? c.name : tr('Tanpa klien'))}</span>${statusPill(p)}</div>
        </div>
        <button type="button" class="icon-btn" data-action="close-drawer" aria-label="${esc(tr('Tutup panel'))}">${icon('x', 18)}</button>
      </div>
      <div class="drawer-body">
        <div class="drawer-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="open-modal" data-modal="project" data-id="${p.id}">${icon('edit', 14)} ${esc(tr('Edit proyek'))}</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="open-modal" data-modal="task" data-project-id="${p.id}" data-status="todo">${icon('plus', 15)} ${esc(tr('Tambah tugas'))}</button>
        </div>
        <div class="progress-panel">
          <div class="pp-top">
            <div><div class="pp-label">${esc(tr('Progres proyek'))}</div><div class="pp-value">${prog}%</div></div>
            ${pill(dl.label, dl.tone)}
          </div>
          <div class="pp-bar"><i style="width:${prog}%"></i></div>
          <div class="pp-note">${esc(tr('{done} dari {total} tugas selesai', { done: doneCount, total: tasks.length }))} · ${p.status === 'selesai' ? esc(tr('proyek telah diserahkan')) : esc(tr('tenggat {date}', { date: fmtShort(p.deadline) }))}</div>
        </div>
        <div class="detail-grid">
          <div class="detail-box"><span>${esc(tr('Tenggat'))}</span><b title="${fmtMedium(p.deadline)}">${dateLabel(endD)}</b></div>
          <div class="detail-box"><span>${esc(tr('Nilai proyek'))}</span><b>${fmtRp(p.budget)}</b></div>
          <div class="detail-box"><span>${esc(tr('Mulai'))}</span><b>${dateLabel(startD)}</b></div>
          <div class="detail-box"><span>${esc(tr('Tim proyek'))}</span>${avatarStack(p.team, 'sm', 4)}</div>
        </div>
        <div class="drawer-desc">${esc(p.description || tr('Belum ada deskripsi proyek.'))}</div>
        <div class="drawer-section-head"><h4>${esc(tr('Tugas proyek'))}</h4><span>${doneCount}/${tasks.length} ${esc(tr('selesai'))}</span></div>
        <div class="dtask-list">${taskRows || `<div class="drawer-empty">${esc(tr('Belum ada tugas. Tambahkan tugas pertama untuk proyek ini.'))}</div>`}</div>
        ${invs.length ? `<div class="drawer-section-head"><h4>${esc(tr('Invoice terkait'))}</h4><span>${invs.length} ${esc(tr('invoice'))}</span></div>${invoiceRows}` : ''}
        <div class="drawer-section-head"><h4>${esc(tr('Hasil proyek'))}</h4><span>${projectDeliverables(p.id).length} ${esc(tr('hasil'))}</span></div>
        <div class="deliverable-list">${renderDeliverableList(p)}</div>
        ${canManageDeliverables(p) ? `<div class="data-actions" style="margin-top:8px"><button type="button" class="btn btn-ghost btn-sm" data-action="open-modal" data-modal="deliverable" data-project-id="${p.id}">${icon('plus', 14)} ${esc(tr('Tambah hasil'))}</button></div>` : ''}
        <div class="drawer-section-head"><h4>${esc(tr('Lampiran'))}</h4><span>${(p.attachments || []).length} ${esc(tr('file'))}</span></div>
        <div class="attachment-list">${(p.attachments || []).map(a => `<a class="attachment-item" href="${esc(a.url)}" target="_blank" rel="noopener">${icon('fileText', 14)} ${esc(a.name)}</a>`).join('') || `<div class="drawer-empty">${esc(tr('Belum ada lampiran.'))}</div>`}</div>
        ${api.enabled && api.user ? `<div class="data-actions" style="margin-top:10px"><button type="button" class="btn btn-ghost btn-sm" data-action="upload-drive-attachment" data-id="${p.id}">${icon('upload', 14)} ${esc(tr('Unggah ke Google Drive'))}</button><input id="drive-upload-input" type="file" hidden /></div>` : ''}
      </div>
    </aside>`;
}

function fileToBase64(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => { const r = String(reader.result || ''); resolve(r.includes(',') ? r.split(',')[1] : r); };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
function renderDeliverableModal() {
  const pid = ui.modal.projectId || '';
  const p = projectById(pid);
  return modalShell('deliverable', '', tr('Hasil proyek'), tr('Tambah hasil proyek'), tr('Simpan'), `
    <div class="form-grid">
      ${formField(tr('Jenis'), `<select class="input" name="type"><option value="file">${esc(tr('File'))}</option><option value="link">${esc(tr('Link'))}</option></select>`)}
      ${formField(tr('Nama hasil'), `<input class="input" name="name" required placeholder="${esc(tr('Contoh: Desain feed Januari'))}" />`)}
      ${formField(tr('Versi'), `<input class="input" name="version" type="number" min="1" placeholder="${esc(tr('Otomatis jika kosong'))}" />`)}
      ${formField(tr('Status'), `<select class="input" name="status">${deliverableStatusOptions('draft')}</select>`)}
    </div>
    ${formField(tr('File'), `<input class="input" name="file" type="file" />`, '', tr('Maksimal 25 MB.'))}
    ${formField(tr('Link'), `<input class="input" name="url" type="url" placeholder="https://..." />`)}
    ${formField(tr('Catatan'), `<textarea class="input" name="notes" rows="3" placeholder="${esc(tr('Catatan revisi atau keterangan hasil'))}"></textarea>`)}
  `, '');
}
function renderClientDrawer(id) {
  const c = clientById(id);
  if (!c) return '';
  const projs = state.projects.filter(p => p.clientId === c.id).sort(byActiveDeadline);
  const activeCount = projs.filter(p => p.status !== 'selesai').length;
  const totalValue = projs.reduce((s, p) => s + Number(p.budget || 0), 0);
  const invs = state.invoices.filter(i => i.clientId === c.id).sort((a, b) => (b.issued || '').localeCompare(a.issued || '')).slice(0, 4);

  const projectRows = projs.map(p => {
    const s = PROJECT_STATUS[p.status];
    return `<button type="button" class="client-project" data-action="open-project" data-id="${p.id}">
                <span class="cp-main"><b>${esc(p.name)}</b><small>${esc(tr(p.category))} · ${s.label} · ${projectProgress(p)}%</small></span>
      ${icon('chevronRight', 15, 'chev')}
    </button>`;
  }).join('');

  const invoiceRows = invs.map(inv => `
    <button type="button" class="mini-invoice" data-action="open-invoice" data-id="${inv.id}">
      <span><b>${esc(inv.number)}</b><span>${inv.projectId ? esc(projectName(inv.projectId)) : esc(tr('Tanpa proyek'))}</span></span>
      <span class="mi-right"><span class="mi-amount">${fmtRp(inv.amount)}</span>${invoicePill(inv)}</span>
    </button>`).join('');

  const telHref = String(c.phone || '').replace(/[^+\d]/g, '');
  return `<div class="drawer-scrim" data-action="close-drawer"></div>
    <aside class="drawer" role="dialog" aria-modal="true" aria-label="${esc(tr('Detail klien {name}', { name: c.name }))}">
      <div class="drawer-head">
        <div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:2px">${clientMark(c, 'md')}${clientStatusPill(c.status)}</div>
          <h2>${esc(c.name)}</h2>
          <div class="drawer-sub"><span>${esc(c.industry)}</span></div>
        </div>
        <button type="button" class="icon-btn" data-action="close-drawer" aria-label="${esc(tr('Tutup panel'))}">${icon('x', 18)}</button>
      </div>
      <div class="drawer-body">
        <div class="drawer-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="open-modal" data-modal="client" data-id="${c.id}">${icon('edit', 14)} ${esc(tr('Edit klien'))}</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="open-modal" data-modal="project" data-client-id="${c.id}">${icon('plus', 15)} ${esc(tr('Tambah proyek'))}</button>
        </div>
        <div class="drawer-stats">
          <div class="detail-box"><span>${esc(tr('Proyek aktif'))}</span><b>${activeCount}</b></div>
          <div class="detail-box"><span>${esc(tr('Total proyek'))}</span><b>${projs.length}</b></div>
          <div class="detail-box"><span>${esc(tr('Nilai proyek'))}</span><b title="${fmtRp(totalValue)}">${fmtCompact(totalValue)}</b></div>
        </div>
        <div class="contact-panel">
          <div class="contact-row">${icon('users', 16)}<span>${esc(c.contact || tr('Belum ada kontak'))}</span><b>PIC</b></div>
          <a class="contact-row" href="mailto:${esc(c.email || '')}">${icon('mail', 16)}<span>${esc(c.email || tr('Belum ada email'))}</span></a>
          <a class="contact-row" href="tel:${esc(telHref)}">${icon('phone', 16)}<span>${esc(c.phone || tr('Belum ada telepon'))}</span></a>
        </div>
        <div class="drawer-section-head"><h4>${esc(tr('Catatan klien'))}</h4><span>${esc(tr('Sejak {year}', { year: c.since }))}</span></div>
        <div class="drawer-desc" style="margin-bottom:18px">${esc(c.notes || tr('Belum ada catatan untuk klien ini.'))}</div>
        <div class="drawer-section-head"><h4>${esc(tr('Proyek klien'))}</h4><span>${projs.length} ${esc(tr('proyek'))}</span></div>
        ${projectRows || `<div class="drawer-empty">${esc(tr('Belum ada proyek untuk klien ini.'))}</div>`}
        ${invs.length ? `<div class="drawer-section-head"><h4>${esc(tr('Invoice terbaru'))}</h4><span>${invs.length} ${esc(tr('invoice'))}</span></div>${invoiceRows}` : ''}
      </div>
    </aside>`;
}

function renderMemberDrawer(id) {
  const t = teamById(id);
  if (!t) return '';
  const st = memberStats(t);
  const today = todayISO();
  const tasks = state.tasks.filter(x => x.assigneeId === t.id && x.status !== 'done').sort((a, b) => a.due.localeCompare(b.due));
  const projects = state.projects.filter(p => (p.team || []).includes(t.id) && p.status !== 'selesai').sort(byActiveDeadline);
  const taskRows = tasks.map(x => {
    const late = x.due < today;
    return `<button type="button" class="client-project" data-action="open-task" data-id="${x.id}">
      <span class="cp-main"><b>${esc(x.title)}</b><small>${esc(projectName(x.projectId))} · ${TASK_STATUS[x.status].label} · ${late ? esc(tr('lewat {date}', { date: fmtShort(x.due) })) : fmtShort(x.due)}</small></span>
      ${icon('chevronRight', 15, 'chev')}
    </button>`;
  }).join('');
  const projectRows = projects.map(p => `<button type="button" class="client-project" data-action="open-project" data-id="${p.id}">
      <span class="cp-main"><b>${esc(p.name)}</b><small>${esc(p.category)} · ${PROJECT_STATUS[p.status].label} · ${projectProgress(p)}%</small></span>
      ${icon('chevronRight', 15, 'chev')}
    </button>`).join('');
  return `<div class="drawer-scrim" data-action="close-drawer"></div>
    <aside class="drawer" role="dialog" aria-modal="true" aria-label="${esc(tr('Detail anggota {name}', { name: t.name }))}">
      <div class="drawer-head">
        <div>
          <div style="display:flex;align-items:center;gap:8px;margin-bottom:2px">${pill('Anggota tim', 'gold')}</div>
          <h2>${esc(t.name)}</h2>
          <div class="drawer-sub"><span>${esc(t.role || tr('Anggota tim'))}</span></div>
        </div>
        <button type="button" class="icon-btn" data-action="close-drawer" aria-label="${esc(tr('Tutup panel'))}">${icon('x', 18)}</button>
      </div>
      <div class="drawer-body">
        <div class="drawer-actions">
          <button type="button" class="btn btn-ghost btn-sm" data-action="open-modal" data-modal="team" data-id="${t.id}">${icon('edit', 14)} ${esc(tr('Edit anggota'))}</button>
          <button type="button" class="btn btn-primary btn-sm" data-action="open-modal" data-modal="task" data-assignee-id="${t.id}" data-status="todo">${icon('plus', 15)} ${esc(tr('Tambah tugas'))}</button>
        </div>
        <div class="drawer-stats">
          <div class="detail-box"><span>${esc(tr('Tugas aktif'))}</span><b>${st.open}</b></div>
          <div class="detail-box"><span>${esc(tr('Tugas selesai'))}</span><b>${st.done}</b></div>
          <div class="detail-box"><span>${esc(tr('Proyek aktif'))}</span><b>${st.projects}</b></div>
        </div>
        <div class="contact-panel">
          <div class="contact-row">${icon('mail', 16)}<span>${esc(t.email || tr('Belum ada email'))}</span><b>Email</b></div>
        </div>
        <div class="drawer-section-head"><h4>${esc(tr('Tugas berjalan'))}</h4><span>${tasks.length} ${esc(tr('tugas'))}</span></div>
        ${taskRows || `<div class="drawer-empty">${esc(tr('Tidak ada tugas aktif untuk anggota ini.'))}</div>`}
        <div class="drawer-section-head"><h4>${esc(tr('Proyek yang diikuti'))}</h4><span>${projects.length} ${esc(tr('proyek'))}</span></div>
        ${projectRows || `<div class="drawer-empty">${esc(tr('Belum ada proyek aktif.'))}</div>`}
      </div>
    </aside>`;
}

/* ---------- modals ---------- */
function renderModal() {
  if (!ui.modal) return '';
  switch (ui.modal.type) {
    case 'project': return renderProjectModal();
    case 'client': return renderClientModal();
    case 'task': return renderTaskModal();
    case 'invoice': return renderInvoiceModal();
    case 'expense': return renderExpenseModal();
    case 'event': return renderEventModal();
    case 'lead': return renderLeadModal();
    case 'offer': return renderOfferModal();
    case 'team': return renderTeamModal();
    case 'deliverable': return renderDeliverableModal();
    case 'owner-studio': return renderOwnerStudioModal();
    default: return '';
  }
}

function modalShell(type, id, eyebrow, title, submitLabel, body, deleteLabel) {
  return `<div class="overlay modal-overlay">
    <div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div class="modal-head">
        <div><span class="eyebrow">${esc(eyebrow)}</span><h2 id="modal-title">${esc(title)}</h2></div>
        <button type="button" class="icon-btn" data-action="close-modal" aria-label="${esc(tr('Tutup'))}">${icon('x', 18)}</button>
      </div>
      <form id="modal-form" data-entity="${type}" data-id="${esc(id || '')}">
        <div class="modal-body">${body}</div>
        <div class="modal-foot">
          ${id ? `<button type="button" class="btn btn-danger-ghost btn-sm" data-action="delete-entity" data-entity="${type}" data-id="${esc(id)}">${icon('trash', 15)} ${esc(deleteLabel || tr('Hapus'))}</button>` : ''}
          <div class="foot-spacer"></div>
          <button type="button" class="btn btn-ghost" data-action="close-modal">${esc(tr('Batal'))}</button>
          <button type="submit" class="btn btn-primary">${esc(submitLabel)}</button>
        </div>
      </form>
    </div>
  </div>`;
}
function formField(label, control, cls = '', hint = '', required = false) {
  return `<label class="field ${cls}"><span class="field-label">${esc(label)}${required ? ' <i>*</i>' : ''}</span>${control}${hint ? `<span class="field-hint">${esc(hint)}</span>` : ''}</label>`;
}
function clientOptions() {
  return state.clients.length ? state.clients.map(c => ({ value: c.id, label: c.name })) : [{ value: '', label: tr('Belum ada klien') }];
}
function projectOptions(selected, includeEmpty = true) {
  const opts = state.projects.map(p => ({ value: p.id, label: `${p.name} — ${clientName(p.clientId)}` }));
  return (includeEmpty ? `<option value="">${esc(tr('Tanpa proyek'))}</option>` : '') + options(opts, selected);
}

function renderProjectModal() {
  const existing = ui.modal.id ? projectById(ui.modal.id) : null;
  const p = existing || {
    name: '', clientId: ui.modal.clientId || (state.clients[0] ? state.clients[0].id : ''), category: 'Brand Identity',
    status: 'briefing', startDate: todayISO(), deadline: addDays(14), budget: 0, team: [], description: ''
  };
  const noClients = !state.clients.length;
  const clientSel = noClients ? `<select class="input" name="clientId" required><option value="">${esc(tr('Belum ada klien'))}</option></select>` : `<select class="input" name="clientId" required>${options(clientOptions(), p.clientId)}</select>`;
  const teamPicks = state.team.map(t => `<label class="pick"><input type="checkbox" name="team" value="${t.id}"${(p.team || []).includes(t.id) ? ' checked' : ''} /><span class="pick-body">${avatar(t, 'sm')}<span>${esc(t.name)}</span></span></label>`).join('');
  const body = `
    ${noClients ? `<div class="form-note warn">${esc(tr('Belum ada klien. Tambahkan klien lebih dulu lewat menu Tambah → Klien baru, lalu buat proyeknya.'))}</div>` : ''}
    <div class="form-grid">
      ${formField(tr('Nama proyek'), `<input class="input" name="name" type="text" required value="${esc(p.name)}" placeholder="${esc(tr('Contoh: Rebranding Kopi Senja'))}" />`, 'span-2', '', true)}
      ${formField(tr('Klien'), clientSel, '', '', true)}
      ${formField(tr('Layanan'), `<select class="input" name="category">${options(CATEGORIES.map(c => ({ value: c, label: tr(c) })), p.category)}</select>`, '', '', true)}
      ${formField(tr('Status'), `<select class="input" name="status">${options(PROJECT_STATUS_ORDER.map(s => ({ value: s, label: PROJECT_STATUS[s].label })), p.status)}</select>`)}
      ${formField(tr('Nilai proyek'), `<div class="money-input"><span>Rp</span><input class="input" name="budget" type="number" min="0" step="1" inputmode="numeric" value="${Number(p.budget) || 0}" placeholder="0" /></div>`, '', tr('Isi 0 jika nilai belum ditentukan.'))}
      ${formField(tr('Tanggal mulai'), `<input class="input" name="startDate" type="date" required value="${esc(p.startDate)}" />`, '', '', true)}
      ${formField(tr('Tenggat'), `<input class="input" name="deadline" type="date" required value="${esc(p.deadline)}" />`, '', '', true)}
      <div class="field span-2"><span class="field-label">${esc(tr('Tim proyek'))}</span><div class="team-picks">${teamPicks}</div></div>
      ${formField(tr('Deskripsi'), `<textarea class="input" name="description" placeholder="${esc(tr('Ruang lingkup, tujuan, dan hal penting lain tentang proyek ini...'))}">${esc(p.description || '')}</textarea>`, 'span-2')}
    </div>`;
  return modalShell('project', existing ? existing.id : '', tr('Proyek'), existing ? tr('Edit proyek') : tr('Proyek baru'), existing ? tr('Simpan perubahan') : tr('Buat proyek'), body, tr('Hapus proyek'));
}

function renderClientModal() {
  const existing = ui.modal.id ? clientById(ui.modal.id) : null;
  const c = existing || { name: '', industry: '', contact: '', email: '', phone: '', status: 'aktif', notes: '' };
  const body = `
    <div class="form-grid">
      ${formField(tr('Nama perusahaan / brand'), `<input class="input" name="name" type="text" required value="${esc(c.name)}" placeholder="${esc(tr('Contoh: Kopi Senja'))}" />`, 'span-2', '', true)}
      ${formField(tr('Industri'), `<input class="input" name="industry" type="text" value="${esc(c.industry)}" placeholder="${esc(tr('Contoh: F&B — Coffee Shop'))}" />`, 'span-2')}
      ${formField(tr('Nama kontak (PIC)'), `<input class="input" name="contact" type="text" value="${esc(c.contact)}" placeholder="${esc(tr('Nama orang yang dihubungi'))}" />`)}
      ${formField(tr('Status'), `<select class="input" name="status">${options([{ value: 'aktif', label: tr('Aktif') }, { value: 'prospek', label: tr('Prospek') }], c.status)}</select>`)}
      ${formField('Email', `<input class="input" name="email" type="email" value="${esc(c.email)}" placeholder="nama@perusahaan.id" />`)}
      ${formField(tr('Telepon / WhatsApp'), `<input class="input" name="phone" type="tel" value="${esc(c.phone)}" placeholder="0812-xxxx-xxxx" />`)}
      ${formField(tr('Catatan'), `<textarea class="input" name="notes" placeholder="${esc(tr('Kebutuhan, preferensi, atau hal yang perlu diingat tentang klien ini...'))}">${esc(c.notes || '')}</textarea>`, 'span-2')}
    </div>`;
  return modalShell('client', existing ? existing.id : '', tr('Klien'), existing ? tr('Edit klien') : tr('Klien baru'), existing ? tr('Simpan perubahan') : tr('Tambah klien'), body, tr('Hapus klien'));
}

function renderTaskModal() {
  const existing = ui.modal.id ? taskById(ui.modal.id) : null;
  const statusDefault = TASK_ORDER.includes(ui.modal.status) ? ui.modal.status : 'todo';
  const t = existing || {
    title: '', projectId: ui.modal.projectId || '', assigneeId: ui.modal.assigneeId || (state.team.find(x => x.id === 'u1') || state.team[0] || {}).id || '',
    status: statusDefault, priority: 'medium', due: addDays(1), notes: ''
  };
  const assigneeOpts = state.team.map(x => ({ value: x.id, label: x.name }));
  const body = `
    <div class="form-grid">
      ${formField(tr('Judul tugas'), `<input class="input" name="title" type="text" required value="${esc(t.title)}" placeholder="${esc(tr('Contoh: Desain key visual 4:5'))}" />`, 'span-2', '', true)}
      ${formField(tr('Proyek'), `<select class="input" name="projectId">${projectOptions(t.projectId)}</select>`)}
      ${formField(tr('Penanggung jawab'), `<select class="input" name="assigneeId" required>${assigneeOpts.length ? options(assigneeOpts, t.assigneeId) : `<option value="">${esc(tr('Belum ada anggota tim'))}</option>`}</select>`, '', '', true)}
      ${formField(tr('Status'), `<select class="input" name="status">${options(TASK_ORDER.map(s => ({ value: s, label: TASK_STATUS[s].label })), t.status)}</select>`)}
      ${formField(tr('Prioritas'), `<select class="input" name="priority">${options(['high', 'medium', 'low'].map(p => ({ value: p, label: PRIORITY[p].label })), t.priority)}</select>`)}
      ${formField(tr('Tenggat'), `<input class="input" name="due" type="date" required value="${esc(t.due)}" />`, 'span-2', '', true)}
      ${formField(tr('Catatan'), `<textarea class="input" name="notes" placeholder="${esc(tr('Detail singkat atau hal yang perlu diperhatikan...'))}">${esc(t.notes || '')}</textarea>`, 'span-2')}
    </div>`;
  return modalShell('task', existing ? existing.id : '', tr('Tugas'), existing ? tr('Edit tugas') : tr('Tugas baru'), existing ? tr('Simpan perubahan') : tr('Buat tugas'), body, tr('Hapus tugas'));
}

function nextInvoiceNumber() {
  const year = new Date().getFullYear();
  const prefix = `INV-${year}-`;
  let max = 0;
  state.invoices.forEach(inv => {
    if (String(inv.number || '').startsWith(prefix)) {
      const n = parseInt(String(inv.number).slice(prefix.length), 10);
      if (!isNaN(n) && n > max) max = n;
    }
  });
  return `${prefix}${String(max + 1).padStart(3, '0')}`;
}

function renderInvoiceModal() {
  const existing = ui.modal.id ? invoiceById(ui.modal.id) : null;
  const inv = existing || { number: nextInvoiceNumber(), clientId: state.clients[0] ? state.clients[0].id : '', projectId: '', amount: '', issued: todayISO(), due: addDays(14), status: 'terkirim' };
  const noClients = !state.clients.length;
  const clientSel = noClients ? `<select class="input" name="clientId" required><option value="">${esc(tr('Belum ada klien'))}</option></select>` : `<select class="input" name="clientId" required>${options(clientOptions(), inv.clientId)}</select>`;
  const body = `
    ${existing ? `<div style="display:flex;justify-content:flex-end;margin-bottom:10px"><button type="button" class="btn btn-ghost btn-sm" data-action="print-invoice" data-id="${existing.id}">${icon('fileText', 14)} ${esc(tr('Cetak / PDF'))}</button></div>` : ''}
    ${noClients ? `<div class="form-note warn">${esc(tr('Belum ada klien. Tambahkan klien lebih dulu lewat menu Tambah → Klien baru.'))}</div>` : ''}
    <div class="form-grid">
      ${formField(tr('Nomor invoice'), `<input class="input" name="number" type="text" required value="${esc(inv.number)}" placeholder="INV-2026-001" />`, '', '', true)}
      ${formField(tr('Klien'), clientSel, '', '', true)}
      ${formField(tr('Nominal'), `<div class="money-input"><span>Rp</span><input class="input" name="amount" type="number" min="1" step="1" inputmode="numeric" required value="${esc(inv.amount === '' ? '' : Number(inv.amount))}" placeholder="0" /></div>`, '', '', true)}
      ${formField(tr('Status'), `<select class="input" name="status">${options([{ value: 'draft', label: tr('Draft') }, { value: 'terkirim', label: tr('Terkirim') }, { value: 'lunas', label: tr('Lunas') }], inv.status)}</select>`, '', tr('Status Lunas otomatis mencatat tanggal pembayaran hari ini.'))}
      ${formField(tr('Tanggal terbit'), `<input class="input" name="issued" type="date" required value="${esc(inv.issued)}" />`, '', '', true)}
      ${formField(tr('Jatuh tempo'), `<input class="input" name="due" type="date" required value="${esc(inv.due)}" />`, '', '', true)}
      ${formField(tr('Proyek terkait'), `<select class="input" name="projectId">${projectOptions(inv.projectId || '')}</select>`, 'span-2', tr('Opsional. Hubungkan invoice dengan proyek agar mudah dilacak.'))}
    </div>`;
  return modalShell('invoice', existing ? existing.id : '', tr('Keuangan'), existing ? tr('Edit invoice') : tr('Invoice baru'), existing ? tr('Simpan perubahan') : tr('Buat invoice'), body, tr('Hapus invoice'));
}

function renderExpenseModal() {
  const existing = ui.modal.id ? expenseById(ui.modal.id) : null;
  const x = existing || { title: '', category: 'Produksi', amount: '', date: todayISO(), projectId: '' };
  const body = `
    <div class="form-grid">
      ${formField(tr('Deskripsi pengeluaran'), `<input class="input" name="title" type="text" required value="${esc(x.title)}" placeholder="${esc(tr('Contoh: Sewa studio foto'))}" />`, 'span-2', '', true)}
      ${formField(tr('Kategori'), `<select class="input" name="category">${options(EXPENSE_CATS.map(c => ({ value: c, label: tr(c) })), x.category)}</select>`)}
      ${formField(tr('Nominal'), `<div class="money-input"><span>Rp</span><input class="input" name="amount" type="number" min="1" step="1" inputmode="numeric" required value="${esc(x.amount === '' ? '' : Number(x.amount))}" placeholder="0" /></div>`, '', '', true)}
      ${formField(tr('Tanggal'), `<input class="input" name="date" type="date" required value="${esc(x.date)}" />`, '', '', true)}
      ${formField(tr('Proyek terkait'), `<select class="input" name="projectId">${projectOptions(x.projectId || '')}</select>`, '', tr('Opsional.'))}
    </div>`;
  return modalShell('expense', existing ? existing.id : '', tr('Keuangan'), existing ? tr('Edit pengeluaran') : tr('Pengeluaran baru'), existing ? tr('Simpan perubahan') : tr('Catat pengeluaran'), body, tr('Hapus pengeluaran'));
}

function renderEventModal() {
  const existing = ui.modal.id ? eventById(ui.modal.id) : null;
  const ev = existing || { title: '', date: ui.modal.date || ui.selectedDate || todayISO(), time: '', type: 'meeting', projectId: '' };
  const typeOpts = ['meeting', 'publish', 'deadline', 'lainnya'].map(k => ({ value: k, label: EVENT_TYPES[k].label }));
  const body = `
    <div class="form-grid">
      ${formField(tr('Judul agenda'), `<input class="input" name="title" type="text" required value="${esc(ev.title)}" placeholder="${esc(tr('Contoh: Presentasi konsep ke klien'))}" />`, 'span-2', '', true)}
      ${formField(tr('Tanggal'), `<input class="input" name="date" type="date" required value="${esc(ev.date)}" />`, '', '', true)}
      ${formField(tr('Waktu'), `<input class="input" name="time" type="time" value="${esc(ev.time || '')}" />`, '', tr('Kosongkan untuk agenda sepanjang hari.'))}
      ${formField(tr('Jenis agenda'), `<select class="input" name="type">${options(typeOpts, ev.type)}</select>`)}
      ${formField(tr('Proyek terkait'), `<select class="input" name="projectId">${projectOptions(ev.projectId || '')}</select>`, '', tr('Opsional.'))}
    </div>`;
  return modalShell('event', existing ? existing.id : '', tr('Kalender'), existing ? tr('Edit jadwal') : tr('Jadwal baru'), existing ? tr('Simpan perubahan') : tr('Tambah jadwal'), body, tr('Hapus jadwal'));
}

/* ---------- lead, offer & team modals ---------- */
function renderLeadModal() {
  const existing = ui.modal.id ? leadById(ui.modal.id) : null;
  const l = existing || {
    name: '', company: '', email: '', phone: '', source: 'Referral', stage: 'baru', value: '',
    ownerId: (state.team[0] || {}).id || '', nextFollowUp: addDays(2), notes: ''
  };
  const stageOpts = Object.keys(LEAD_STAGES).map(s => ({ value: s, label: LEAD_STAGES[s].label }));
  const ownerOpts = state.team.map(t => ({ value: t.id, label: t.name }));
  const body = `
    <div class="form-grid">
      ${formField(tr('Nama kontak'), `<input class="input" name="name" type="text" required value="${esc(l.name)}" placeholder="${esc(tr('Contoh: Fitri Handayani'))}" />`, '', '', true)}
      ${formField(tr('Perusahaan / brand'), `<input class="input" name="company" type="text" value="${esc(l.company)}" placeholder="${esc(tr('Contoh: Kopi Pagi'))}" />`)}
      ${formField('Email', `<input class="input" name="email" type="email" value="${esc(l.email)}" placeholder="nama@perusahaan.id" />`)}
      ${formField(tr('Telepon / WhatsApp'), `<input class="input" name="phone" type="tel" value="${esc(l.phone)}" placeholder="0812-xxxx-xxxx" />`)}
      ${formField(tr('Sumber lead'), `<select class="input" name="source">${options(LEAD_SOURCES.map(s => ({ value: s, label: tr(s) })), l.source)}</select>`)}
      ${formField(tr('Tahap'), `<select class="input" name="stage">${options(stageOpts, l.stage)}</select>`, '', tr('Tahap Menang otomatis membuat data klien bila belum terhubung.'))}
      ${formField(tr('Nilai estimasi'), `<div class="money-input"><span>Rp</span><input class="input" name="value" type="number" min="0" step="1" inputmode="numeric" value="${l.value === '' || l.value == null ? '' : Number(l.value)}" placeholder="0" /></div>`, '', tr('Isi 0 jika belum diketahui.'))}
      ${formField(tr('PIC tim'), `<select class="input" name="ownerId">${ownerOpts.length ? options(ownerOpts, l.ownerId) : `<option value="">${esc(tr('Belum ada anggota tim'))}</option>`}</select>`)}
      ${formField(tr('Tindak lanjut berikutnya'), `<input class="input" name="nextFollowUp" type="date" value="${esc(l.nextFollowUp || '')}" />`, 'span-2', tr('Opsional. Kosongkan bila belum ada jadwal.'))}
      ${formField(tr('Catatan'), `<textarea class="input" name="notes" placeholder="${esc(tr('Kebutuhan, anggaran, atau hal penting lain tentang lead ini...'))}">${esc(l.notes || '')}</textarea>`, 'span-2')}
    </div>`;
  return modalShell('lead', existing ? existing.id : '', 'CRM', existing ? tr('Edit lead') : tr('Lead baru'), existing ? tr('Simpan perubahan') : tr('Tambah lead'), body, tr('Hapus lead'));
}

function renderTeamModal() {
  const existing = ui.modal.id ? teamById(ui.modal.id) : null;
  const t = existing || { name: '', role: '', email: '', avatarId: AVATAR_OPTIONS[state.team.length % AVATAR_OPTIONS.length].id, photo: '' };
  const currentAvatarId = findAvatar(t.avatarId) ? t.avatarId : AVATAR_OPTIONS[0].id;
  const currentPhoto = safePhoto(t.photo);
  const previewSrc = currentPhoto || (findAvatar(currentAvatarId) || AVATAR_OPTIONS[0]).src;
  const avatarPicker = `<div class="field span-2">
      <span class="field-label">${esc(tr('Avatar anggota'))}</span>
      <div class="avatar-upload">
        <span class="avatar-preview"><img id="member-avatar-preview" src="${esc(previewSrc)}" alt="" /></span>
        <div class="avatar-upload-main">
          <div class="avatar-upload-actions">
            <button type="button" class="btn btn-ghost btn-sm" data-action="upload-member-photo">${icon('upload', 14)} ${esc(tr('Unggah foto'))}</button>
            <button type="button" class="btn btn-ghost btn-sm" data-action="remove-member-photo"${currentPhoto ? '' : ' style="display:none"'}>${icon('trash', 14)} ${esc(tr('Hapus foto'))}</button>
          </div>
          <p class="form-note" style="margin:0">${esc(tr('Foto disimpan di browser ini. Maksimal 5 MB. Tanpa foto, avatar yang dipilih tetap dipakai.'))}</p>
        </div>
      </div>
      <input id="member-photo-input" type="file" accept="image/png,image/jpeg,image/webp" hidden />
      <input type="hidden" name="avatarId" value="${esc(currentAvatarId)}" />
      <input type="hidden" name="photo" value="${esc(currentPhoto)}" />
      <div class="avatar-options compact" role="group" aria-label="${esc(tr('Avatar anggota'))}">
        ${AVATAR_OPTIONS.map((a, i) => `<button type="button" class="avatar-option${!currentPhoto && currentAvatarId === a.id ? ' active' : ''}" data-action="pick-member-avatar" data-value="${a.id}" aria-label="${esc(tr('Pilih avatar {n}', { n: i + 1 }))}"><img src="${a.src}" alt="" loading="lazy" /></button>`).join('')}
      </div>
      <span class="field-hint">${esc(tr('Pilih salah satu dari 6 avatar untuk anggota ini.'))}</span>
    </div>`;
  const body = `
    <div class="form-grid">
      ${formField(tr('Nama lengkap'), `<input class="input" name="name" type="text" required value="${esc(t.name)}" placeholder="${esc(tr('Contoh: Raka Pratama'))}" />`, 'span-2', '', true)}
      ${formField(tr('Jabatan'), `<input class="input" name="role" type="text" value="${esc(t.role)}" placeholder="${esc(tr('Contoh: Art Director'))}" />`, 'span-2')}
      ${isCeoUser() ? formField(tr('Peran akses'), `<select class="input" name="systemRole">${options(['ceo', 'manager', 'finance', 'employee'].map(r => ({ value: r, label: roleLabel(r) })), t.systemRole || 'employee')}</select>`, 'span-2', ROLE_HINTS[t.systemRole || 'employee']) : ''}
      ${formField('Email', `<input class="input" name="email" type="email" value="${esc(t.email || '')}" placeholder="nama@gecreativ.id" />`, 'span-2')}
      ${avatarPicker}
    </div>`;
  return modalShell('team', existing ? existing.id : '', tr('Tim'), existing ? tr('Edit anggota') : tr('Anggota baru'), existing ? tr('Simpan perubahan') : tr('Tambah anggota'), body, tr('Hapus anggota'));
}

function nextOfferNumber() {
  const year = new Date().getFullYear();
  const prefix = `QUO-${year}-`;
  let max = 0;
  state.offers.forEach(o => {
    if (String(o.number || '').startsWith(prefix)) {
      const n = parseInt(String(o.number).slice(prefix.length), 10);
      if (!isNaN(n) && n > max) max = n;
    }
  });
  return `${prefix}${String(max + 1).padStart(3, '0')}`;
}
function offerItemRow(item) {
  const qty = item && item.qty ? Number(item.qty) : 1;
  const price = item && item.price !== '' && item.price != null ? Number(item.price) : '';
  return `<div class="offer-item-row">
    <input class="input" name="itemDesc" type="text" placeholder="${esc(tr('Deskripsi item / layanan'))}" value="${esc(item ? item.description : '')}" aria-label="${esc(tr('Deskripsi item'))}" />
    <input class="input" name="itemQty" type="number" min="1" step="1" inputmode="numeric" value="${qty}" aria-label="${esc(tr('Jumlah'))}" />
    <input class="input" name="itemPrice" type="number" min="0" step="1" inputmode="numeric" value="${price}" placeholder="${esc(tr('Harga'))}" aria-label="${esc(tr('Harga satuan'))}" />
    <button type="button" class="icon-btn sm" data-action="remove-offer-item" title="${esc(tr('Hapus item'))}" aria-label="${esc(tr('Hapus item'))}">${icon('trash', 14)}</button>
  </div>`;
}
function updateOfferTotal() {
  const box = document.getElementById('offer-items');
  const out = document.getElementById('offer-total-value');
  if (!box || !out) return;
  const total = [...box.querySelectorAll('.offer-item-row')].reduce((s, row) => {
    const q = Math.max(0, Number(row.querySelector('[name="itemQty"]').value) || 0);
    const p = Math.max(0, Number(row.querySelector('[name="itemPrice"]').value) || 0);
    return s + q * p;
  }, 0);
  out.textContent = fmtRp(total);
}
function renderOfferModal() {
  const existing = ui.modal.id ? offerById(ui.modal.id) : null;
  const lead = !existing && ui.modal.leadId ? leadById(ui.modal.leadId) : null;
  const clientId = ui.modal.clientId || (lead && lead.clientId) || (state.clients[0] ? state.clients[0].id : '');
  const o = existing || {
    number: nextOfferNumber(), title: lead ? `${tr('Penawaran')} ${lead.company || lead.name}` : '', clientId,
    category: 'Brand Identity', status: 'draft', issued: todayISO(), validUntil: addDays(14),
    notes: lead ? tr('Tindak lanjut lead {name}.', { name: `${lead.name}${lead.company ? ` — ${lead.company}` : ''}` }) : '',
    items: [{ id: '', description: '', qty: 1, price: '' }]
  };
  const noClients = !state.clients.length;
  const clientSel = noClients ? `<select class="input" name="clientId" required><option value="">${esc(tr('Belum ada klien'))}</option></select>` : `<select class="input" name="clientId" required>${options(clientOptions(), o.clientId)}</select>`;
  const statusOpts = OFFER_ORDER.map(s => ({ value: s, label: OFFER_STATUS[s].label }));
  const items = o.items && o.items.length ? o.items : [{ description: '', qty: 1, price: '' }];
  const body = `
    ${noClients ? `<div class="form-note warn">${esc(tr('Belum ada klien. Tambahkan klien lebih dulu lewat menu Tambah → Klien baru, atau ubah lead menjadi klien di CRM.'))}</div>` : ''}
    <div class="form-grid">
      ${formField(tr('Nomor penawaran'), `<input class="input" name="number" type="text" required value="${esc(o.number)}" placeholder="QUO-2026-001" />`, '', '', true)}
      ${formField(tr('Status'), `<select class="input" name="status">${options(statusOpts, o.status)}</select>`, '', tr('Gunakan tombol Terima di daftar agar proyek dan invoice dibuat otomatis.'))}
      ${formField(tr('Judul penawaran'), `<input class="input" name="title" type="text" required value="${esc(o.title)}" placeholder="${esc(tr('Contoh: Paket Konten Sosial'))}" />`, 'span-2', '', true)}
      ${formField(tr('Klien'), clientSel, '', '', true)}
      ${formField(tr('Layanan'), `<select class="input" name="category">${options(CATEGORIES.map(c => ({ value: c, label: tr(c) })), o.category)}</select>`)}
      ${formField(tr('Tanggal terbit'), `<input class="input" name="issued" type="date" required value="${esc(o.issued)}" />`, '', '', true)}
      ${formField(tr('Berlaku sampai'), `<input class="input" name="validUntil" type="date" required value="${esc(o.validUntil)}" />`, '', '', true)}
      <div class="field span-2">
        <span class="field-label">${esc(tr('Item penawaran'))} <i>*</i></span>
        <div class="offer-items-head"><span>${esc(tr('Deskripsi'))}</span><span>${esc(tr('Qty'))}</span><span>${esc(tr('Harga satuan'))}</span><span></span></div>
        <div id="offer-items" class="offer-items-box">${items.map(offerItemRow).join('')}</div>
        <div class="offer-items-foot">
          <button type="button" class="btn btn-ghost btn-sm" data-action="add-offer-item">${icon('plus', 14)} ${esc(tr('Tambah item'))}</button>
          <span class="offer-total-display">${esc(tr('Total'))} <b id="offer-total-value">${fmtRp(offerTotal(o))}</b></span>
        </div>
      </div>
      ${formField(tr('Catatan'), `<textarea class="input" name="notes" placeholder="${esc(tr('Syarat pembayaran, cakupan kerja, atau catatan lain...'))}">${esc(o.notes || '')}</textarea>`, 'span-2')}
    </div>`;
  return modalShell('offer', existing ? existing.id : '', tr('Penawaran'), existing ? tr('Edit penawaran') : tr('Penawaran baru'), existing ? tr('Simpan perubahan') : tr('Buat penawaran'), body, tr('Hapus penawaran'));
}

/* ---------- language switch ---------- */
function setLang(next) {
  if (next !== 'en' && next !== 'id') return;
  if (next === lang) return;
  lang = next;
  try { localStorage.setItem(LANG_KEY, lang); } catch (err) { /* noop */ }
  syncLangLocale();
  render();
  showToast(lang === 'en' ? 'Language changed to English.' : 'Bahasa diganti ke Indonesia.');
}

/* ---------- navigation & popovers ---------- */
function goTo(route, after) {
  if (parseHash().route !== route) {
    pendingAfterRoute = after || null;
    location.hash = '#/' + route;
  } else {
    if (after) after(); else render();
  }
}
function hideSearchBox() {
  ui.searchOpen = false;
  const box = document.getElementById('search-results');
  if (box) box.hidden = true;
}
function closePopovers(target) {
  if (!target.closest('.add-wrap')) {
    const menu = document.getElementById('add-menu');
    if (menu) menu.hidden = true;
    const btn = document.querySelector('[data-action="toggle-add-menu"]');
    if (btn) btn.setAttribute('aria-expanded', 'false');
  }
  if (!target.closest('.search-wrap') && ui.searchOpen) hideSearchBox();
}
function openProject(id) { if (!projectById(id)) return; ui.drawer = { type: 'project', id }; ui.modal = null; ui.sidebarOpen = false; render(); }
function openClient(id) { if (!clientById(id)) return; ui.drawer = { type: 'client', id }; ui.modal = null; ui.sidebarOpen = false; render(); }
function openTask(id) { if (!taskById(id)) return; ui.modal = { type: 'task', id }; ui.sidebarOpen = false; render(); }
function openInvoice(id) { if (!invoiceById(id)) return; ui.modal = { type: 'invoice', id }; render(); }
function openExpense(id) { if (!expenseById(id)) return; ui.modal = { type: 'expense', id }; render(); }
function openEvent(id) { if (!eventById(id)) return; ui.modal = { type: 'event', id }; render(); }
function openLead(id) { if (!leadById(id)) return; ui.modal = { type: 'lead', id }; ui.drawer = null; ui.sidebarOpen = false; render(); }
function openOffer(id) { if (!offerById(id)) return; ui.modal = { type: 'offer', id }; ui.drawer = null; ui.sidebarOpen = false; render(); }
function openMember(id) { if (!teamById(id)) return; ui.drawer = { type: 'member', id }; ui.modal = null; ui.sidebarOpen = false; render(); }
function typePermission(type) {
  if (type === 'team') return 'manageUsers';
  if (type === 'invoice' || type === 'expense') return 'manageFinance';
  return 'manageOperations';
}
function guardPermission(perm, message) {
  if (can(perm)) return true;
  showToast(tr(message || 'Peran Anda tidak memiliki akses untuk aksi ini.'), 'error');
  return false;
}
function openModalFromTrigger(trigger) {
  const d = trigger.dataset;
  if (d.modal && !guardPermission(typePermission(d.modal))) return;
  const modal = { type: d.modal };
  if (d.id) modal.id = d.id;
  if (d.status) modal.status = d.status;
  if (d.clientId) modal.clientId = d.clientId;
  if (d.projectId) modal.projectId = d.projectId;
  if (d.date) modal.date = d.date;
  if (d.leadId) modal.leadId = d.leadId;
  if (d.assigneeId) modal.assigneeId = d.assigneeId;
  ui.modal = modal;
  ui.searchOpen = false;
  ui.searchQuery = '';
  const menu = document.getElementById('add-menu');
  if (menu) menu.hidden = true;
  render();
}
function handleSearchOpen(type, id) {
  ui.searchOpen = false;
  ui.searchQuery = '';
  if (type === 'project') goTo('proyek', () => openProject(id));
  else if (type === 'client') goTo('klien', () => openClient(id));
  else if (type === 'task') goTo('studio', () => { ui.studioView = 'papan'; openTask(id); });
  else if (type === 'invoice') goTo('keuangan', () => openInvoice(id));
  else if (type === 'lead') goTo('crm', () => openLead(id));
  else if (type === 'offer') goTo('penawaran', () => openOffer(id));
}

/* ---------- mutations ---------- */
function toggleTask(id) {
  if (!guardPermission('manageOperations')) return;
  const t = taskById(id);
  if (!t) return;
  if (t.status === 'done') {
    t.status = 'todo'; t.completedAt = null; save(); render();
    showToast(tr('Tugas dibuka kembali.'));
  } else {
    t.status = 'done'; t.completedAt = todayISO(); save(); render();
    showToast(tr('Tugas selesai. Progres proyek diperbarui.'));
  }
}
function captureTaskRects() {
  const rects = new Map();
  document.querySelectorAll('.tcard').forEach(card => {
    const r = card.getBoundingClientRect();
    rects.set(card.dataset.id, { x: r.left, y: r.top });
  });
  return rects;
}
function animateTaskShift(before, movedId) {
  if (!before || !before.size) return;
  document.querySelectorAll('.tcard').forEach(card => {
    if (typeof card.animate !== 'function') return;
    card.getAnimations().forEach(a => a.cancel());
    const prev = before.get(card.dataset.id);
    if (!prev) {
      if (card.dataset.id === movedId) {
        card.animate([
          { opacity: 0, transform: 'translateX(18px) scale(.97)' },
          { opacity: 1, transform: 'translateX(0) scale(1)' }
        ], { duration: 260, easing: 'cubic-bezier(.2,.8,.2,1)' });
      }
      return;
    }
    const now = card.getBoundingClientRect();
    const dx = prev.x - now.left, dy = prev.y - now.top;
    if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
    card.animate([
      { transform: `translate(${dx}px, ${dy}px)` },
      { transform: 'translate(0, 0)' }
    ], { duration: 280, easing: 'cubic-bezier(.2,.8,.2,1)' });
  });
}
function moveTask(id, status, index = null) {
  if (!guardPermission('manageOperations')) return;
  if (!TASK_STATUS[status]) return;
  const t = taskById(id);
  if (!t) return;
  if (t.status === status) {
    if (index == null) return;
    const colTasks = state.tasks.filter(x => x.status === status).sort(compareTaskOrder);
    const currentIndex = colTasks.indexOf(t);
    const targetIndex = Math.max(0, Math.min(Number(index) || 0, colTasks.length - 1));
    if (currentIndex === targetIndex) return;
  }
  const before = captureTaskRects();
  t.status = status;
  t.completedAt = status === 'done' ? (t.completedAt || todayISO()) : null;
  orderTaskInColumn(t, status, index);
  save(); render();
  animateTaskShift(before, id);
  showToast(tr('Tugas dipindahkan ke {label}.', { label: TASK_STATUS[status].label }));
}
function advanceTask(id) {
  const t = taskById(id);
  if (!t) return;
  const i = TASK_ORDER.indexOf(t.status);
  if (i < 0 || i >= TASK_ORDER.length - 1) return;
  moveTask(id, TASK_ORDER[i + 1]);
}
function payInvoice(id) {
  if (!guardPermission('manageFinance')) return;
  const inv = invoiceById(id);
  if (!inv || inv.status === 'lunas') return;
  inv.status = 'lunas'; inv.paidDate = todayISO();
  save(); render();
  showToast(tr('Invoice {number} ditandai lunas.', { number: inv.number }));
}
function sendInvoice(id) {
  if (!guardPermission('manageFinance')) return;
  const inv = invoiceById(id);
  if (!inv || inv.status !== 'draft') return;
  inv.status = 'terkirim'; inv.paidDate = null;
  save(); render();
  showToast(tr('Invoice {number} ditandai terkirim.', { number: inv.number }));
}
function advanceLead(id) {
  if (!guardPermission('manageOperations')) return;
  const l = leadById(id);
  if (!l) return;
  const i = LEAD_ORDER.indexOf(l.stage);
  if (i < 0 || i >= LEAD_ORDER.length - 1) return;
  const next = LEAD_ORDER[i + 1];
  l.stage = next;
  let extra = '';
  if (next === 'menang' && !l.clientId) {
    const cl = convertLeadToClient(l, true);
    if (cl) extra = ' ' + tr('Klien “{name}” dibuat di modul Klien.', { name: cl.name });
  }
  save(); render();
  showToast(`${tr('Lead dipindahkan ke tahap {label}.', { label: LEAD_STAGES[next].label })}${extra}`);
}
function convertLeadToClient(l, silent) {
  if (!l) return null;
  if (l.clientId && clientById(l.clientId)) return clientById(l.clientId);
  const color = CLIENT_COLORS[state.clients.length % CLIENT_COLORS.length];
  const client = {
    id: uid('c'), name: l.company || l.name, industry: '', contact: l.name, email: l.email || '', phone: l.phone || '',
    status: 'aktif', since: new Date().getFullYear(), bg: color.bg, fg: color.fg,
    notes: l.notes || tr('Dibuat dari lead CRM ({source}).', { source: l.source })
  };
  state.clients.push(client);
  l.clientId = client.id;
  if (!silent) {
    save(); render();
    showToast(tr('Lead menjadi klien “{name}”.', { name: client.name }));
  }
  return client;
}
function convertLeadAction(id) {
  if (!guardPermission('manageOperations')) return;
  const l = leadById(id);
  if (!l) return;
  convertLeadToClient(l, false);
}
function sendOffer(id) {
  if (!guardPermission('manageOperations')) return;
  const o = offerById(id);
  if (!o || o.status !== 'draft') return;
  o.status = 'terkirim';
  save(); render();
  showToast(tr('Penawaran {number} ditandai terkirim.', { number: o.number }));
}
function acceptOffer(id) {
  if (!guardPermission('manageOperations') || !guardPermission('manageFinance')) return;
  const o = offerById(id);
  if (!o || o.status !== 'terkirim') return;
  const client = clientById(o.clientId);
  if (!client) { showToast(tr('Klien penawaran tidak ditemukan.'), 'error'); return; }
  const total = offerTotal(o);
  const today = todayISO();
  let project = o.projectId ? projectById(o.projectId) : null;
  let createdProject = false, createdInvoice = false;
  if (!project) {
    const lead = o.leadId ? leadById(o.leadId) : null;
    const ownerId = lead && teamById(lead.ownerId) ? lead.ownerId : (state.team[0] ? state.team[0].id : '');
    project = {
      id: uid('p'), name: o.title, clientId: o.clientId, category: CATEGORIES.includes(o.category) ? o.category : 'Lainnya',
      status: 'briefing', startDate: today, deadline: o.validUntil >= today ? o.validUntil : addDays(14), budget: total,
      team: ownerId ? [ownerId] : [], description: tr('Dibuat dari penawaran {number}.', { number: o.number }) + (o.notes ? ' ' + o.notes : '')
    };
    state.projects.push(project);
    o.projectId = project.id;
    createdProject = true;
  }
  if (!o.invoiceId || !invoiceById(o.invoiceId)) {
    const inv = { id: uid('i'), number: nextInvoiceNumber(), clientId: o.clientId, projectId: project.id, amount: total, issued: today, due: addDays(14), status: 'draft', paidDate: null };
    state.invoices.push(inv);
    o.invoiceId = inv.id;
    createdInvoice = true;
  }
  o.status = 'diterima';
  if (o.leadId) {
    const lead = leadById(o.leadId);
    if (lead) { lead.stage = 'menang'; if (!lead.clientId) lead.clientId = o.clientId; }
  }
  save(); render();
  const extra = [createdProject ? tr('proyek baru') : '', createdInvoice ? tr('invoice draft') : ''].filter(Boolean).join(` ${tr('dan')} `);
  showToast(extra ? tr('Penawaran diterima. {extra} dibuat.', { extra: extra[0].toUpperCase() + extra.slice(1) }) : tr('Penawaran {number} ditandai diterima.', { number: o.number }));
}
function rejectOffer(id) {
  if (!guardPermission('manageOperations')) return;
  const o = offerById(id);
  if (!o || o.status !== 'terkirim') return;
  if (!confirm(tr('Tandai penawaran {number} ditolak?', { number: o.number }))) return;
  o.status = 'ditolak';
  if (o.leadId) {
    const lead = leadById(o.leadId);
    if (lead && LEAD_ACTIVE_STAGES.includes(lead.stage)) lead.stage = 'kalah';
  }
  save(); render();
  showToast(tr('Penawaran {number} ditandai ditolak.', { number: o.number }));
}
function saveReminders(fd) {
  if (!guardPermission('manageReminders')) return;
  const enabled = fd.get('enabled') === 'on';
  const daysBefore = [1, 3, 7].includes(Number(fd.get('daysBefore'))) ? Number(fd.get('daysBefore')) : 3;
  state.reminders = { enabled, daysBefore };
  save();
  render();
  showToast(tr('Pengaturan pengingat berhasil disimpan.'));
}
function saveProfile(fd) {
  if (!isCeoUser()) { showToast(tr('Hanya CEO yang dapat mengubah profil studio.'), 'error'); return; }
  const name = String(fd.get('name') || '').trim();
  const role = String(fd.get('role') || '').trim();
  const studio = String(fd.get('studio') || '').trim();
  if (!name) { showToast(tr('Nama wajib diisi.'), 'error'); return; }
  state.profile = { name, role: role || tr('Tim studio'), studio: studio || 'GECREATIV', avatarId: safeAvatarId(state.profile && state.profile.avatarId), photo: safePhoto(state.profile && state.profile.photo) };
  save(); render();
  showToast(tr('Profil studio berhasil disimpan.'));
}
function readFileDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result || ''));
    reader.onerror = () => reject(new Error('read'));
    reader.readAsDataURL(file);
  });
}
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('image'));
    img.src = src;
  });
}
async function photoFromFile(file) {
  if (!file) return '';
  if (!/^image\/(png|jpeg|webp)$/.test(file.type)) { showToast(tr('File harus berupa gambar PNG, JPEG, atau WebP.'), 'error'); return ''; }
  if (file.size > 5 * 1024 * 1024) { showToast(tr('Ukuran foto maksimal 5 MB.'), 'error'); return ''; }
  try {
    const img = await loadImage(await readFileDataUrl(file));
    const size = 256;
    const canvas = document.createElement('canvas');
    canvas.width = size; canvas.height = size;
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('canvas');
    const scale = Math.max(size / img.width, size / img.height);
    const w = img.width * scale, h = img.height * scale;
    ctx.fillStyle = '#f3efe7';
    ctx.fillRect(0, 0, size, size);
    ctx.drawImage(img, (size - w) / 2, (size - h) / 2, w, h);
    const photo = canvas.toDataURL('image/jpeg', 0.85);
    if (!isPhotoData(photo)) throw new Error('photo');
    return photo;
  } catch (err) {
    showToast(tr('Foto gagal diunggah.'), 'error');
    return '';
  }
}
async function handleAvatarPhotoFile(file) {
  const photo = await photoFromFile(file);
  if (!photo) return;
  if (await updateOwnAvatar({ photo })) showToast(tr('Foto profil berhasil diunggah.'));
}
async function handleMemberPhotoFile(file) {
  const photo = await photoFromFile(file);
  if (!photo) return;
  const modal = document.querySelector('.modal');
  if (!modal) return;
  const photoInput = modal.querySelector('input[name="photo"]');
  if (photoInput) photoInput.value = photo;
  const preview = document.getElementById('member-avatar-preview');
  if (preview) preview.src = photo;
  const removeBtn = modal.querySelector('[data-action="remove-member-photo"]');
  if (removeBtn) removeBtn.style.display = '';
  modal.querySelectorAll('.avatar-option[data-action="pick-member-avatar"]').forEach(btn => btn.classList.remove('active'));
}
function shiftMonth(delta) {
  const next = new Date(ui.calMonth.getFullYear(), ui.calMonth.getMonth() + delta, 1);
  ui.calMonth = next;
  const now = new Date();
  const isCur = next.getFullYear() === now.getFullYear() && next.getMonth() === now.getMonth();
  ui.selectedDate = isCur ? todayISO() : toISO(next);
  render();
}
function resetUiAfterReplace() {
  const now = new Date();
  ui.projectFilter = 'semua'; ui.projectQuery = ''; ui.clientQuery = '';
  ui.taskProject = 'semua'; ui.taskAssignee = 'semua'; ui.taskQuery = '';
  ui.invoiceFilter = 'semua'; ui.leadFilter = 'semua'; ui.leadQuery = ''; ui.offerFilter = 'semua'; ui.offerQuery = '';
  ui.studioView = 'papan';
  ui.calMonth = new Date(now.getFullYear(), now.getMonth(), 1); ui.selectedDate = todayISO();
  ui.drawer = null; ui.modal = null; ui.sidebarOpen = false; ui.searchOpen = false; ui.searchQuery = '';
}
function isCeoUser() {
  if (!api.enabled || !api.user) return true;
  return api.user.systemRole === 'ceo';
}
function isOwnerUser() {
  return Boolean(api.enabled && api.user && api.user.isOwner);
}
async function resetData() {
  if (!isCeoUser()) { showToast(tr('Aksi ini hanya dapat dilakukan oleh CEO.'), 'error'); return; }
  if (!confirm(tr('Kembalikan semua data ke contoh awal? Semua perubahan yang Anda buat akan hilang.'))) return;
  const next = seedData();
  if (api.enabled && api.user) {
    try {
      const res = await apiRequest('/api/reset', { method: 'POST', body: JSON.stringify({ data: next }) });
      if (!res.ok) { const b = await res.json().catch(() => ({})); showToast(b.error || tr('Gagal mereset data.'), 'error'); return; }
      const body = await res.json().catch(() => ({}));
      state = next; api.version = body.version || 1;
    } catch (err) { showToast(tr('Koneksi ke server gagal.'), 'error'); return; }
  } else {
    state = next; save();
  }
  resetUiAfterReplace();
  render();
  showToast(tr('Data contoh berhasil dikembalikan.'));
}

function emptyData() {
  return {
    version: DATA_VERSION,
    profile: { name: 'Raka Pratama', role: 'Studio Lead', studio: 'GECREATIV', avatarId: DEFAULT_AVATAR_ID, photo: '' },
    team: [], clients: [], projects: [], tasks: [], invoices: [], expenses: [], events: [], leads: [], offers: [], deliverables: [],
    reminders: { enabled: true, daysBefore: 3 }
  };
}
async function resetToEmpty() {
  if (!isCeoUser()) { showToast(tr('Aksi ini hanya dapat dilakukan oleh CEO.'), 'error'); return; }
  if (!confirm(tr('Mulai dari data kosong? Semua data yang ada akan hilang.'))) return;
  const next = emptyData();
  if (api.enabled && api.user) {
    try {
      const res = await apiRequest('/api/reset', { method: 'POST', body: JSON.stringify({ data: next }) });
      if (!res.ok) { const b = await res.json().catch(() => ({})); showToast(b.error || tr('Gagal mereset data.'), 'error'); return; }
      const body = await res.json().catch(() => ({}));
      state = next; api.version = body.version || 1;
    } catch (err) { showToast(tr('Koneksi ke server gagal.'), 'error'); return; }
  } else {
    state = next; save();
  }
  resetUiAfterReplace();
  render();
  showToast(tr('Data kosong berhasil dibuat.'));
}

/* ---------- backup: export & import ---------- */
function isObj(v) { return v !== null && typeof v === 'object' && !Array.isArray(v); }
function normalizeState(raw) {
  if (!isObj(raw)) return null;
  const src0 = isObj(raw.data) ? raw.data : raw;
  if (!isObj(src0) || ![1, DATA_VERSION].includes(Number(src0.version))) return null;
  const src = { ...src0, leads: Array.isArray(src0.leads) ? src0.leads : [], offers: Array.isArray(src0.offers) ? src0.offers : [], deliverables: Array.isArray(src0.deliverables) ? src0.deliverables : [] };
  const remSrc = isObj(src0.reminders) ? src0.reminders : {};
  const keys = ['team', 'clients', 'projects', 'tasks', 'invoices', 'expenses', 'events', 'leads', 'offers', 'deliverables'];
  if (!keys.every(k => Array.isArray(src[k]))) return null;
  if (keys.some(k => src[k].some(x => !isObj(x) || typeof x.id !== 'string' || !x.id))) return null;
  const str = (v, d = '') => (v == null ? d : String(v));
  const num = v => { const n = Number(v); return Number.isFinite(n) && n > 0 ? n : 0; };
  const day = (v, d) => (isISODate(v) ? v : d);
  const today = todayISO();
  const profile = isObj(src.profile) ? src.profile : {};
  const tasks = src.tasks.map(t => {
    const status = TASK_STATUS[t.status] ? t.status : 'todo';
    const order = Number(t.order);
    return {
      id: t.id, title: str(t.title, 'Tanpa judul'), projectId: str(t.projectId), assigneeId: str(t.assigneeId), status,
      priority: PRIORITY[t.priority] ? t.priority : 'medium', due: day(t.due, today), notes: str(t.notes),
      order: Number.isFinite(order) ? order : null,
      completedAt: status === 'done' ? day(t.completedAt, today) : null
    };
  });
  ensureTaskOrder(tasks);
  return {
    version: DATA_VERSION,
    profile: { name: str(profile.name, 'Studio Lead') || 'Studio Lead', role: str(profile.role, 'Tim studio') || 'Tim studio', studio: str(profile.studio, 'GECREATIV') || 'GECREATIV', avatarId: safeAvatarId(profile.avatarId), photo: safePhoto(profile.photo) },
    reminders: { enabled: remSrc.enabled !== false, daysBefore: [1, 3, 7].includes(Number(remSrc.daysBefore)) ? Number(remSrc.daysBefore) : 3 },
    team: src.team.map((t, i) => ({
      id: t.id, name: str(t.name, 'Tanpa nama'), role: str(t.role), email: str(t.email), initials: str(t.initials) || initials(t.name),
      bg: str(t.bg, '#2c2b27'), fg: str(t.fg, '#c8f169'), avatarId: findAvatar(t.avatarId) ? t.avatarId : AVATAR_OPTIONS[i % AVATAR_OPTIONS.length].id, photo: safePhoto(t.photo),
      systemRole: ['ceo', 'manager', 'finance', 'employee'].includes(t.systemRole) ? t.systemRole : 'employee'
    })),
    clients: src.clients.map(c => ({
      id: c.id, name: str(c.name, 'Tanpa nama'), industry: str(c.industry), contact: str(c.contact), email: str(c.email), phone: str(c.phone),
      status: c.status === 'prospek' ? 'prospek' : 'aktif', since: str(c.since), bg: str(c.bg, '#fde7d8'), fg: str(c.fg, '#b24e08'), notes: str(c.notes)
    })),
    projects: src.projects.map(p => ({
      id: p.id, name: str(p.name, 'Tanpa nama'), clientId: str(p.clientId), category: CATEGORIES.includes(p.category) ? p.category : 'Lainnya',
      status: PROJECT_STATUS[p.status] ? p.status : 'briefing', startDate: day(p.startDate, today), deadline: day(p.deadline, today),
      budget: num(p.budget), team: Array.isArray(p.team) ? p.team.filter(x => typeof x === 'string') : [], description: str(p.description),
      attachments: Array.isArray(p.attachments) ? p.attachments.filter(isObj).map(a => ({ id: str(a.id), name: str(a.name, 'Lampiran'), url: str(a.url), createdAt: day(a.createdAt, today) })) : []
    })),
    tasks,
    invoices: src.invoices.map(i => {
      const status = ['draft', 'terkirim', 'lunas'].includes(i.status) ? i.status : 'draft';
      return {
        id: i.id, number: str(i.number, 'INV'), clientId: str(i.clientId), projectId: str(i.projectId), amount: num(i.amount),
        issued: day(i.issued, today), due: day(i.due, today), status, paidDate: status === 'lunas' ? day(i.paidDate, today) : null
      };
    }),
    expenses: src.expenses.map(x => ({
      id: x.id, title: str(x.title, 'Pengeluaran'), category: EXPENSE_CATS.includes(x.category) ? x.category : 'Lainnya',
      amount: num(x.amount), date: day(x.date, today), projectId: str(x.projectId)
    })),
    events: src.events.map(ev => ({
      id: ev.id, title: str(ev.title, 'Agenda'), date: day(ev.date, today),
      time: /^\d{2}:\d{2}$/.test(str(ev.time)) ? ev.time : '', type: EVENT_TYPES[ev.type] ? ev.type : 'lainnya', projectId: str(ev.projectId)
    })),
    leads: src.leads.map(l => ({
      id: l.id, name: str(l.name, 'Tanpa nama'), company: str(l.company), email: str(l.email), phone: str(l.phone),
      source: LEAD_SOURCES.includes(l.source) ? l.source : 'Lainnya', stage: LEAD_STAGES[l.stage] ? l.stage : 'baru',
      value: num(l.value), ownerId: str(l.ownerId), nextFollowUp: day(l.nextFollowUp, ''), notes: str(l.notes),
      clientId: str(l.clientId), createdAt: day(l.createdAt, today)
    })),
    offers: src.offers.map(o => {
      const status = OFFER_STATUS[o.status] ? o.status : 'draft';
      const items = Array.isArray(o.items) ? o.items.filter(isObj).map((it, idx) => ({
        id: str(it.id) || `it_${idx}`, description: str(it.description, 'Item'), qty: num(it.qty) || 1, price: num(it.price)
      })) : [];
      return {
        id: o.id, number: str(o.number, 'QUO'), title: str(o.title, 'Penawaran'), clientId: str(o.clientId), leadId: str(o.leadId),
        projectId: str(o.projectId), invoiceId: str(o.invoiceId), category: CATEGORIES.includes(o.category) ? o.category : 'Lainnya',
        status, issued: day(o.issued, today), validUntil: day(o.validUntil, today), notes: str(o.notes), items
      };
    }),
    deliverables: src.deliverables.map(d => ({
      id: d.id, projectId: str(d.projectId), type: d.type === 'link' ? 'link' : 'file', name: str(d.name, 'Hasil'),
      url: str(d.url), version: Number.isFinite(Number(d.version)) ? Number(d.version) : 1,
      status: ['draft', 'review', 'approved', 'revision'].includes(d.status) ? d.status : 'draft',
      notes: str(d.notes), createdBy: str(d.createdBy), createdAt: day(d.createdAt, today), size: num(d.size)
    }))
  };
}
function exportData() {
  if (!isCeoUser()) { showToast(tr('Aksi ini hanya dapat dilakukan oleh CEO.'), 'error'); return; }
  const payload = { app: 'gecreativ-os', version: DATA_VERSION, exportedAt: new Date().toISOString(), data: state };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `gecreativ-os-backup-${todayISO()}.json`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  recordExport('data.export', 'Mengekspor cadangan data JSON');
  showToast(tr('Data berhasil diekspor ke file JSON.'));
}

function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
function downloadFile(content, filename, mime) {
  const blob = content instanceof Blob ? content : new Blob([content], { type: mime });
  downloadBlob(blob, filename);
}
function recordExport(action, summary) {
  if (!api.enabled || !api.user || !api.token) return;
  apiRequest('/api/audit/event', { method: 'POST', body: JSON.stringify({ action: action || 'report.export', entity: 'report', summary: summary || 'Mengekspor laporan' }) }).catch(() => {});
}

/* ---------- Excel (.xlsx) writer tanpa dependensi ---------- */
const XLSX_CRC_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
    table[n] = c >>> 0;
  }
  return table;
})();
function crc32(bytes) {
  let c = 0xffffffff;
  for (let i = 0; i < bytes.length; i++) c = XLSX_CRC_TABLE[(c ^ bytes[i]) & 0xff] ^ (c >>> 8);
  return (c ^ 0xffffffff) >>> 0;
}
function xmlEsc(v) {
  return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&apos;');
}
function xlsxCol(n) {
  let s = '';
  while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); }
  return s;
}
function xlsxSheetXml(rows) {
  const body = rows.map((row, r) => `<row r="${r + 1}">` + row.map((val, c) => {
    const ref = xlsxCol(c + 1) + (r + 1);
    if (typeof val === 'number' && Number.isFinite(val)) return `<c r="${ref}"><v>${val}</v></c>`;
    return `<c r="${ref}" t="inlineStr"><is><t xml:space="preserve">${xmlEsc(val)}</t></is></c>`;
  }).join('') + '</row>').join('');
  return `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetData>${body}</sheetData></worksheet>`;
}
function buildXlsxBlob(sheets) {
  const enc = new TextEncoder();
  const safeSheets = sheets.slice(0, 12).map((s, i) => ({ name: String(s.name || `Sheet${i + 1}`).replace(/[\\\/?*\[\]:]/g, ' ').slice(0, 31) || `Sheet${i + 1}`, rows: s.rows || [] }));
  const sheetOverrides = safeSheets.map((_, i) => `<Override PartName="/xl/worksheets/sheet${i + 1}.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>`).join('');
  const wbSheets = safeSheets.map((s, i) => `<sheet name="${xmlEsc(s.name)}" sheetId="${i + 1}" r:id="rId${i + 1}"/>`).join('');
  const wbRels = safeSheets.map((_, i) => `<Relationship Id="rId${i + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet${i + 1}.xml"/>`).join('');
  const styleRels = `<Relationship Id="rId${safeSheets.length + 1}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>`;
  const files = [
    { name: '[Content_Types].xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/>${sheetOverrides}<Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>` },
    { name: '_rels/.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>` },
    { name: 'xl/workbook.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>${wbSheets}</sheets></workbook>` },
    { name: 'xl/_rels/workbook.xml.rels', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">${wbRels}${styleRels}</Relationships>` },
    { name: 'xl/styles.xml', data: `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="1"><font><sz val="11"/><name val="Calibri"/></font></fonts><fills count="1"><fill><patternFill patternType="none"/></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/></cellXfs></styleSheet>` }
  ];
  safeSheets.forEach((s, i) => files.push({ name: `xl/worksheets/sheet${i + 1}.xml`, data: xlsxSheetXml(s.rows) }));
  const chunks = [];
  const central = [];
  let offset = 0;
  const w16 = (arr, v) => { arr.push(v & 0xff, (v >>> 8) & 0xff); };
  const w32 = (arr, v) => { arr.push(v & 0xff, (v >>> 8) & 0xff, (v >>> 16) & 0xff, (v >>> 24) & 0xff); };
  for (const file of files) {
    const nameBytes = enc.encode(file.name);
    const dataBytes = enc.encode(file.data);
    const crc = crc32(dataBytes);
    const local = [];
    w32(local, 0x04034b50); w16(local, 20); w16(local, 0x0800); w16(local, 0); w16(local, 0); w16(local, 0);
    w32(local, crc); w32(local, dataBytes.length); w32(local, dataBytes.length); w16(local, nameBytes.length); w16(local, 0);
    chunks.push(new Uint8Array(local), nameBytes, dataBytes);
    const cen = [];
    w32(cen, 0x02014b50); w16(cen, 20); w16(cen, 20); w16(cen, 0x0800); w16(cen, 0); w16(cen, 0); w16(cen, 0);
    w32(cen, crc); w32(cen, dataBytes.length); w32(cen, dataBytes.length); w16(cen, nameBytes.length); w16(cen, 0); w16(cen, 0); w16(cen, 0); w16(cen, 0); w32(cen, 0); w32(cen, offset);
    central.push({ bytes: new Uint8Array(cen), name: nameBytes });
    offset += local.length + nameBytes.length + dataBytes.length;
  }
  const cdStart = offset;
  let cdSize = 0;
  for (const c of central) { chunks.push(c.bytes, c.name); cdSize += c.bytes.length + c.name.length; }
  const eocd = [];
  w32(eocd, 0x06054b50); w16(eocd, 0); w16(eocd, 0); w16(eocd, central.length); w16(eocd, central.length); w32(eocd, cdSize); w32(eocd, cdStart); w16(eocd, 0);
  chunks.push(new Uint8Array(eocd));
  return new Blob(chunks, { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}

/* ---------- PDF writer sederhana tanpa dependensi ---------- */
function pdfSafe(s) {
  return String(s == null ? '' : s).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u2014\u2013]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/[\u201c\u201d]/g, '"')
    .replace(/[^\x20-\x7e]/g, ' ');
}
function pdfEsc(s) { return pdfSafe(s).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)'); }
function pdfWrap(text, maxChars) {
  const raw = pdfSafe(text);
  if (raw.length <= maxChars) return [raw];
  const words = raw.split(/\s+/);
  const lines = [];
  let cur = '';
  for (const w of words) {
    if ((cur + ' ' + w).trim().length > maxChars) { if (cur) lines.push(cur); cur = w; } else cur = (cur ? cur + ' ' : '') + w;
  }
  if (cur) lines.push(cur);
  return lines.length ? lines : [''];
}
function buildReportPdf(title, subtitle, sections) {
  const lines = [];
  lines.push({ text: title, font: 'F2', size: 17, gap: 4 });
  lines.push({ text: subtitle, font: 'F1', size: 9.5, gap: 16 });
  for (const sec of sections) {
    if (sec.heading) lines.push({ text: sec.heading, font: 'F2', size: 11.5, gap: 4 });
    for (const row of (sec.rows || [])) {
      const arr = Array.isArray(row) ? row : [row];
      const text = arr.length === 2 ? `${arr[0]} : ${arr[1]}` : arr.join('  |  ');
      for (const l of pdfWrap(text, 105)) lines.push({ text: l, font: 'F1', size: 9.5, gap: 3.5 });
    }
    lines.push({ text: '', font: 'F1', size: 9, gap: 8 });
  }
  const pageHeight = 842, marginX = 40, topY = 800, bottomY = 44;
  const pages = [];
  let y = topY;
  let cmds = [];
  const flush = () => { if (cmds.length) pages.push(cmds.join('\n')); cmds = []; y = topY; };
  for (const line of lines) {
    if (y - line.size < bottomY) flush();
    cmds.push(`BT /${line.font} ${line.size} Tf ${marginX} ${y.toFixed(2)} Td (${pdfEsc(line.text)}) Tj ET`);
    y -= line.size + line.gap;
  }
  flush();
  if (!pages.length) pages.push('BT /F1 10 Tf 40 800 Td () Tj ET');
  const objects = [];
  objects[1] = '<< /Type /Catalog /Pages 2 0 R >>';
  const pageObjIds = [];
  let nextId = 5;
  for (let i = 0; i < pages.length; i++) {
    const contentId = nextId++;
    const pageId = nextId++;
    pageObjIds.push({ pageId, contentId });
    objects[contentId] = `<< /Length ${pages[i].length} >>\nstream\n${pages[i]}\nendstream`;
    objects[pageId] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 ${pageHeight}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${contentId} 0 R >>`;
  }
  objects[2] = `<< /Type /Pages /Kids [${pageObjIds.map(p => `${p.pageId} 0 R`).join(' ')}] /Count ${pages.length} >>`;
  objects[3] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>';
  objects[4] = '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>';
  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (let id = 1; id < objects.length; id++) {
    offsets[id] = pdf.length;
    pdf += `${id} 0 obj\n${objects[id]}\nendobj\n`;
  }
  const xrefPos = pdf.length;
  pdf += `xref\n0 ${objects.length}\n0000000000 65535 f \n`;
  for (let id = 1; id < objects.length; id++) pdf += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
  pdf += `trailer\n<< /Size ${objects.length} /Root 1 0 R >>\nstartxref\n${xrefPos}\n%%EOF`;
  return new Blob([pdf], { type: 'application/pdf' });
}
function reportSections() {
  const fin = financeSummary();
  const crm = crmSummary();
  const off = offersSummary();
  return [
    { heading: 'Ringkasan keuangan', rows: [
      ['Pendapatan bulan ini', fmtRp(fin.income)], ['Pengeluaran bulan ini', fmtRp(fin.expense)],
      ['Laba bersih', fmtRp(fin.net)], ['Piutang berjalan', fmtRp(fin.outstanding)],
      ['Tingkat menang penawaran', off.winRate === null ? '-' : `${off.winRate}%`], ['Konversi leads', crm.winRate === null ? '-' : `${crm.winRate}%`]
    ] },
    { heading: 'Pipeline leads', rows: [['Tahap', 'Jumlah', 'Nilai']].concat(LEAD_ORDER.map(stage => {
      const ls = state.leads.filter(l => l.stage === stage);
      return [LEAD_STAGES[stage].label, ls.length, fmtRp(ls.reduce((s, l) => s + (Number(l.value) || 0), 0))];
    })) },
    { heading: 'Beban tim', rows: [['Anggota', 'Tugas aktif', 'Proyek']].concat(state.team.map(t => { const st = memberStats(t); return [t.name, st.open, st.projects]; })) },
    { heading: 'Status proyek', rows: [['Status', 'Jumlah']].concat(PROJECT_STATUS_ORDER.map(s => [PROJECT_STATUS[s].label, state.projects.filter(p => p.status === s).length])) },
    { heading: 'Ringkasan penawaran', rows: [['Status', 'Jumlah', 'Nilai']].concat(OFFER_ORDER.map(s => {
      const os = state.offers.filter(o => o.status === s);
      return [OFFER_STATUS[s].label, os.length, fmtRp(os.reduce((sum, o) => sum + offerTotal(o), 0))];
    })) }
  ];
}
function reportSheets() {
  const fin = financeSummary();
  const crm = crmSummary();
  const off = offersSummary();
  const ringkasan = [['Laporan Studio', state.profile.studio || 'GECREATIV'], ['Tanggal ekspor', todayISO()], [],
    ['Pendapatan bulan ini', fin.income], ['Pengeluaran bulan ini', fin.expense], ['Laba bersih', fin.net], ['Piutang berjalan', fin.outstanding],
    ['Tingkat menang penawaran (%)', off.winRate === null ? '' : off.winRate], ['Konversi leads (%)', crm.winRate === null ? '' : crm.winRate]];
  const leads = [['Tahap', 'Jumlah', 'Nilai']].concat(LEAD_ORDER.map(stage => { const ls = state.leads.filter(l => l.stage === stage); return [LEAD_STAGES[stage].label, ls.length, ls.reduce((s, l) => s + (Number(l.value) || 0), 0)]; }));
  const team = [['Anggota', 'Jabatan', 'Peran', 'Tugas aktif', 'Proyek', 'Tugas selesai']].concat(state.team.map(t => { const st = memberStats(t); return [t.name, t.role || '', roleLabel(t.systemRole), st.open, st.projects, st.done]; }));
  const projects = [['Status', 'Jumlah']].concat(PROJECT_STATUS_ORDER.map(s => [PROJECT_STATUS[s].label, state.projects.filter(p => p.status === s).length]));
  const offers = [['Status', 'Jumlah', 'Nilai']].concat(OFFER_ORDER.map(s => { const os = state.offers.filter(o => o.status === s); return [OFFER_STATUS[s].label, os.length, os.reduce((sum, o) => sum + offerTotal(o), 0)]; }));
  const invoices = [['Nomor', 'Klien', 'Proyek', 'Terbit', 'Jatuh tempo', 'Nominal', 'Status']].concat(state.invoices.map(inv => [inv.number, clientName(inv.clientId), inv.projectId ? projectName(inv.projectId) : '', inv.issued, inv.due, Number(inv.amount) || 0, invoiceState(inv).label]));
  const expenses = [['Deskripsi', 'Kategori', 'Tanggal', 'Nominal']].concat(state.expenses.map(x => [x.title, x.category, x.date, Number(x.amount) || 0]));
  return [
    { name: 'Ringkasan', rows: ringkasan }, { name: 'Pipeline Leads', rows: leads }, { name: 'Beban Tim', rows: team },
    { name: 'Status Proyek', rows: projects }, { name: 'Penawaran', rows: offers }, { name: 'Invoice', rows: invoices }, { name: 'Pengeluaran', rows: expenses }
  ];
}

function exportReportsCSV() {
  const fin = financeSummary();
  const rows = [];
  rows.push(['Laporan GECREATIV Studio OS', '']);
  rows.push(['Tanggal ekspor', todayISO()]);
  rows.push([]);
  rows.push(['Ringkasan keuangan', '']);
  rows.push(['Pendapatan bulan ini', fin.income]);
  rows.push(['Pengeluaran bulan ini', fin.expense]);
  rows.push(['Laba bersih', fin.net]);
  rows.push(['Piutang berjalan', fin.outstanding]);
  rows.push([]);
  rows.push(['Pipeline leads', 'Jumlah', 'Nilai']);
  LEAD_ORDER.forEach(stage => { const ls = state.leads.filter(l => l.stage === stage); rows.push([LEAD_STAGES[stage].label, ls.length, ls.reduce((s, l) => s + (Number(l.value) || 0), 0)]); });
  rows.push([]);
  rows.push(['Beban tim', 'Tugas aktif', 'Proyek']);
  state.team.forEach(t => { const st = memberStats(t); rows.push([t.name, st.open, st.projects]); });
  rows.push([]);
  rows.push(['Status proyek', 'Jumlah']);
  PROJECT_STATUS_ORDER.forEach(s => { rows.push([PROJECT_STATUS[s].label, state.projects.filter(p => p.status === s).length]); });
  rows.push([]);
  rows.push(['Ringkasan penawaran', 'Jumlah', 'Nilai']);
  OFFER_ORDER.forEach(s => { const os = state.offers.filter(o => o.status === s); rows.push([OFFER_STATUS[s].label, os.length, os.reduce((sum, o) => sum + offerTotal(o), 0)]); });
  const csv = '\ufeff' + rows.map(r => r.map(c => {
    const s = String(c == null ? '' : c);
    return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }).join(',')).join('\r\n');
  downloadFile(csv, `laporan-gecreativ-${todayISO()}.csv`, 'text/csv;charset=utf-8');
  recordExport('report.export', 'Mengekspor laporan ringkasan ke CSV');
  showToast(tr('Laporan berhasil diekspor ke CSV.'));
}
function exportReportsXLSX() {
  const blob = buildXlsxBlob(reportSheets());
  downloadBlob(blob, `laporan-gecreativ-${todayISO()}.xlsx`);
  recordExport('report.export', 'Mengekspor laporan ringkasan ke Excel');
  showToast(tr('Laporan berhasil diekspor ke Excel.'));
}
function exportInvoicesXLSX() {
  const list = state.invoices.filter(inv => {
    if (ui.invoiceFilter === 'lunas') return inv.status === 'lunas';
    if (ui.invoiceFilter === 'belum') return inv.status !== 'lunas';
    return true;
  }).sort((a, b) => (b.issued || '').localeCompare(a.issued || '') || (b.number || '').localeCompare(a.number || ''));
  const rows = [['Nomor', 'Klien', 'Proyek', 'Tanggal terbit', 'Jatuh tempo', 'Nominal', 'Status']];
  list.forEach(inv => rows.push([inv.number, clientName(inv.clientId), inv.projectId ? projectName(inv.projectId) : tr('Tanpa proyek'), inv.issued, inv.due, Number(inv.amount) || 0, invoiceState(inv).label]));
  downloadBlob(buildXlsxBlob([{ name: 'Invoice', rows }]), `invoice-gecreativ-${todayISO()}.xlsx`);
  recordExport('report.export', 'Mengekspor daftar invoice ke Excel');
  showToast(tr('Daftar invoice berhasil diekspor ke Excel.'));
}

function exportInvoicesCSV() {
  const rows = [['Nomor', 'Klien', 'Proyek', 'Jatuh Tempo', 'Nominal', 'Status']];
  const list = state.invoices.filter(inv => {
    if (ui.invoiceFilter === 'lunas') return inv.status === 'lunas';
    if (ui.invoiceFilter === 'belum') return inv.status !== 'lunas';
    return true;
  }).sort((a, b) => (b.issued || '').localeCompare(a.issued || '') || (b.number || '').localeCompare(a.number || ''));
  list.forEach(inv => {
    rows.push([inv.number, clientName(inv.clientId), inv.projectId ? projectName(inv.projectId) : tr('Tanpa proyek'), inv.due, Number(inv.amount) || 0, invoiceState(inv).label]);
  });
  const csv = '\ufeff' + rows.map(r => r.map(c => {
    const s = String(c == null ? '' : c);
    return /[",\n;]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  }).join(',')).join('\r\n');
  downloadFile(csv, `invoice-gecreativ-${todayISO()}.csv`, 'text/csv;charset=utf-8');
  recordExport('report.export', 'Mengekspor daftar invoice ke CSV');
  showToast(tr('Daftar invoice berhasil diekspor ke CSV.'));
}

function exportInvoicesPDF() {
  const list = state.invoices.filter(inv => {
    if (ui.invoiceFilter === 'lunas') return inv.status === 'lunas';
    if (ui.invoiceFilter === 'belum') return inv.status !== 'lunas';
    return true;
  }).sort((a, b) => (b.issued || '').localeCompare(a.issued || '') || (b.number || '').localeCompare(a.number || ''));
  const rows = list.map(inv => `<tr><td>${esc(inv.number)}</td><td>${esc(clientName(inv.clientId))}${inv.projectId ? `<br><span style="color:#716b62;font-size:10.5px">${esc(projectName(inv.projectId))}</span>` : ''}</td><td>${esc(fmtShort(inv.due))}</td><td class="num">${fmtRp(inv.amount)}</td><td>${esc(invoiceState(inv).label)}</td></tr>`).join('');
  const total = list.reduce((s, inv) => s + (Number(inv.amount) || 0), 0);
  const sections = [
    { heading: 'Daftar invoice', rows: [['Nomor', 'Klien', 'Proyek', 'Jatuh tempo', 'Nominal', 'Status']].concat(list.map(inv => [inv.number, clientName(inv.clientId), inv.projectId ? projectName(inv.projectId) : '-', inv.due, fmtRp(inv.amount), invoiceState(inv).label])) },
    { heading: 'Total', rows: [[`Total ${list.length} invoice`, fmtRp(total)]] }
  ];
  downloadBlob(buildReportPdf(`Daftar Invoice - ${state.profile.studio || 'GECREATIV'}`, `Dicetak ${fmtLong(todayISO())}`, sections), `invoice-gecreativ-${todayISO()}.pdf`);
  recordExport('report.export', 'Mengekspor daftar invoice ke PDF');
  showToast(tr('Daftar invoice berhasil diekspor ke PDF.'));
}

function openPrintWindow(html) {
  const w = window.open('', '_blank', 'width=920,height=720');
  if (!w) { showToast(tr('Popup diblokir. Izinkan popup untuk mencetak.'), 'error'); return; }
  w.document.write(html);
  w.document.close();
  w.focus();
  setTimeout(() => { w.print(); }, 350);
}

function printStyle() {
  return `body{font-family:Inter,Arial,sans-serif;color:#111110;margin:0;padding:32px;background:#fff}*{box-sizing:border-box}.doc{max-width:760px;margin:0 auto}.doc-head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:2px solid #111110;padding-bottom:16px;margin-bottom:22px}.doc-brand{font-size:26px;font-weight:700;letter-spacing:-.03em}.doc-brand span{color:#f26b0f}.doc-sub{font-size:11px;color:#716b62;margin-top:2px}.doc-title{font-size:20px;font-weight:700;text-align:right}.doc-meta{font-size:11px;color:#716b62;text-align:right;margin-top:4px}.doc-section{margin-top:22px}.doc-section h3{font-size:13px;font-weight:700;margin:0 0 8px}.doc-table{width:100%;border-collapse:collapse;font-size:12px}.doc-table th,.doc-table td{padding:8px 6px;border-bottom:1px solid #e6e3dc;text-align:left}.doc-table th{font-size:10.5px;text-transform:uppercase;letter-spacing:.05em;color:#716b62}.doc-table td.num,.doc-table th.num{text-align:right;font-variant-numeric:tabular-nums}.doc-total{display:flex;justify-content:space-between;align-items:center;margin-top:18px;padding:14px 16px;border-radius:12px;background:#f6f5f2;font-weight:700}.doc-total b{font-size:20px}.doc-foot{margin-top:28px;font-size:10.5px;color:#716b62;text-align:center}@media print{body{padding:0}.doc{max-width:none}}`;
}

function exportReportsPDF() {
  const fin = financeSummary();
  const crm = crmSummary();
  const off = offersSummary();
  const pipelineRows = LEAD_ORDER.map(stage => { const ls = state.leads.filter(l => l.stage === stage); return `<tr><td>${esc(LEAD_STAGES[stage].label)}</td><td class="num">${ls.length}</td><td class="num">${fmtRp(ls.reduce((s, l) => s + (Number(l.value) || 0), 0))}</td></tr>`; }).join('');
  const teamRows = state.team.map(t => { const st = memberStats(t); return `<tr><td>${esc(t.name)}</td><td class="num">${st.open}</td><td class="num">${st.projects}</td></tr>`; }).join('');
  const statusRows = PROJECT_STATUS_ORDER.map(s => `<tr><td>${esc(PROJECT_STATUS[s].label)}</td><td class="num">${state.projects.filter(p => p.status === s).length}</td></tr>`).join('');
  const offerRows = OFFER_ORDER.map(s => { const os = state.offers.filter(o => o.status === s); return `<tr><td>${esc(OFFER_STATUS[s].label)}</td><td class="num">${os.length}</td><td class="num">${fmtRp(os.reduce((sum, o) => sum + offerTotal(o), 0))}</td></tr>`; }).join('');
  downloadBlob(buildReportPdf(`Laporan Studio - ${state.profile.studio || 'GECREATIV'}`, `Dicetak ${fmtLong(todayISO())}`, reportSections()), `laporan-gecreativ-${todayISO()}.pdf`);
  recordExport('report.export', 'Mengekspor laporan ringkasan ke PDF');
  showToast(tr('Laporan berhasil diekspor ke PDF.'));
}

function printInvoice(id) {
  const inv = invoiceById(id);
  if (!inv) return;
  const client = clientById(inv.clientId);
  const project = inv.projectId ? projectById(inv.projectId) : null;
  const st = invoiceState(inv);
  const html = `<!doctype html><html lang="id"><head><meta charset="utf-8"><title>Invoice ${esc(inv.number)}</title><style>${printStyle()}</style></head><body><div class="doc"><div class="doc-head"><div><div class="doc-brand">Geflow<span>.</span></div><div class="doc-sub">created by gecreativ</div></div><div><div class="doc-title">INVOICE</div><div class="doc-meta">${esc(inv.number)}</div></div></div><table class="doc-table"><tr><th>Ditagihkan kepada</th><th>Detail</th></tr><tr><td><b>${esc(client ? client.name : tr('Tanpa klien'))}</b>${client && client.company ? `<br>${esc(client.company)}` : ''}${client && client.email ? `<br>${esc(client.email)}` : ''}</td><td>Tanggal terbit: ${fmtLong(inv.issued)}<br>Jatuh tempo: ${fmtLong(inv.due)}<br>Status: ${esc(st.label)}${project ? `<br>Proyek: ${esc(project.name)}` : ''}</td></tr></table><div class="doc-total"><span>Total tagihan</span><b>${fmtRp(inv.amount)}</b></div><div class="doc-foot">Terima kasih telah bekerja sama dengan GECREATIV.</div></div></body></html>`;
  openPrintWindow(html);
}
function importDataFile(file) {
  if (!file) return;
  if (!isCeoUser()) { showToast(tr('Aksi ini hanya dapat dilakukan oleh CEO.'), 'error'); return; }
  if (file.size > 5 * 1024 * 1024) { showToast(tr('File cadangan terlalu besar (maksimal 5 MB).'), 'error'); return; }
  file.text().then(async text => {
    let parsed;
    try { parsed = JSON.parse(text); }
    catch (err) { showToast(tr('File tidak dapat dibaca. Pilih file cadangan JSON.'), 'error'); return; }
    const next = normalizeState(parsed);
    if (!next) { showToast(tr('Format file tidak dikenali. Gunakan file hasil Ekspor data.'), 'error'); return; }
    const total = next.team.length + next.clients.length + next.projects.length + next.tasks.length + next.invoices.length + next.expenses.length + next.events.length + next.leads.length + next.offers.length;
    if (!confirm(tr('Impor {n} data dari file “{file}”? Semua data saat ini akan diganti.', { n: total, file: file.name }))) return;
    state = next;
    if (api.enabled && api.user) {
      const mig = await apiRequest('/api/migrate', { method: 'POST', body: JSON.stringify({ data: next }) });
      if (!mig.ok) { const b = await mig.json().catch(() => ({})); showToast(b.error || tr('Gagal mengimpor data ke server.'), 'error'); return; }
      await syncStateFromServer();
    } else {
      save();
    }
    resetUiAfterReplace();
    render();
    showToast(tr('Data dari file berhasil diimpor.'));
  }).catch(() => showToast(tr('File tidak dapat dibaca.'), 'error'));
}

/* ---------- click handling ---------- */
document.addEventListener('click', async e => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return;
  if (target.classList.contains('overlay')) { ui.modal = null; render(); return; }
  const trigger = target.closest('[data-action]');
  if (!trigger) { closePopovers(target); return; }
  const action = trigger.dataset.action;
  const id = trigger.dataset.id || '';
  const actionPerm = {
    'pay-invoice': 'manageFinance', 'send-invoice': 'manageFinance', 'open-invoice': 'manageFinance', 'open-expense': 'manageFinance',
    'toggle-task': 'manageOperations', 'advance-task': 'manageOperations', 'open-task': 'manageOperations',
    'open-lead': 'manageOperations', 'open-offer': 'manageOperations', 'open-event': 'manageOperations',
    'advance-lead': 'manageOperations', 'convert-lead': 'manageOperations', 'send-offer': 'manageOperations', 'reject-offer': 'manageOperations',
    'export-report-csv': 'exportReports', 'export-report-pdf': 'exportReports', 'export-report-xlsx': 'exportReports',
    'export-invoices-csv': 'exportReports', 'export-invoices-pdf': 'exportReports', 'export-invoices-xlsx': 'exportReports',
    'export-data': 'resetData', 'import-data': 'resetData',
    'gd-connect': 'integrations', 'gd-disconnect': 'integrations', 'gd-save-folder': 'integrations'
  };
  if (actionPerm[action] && !guardPermission(actionPerm[action])) return;
  if (action === 'accept-offer' && (!guardPermission('manageOperations') || !guardPermission('manageFinance'))) return;

  if (action === 'open-sidebar') { ui.sidebarOpen = true; render(); return; }
  if (action === 'close-sidebar') { ui.sidebarOpen = false; render(); return; }
  if (action === 'toggle-add-menu') {
    const menu = document.getElementById('add-menu');
    if (!menu) return;
    const willOpen = menu.hidden;
    menu.hidden = !willOpen;
    trigger.setAttribute('aria-expanded', String(willOpen));
    if (willOpen) hideSearchBox();
    return;
  }
  closePopovers(target);

  switch (action) {
    case 'toggle-auth-mode': ui.authMode = ui.authMode === 'register' ? 'login' : 'register'; renderLogin(); return;
    case 'toggle-notifications': await toggleNotifications(); return;
    case 'notif-open': await openNotification(id, trigger.dataset.link || ''); return;
    case 'notif-read-all': await markAllNotificationsRead(); return;
    case 'run-reminders': await runRemindersNow(); return;
    case 'enable-browser-notif': await enableBrowserNotifications(); return;
    case 'refresh-audit': ui.auditData = null; ui.auditLoading = false; render(); return;
    case 'refresh-sessions': ui.sessionsData = null; ui.sessionsLoading = false; loadAccountSessions(); return;
    case 'logout-other-sessions': await logoutOtherSessions(); return;
    case 'set-audit-filter': ui.auditFilter = trigger.dataset.value || 'semua'; ui.auditData = null; ui.auditLoading = false; render(); return;
    case 'export-audit': await exportAuditCSV(); return;
    case 'refresh-monitor': ui.monitorData = null; ui.monitorLoading = false; render(); return;
    case 'refresh-owner': ui.ownerData = null; ui.ownerLoading = false; render(); return;
    case 'clear-owner-filters': ui.ownerQuery = ''; ui.ownerSort = 'activity'; render(); return;
    case 'open-owner-studio': ui.modal = { type: 'owner-studio', id }; ui.ownerDetail = { id, loading: true, data: null }; render(); loadOwnerDetail(id); return;
    case 'set-lang': setLang(trigger.dataset.value); return;
    case 'set-avatar': {
      const avatarId = trigger.dataset.value;
      if (findAvatar(avatarId)) await updateOwnAvatar({ avatarId, photo: '' });
      return;
    }
    case 'upload-avatar-photo': {
      const input = document.getElementById('avatar-photo-input');
      if (input) input.click();
      return;
    }
    case 'remove-avatar-photo': {
      if (await updateOwnAvatar({ photo: '' })) showToast(tr('Foto profil dihapus. Avatar dipakai kembali.'));
      return;
    }
    case 'upload-member-photo': {
      const input = document.getElementById('member-photo-input');
      if (input) input.click();
      return;
    }
    case 'remove-member-photo': {
      const modal = trigger.closest('.modal');
      if (!modal) return;
      const photoInput = modal.querySelector('input[name="photo"]');
      if (photoInput) photoInput.value = '';
      const avatarInput = modal.querySelector('input[name="avatarId"]');
      const avatarId = safeAvatarId(avatarInput && avatarInput.value);
      const preview = document.getElementById('member-avatar-preview');
      if (preview) preview.src = (findAvatar(avatarId) || AVATAR_OPTIONS[0]).src;
      modal.querySelectorAll('.avatar-option[data-action="pick-member-avatar"]').forEach(btn => btn.classList.toggle('active', btn.dataset.value === avatarId));
      trigger.style.display = 'none';
      return;
    }
    case 'pick-member-avatar': {
      const modal = trigger.closest('.modal');
      const avatarId = trigger.dataset.value;
      if (modal && findAvatar(avatarId)) {
        const input = modal.querySelector('input[name="avatarId"]');
        if (input) input.value = avatarId;
        const photoInput = modal.querySelector('input[name="photo"]');
        if (photoInput) photoInput.value = '';
        const preview = document.getElementById('member-avatar-preview');
        if (preview) preview.src = findAvatar(avatarId).src;
        const removeBtn = modal.querySelector('[data-action="remove-member-photo"]');
        if (removeBtn) removeBtn.style.display = 'none';
        modal.querySelectorAll('.avatar-option[data-action="pick-member-avatar"]').forEach(btn => btn.classList.toggle('active', btn === trigger));
      }
      return;
    }
    case 'set-chart-range': ui.chartRange = Number(trigger.dataset.value) || 6; render(); return;
    case 'search-open': handleSearchOpen(trigger.dataset.type, id); return;
    case 'open-project': openProject(id); return;
    case 'open-client': openClient(id); return;
    case 'open-task': openTask(id); return;
    case 'open-invoice': openInvoice(id); return;
    case 'open-expense': openExpense(id); return;
    case 'open-event': openEvent(id); return;
    case 'open-modal': openModalFromTrigger(trigger); return;
    case 'close-modal': ui.modal = null; render(); return;
    case 'close-drawer': ui.drawer = null; render(); return;
    case 'delete-deliverable': {
      const d = (state.deliverables || []).find(x => x.id === id);
      if (!d) return;
      if (!confirm(tr('Hapus hasil “{name}”? Tindakan ini tidak dapat dibatalkan.', { name: d.name }))) return;
      state.deliverables = (state.deliverables || []).filter(x => x.id !== id);
      save(); render(); showToast(tr('Hasil proyek dihapus.'));
      return;
    }
    case 'set-project-filter': ui.projectFilter = trigger.dataset.value || 'semua'; render(); return;
    case 'set-invoice-filter': ui.invoiceFilter = trigger.dataset.value || 'semua'; render(); return;
    case 'clear-project-filters': ui.projectFilter = 'semua'; ui.projectQuery = ''; render(); return;
    case 'clear-task-filters': ui.taskProject = 'semua'; ui.taskAssignee = 'semua'; ui.taskQuery = ''; render(); return;
    case 'clear-client-query': ui.clientQuery = ''; render(); return;
    case 'toggle-task': toggleTask(id); return;
    case 'advance-task': advanceTask(id); return;
    case 'pay-invoice': payInvoice(id); return;
    case 'send-invoice': sendInvoice(id); return;
    case 'prev-month': shiftMonth(-1); return;
    case 'next-month': shiftMonth(1); return;
    case 'go-today': {
      const now = new Date();
      ui.calMonth = new Date(now.getFullYear(), now.getMonth(), 1);
      ui.selectedDate = todayISO();
      render(); return;
    }
    case 'select-day': {
      const iso = trigger.dataset.date;
      if (!iso) return;
      const d = parseISO(iso);
      ui.selectedDate = iso;
      ui.calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
      render(); return;
    }
    case 'open-lead': openLead(id); return;
    case 'open-offer': openOffer(id); return;
    case 'open-member': openMember(id); return;
    case 'set-lead-filter': ui.leadFilter = trigger.dataset.value || 'semua'; render(); return;
    case 'set-offer-filter': ui.offerFilter = trigger.dataset.value || 'semua'; render(); return;
    case 'set-studio-view': ui.studioView = trigger.dataset.value === 'kalender' ? 'kalender' : 'papan'; render(); return;
    case 'clear-lead-filters': ui.leadFilter = 'semua'; ui.leadQuery = ''; render(); return;
    case 'clear-offer-filters': ui.offerFilter = 'semua'; ui.offerQuery = ''; render(); return;
    case 'advance-lead': advanceLead(id); return;
    case 'convert-lead': convertLeadAction(id); return;
    case 'send-offer': sendOffer(id); return;
    case 'accept-offer': acceptOffer(id); return;
    case 'reject-offer': rejectOffer(id); return;
    case 'add-offer-item': {
      const box = document.getElementById('offer-items');
      if (box) {
        box.insertAdjacentHTML('beforeend', offerItemRow({ description: '', qty: 1, price: '' }));
        const desc = box.lastElementChild ? box.lastElementChild.querySelector('[name="itemDesc"]') : null;
        if (desc) desc.focus();
      }
      return;
    }
    case 'remove-offer-item': {
      const box = document.getElementById('offer-items');
      const row = trigger.closest('.offer-item-row');
      if (box && row) {
        if (box.querySelectorAll('.offer-item-row').length > 1) row.remove();
        else row.querySelectorAll('input').forEach(inp => { inp.value = inp.name === 'itemQty' ? '1' : ''; });
        updateOfferTotal();
      }
      return;
    }
    case 'delete-entity': await deleteEntity(trigger.dataset.entity, id); return;
    case 'logout': await logout(); return;
    case 'export-data': exportData(); return;
    case 'upload-drive-attachment': {
      const input = document.getElementById('drive-upload-input');
      if (input) { input.dataset.projectId = id; input.click(); }
      return;
    }
    case 'gd-connect': await connectGoogleDrive(); return;
    case 'gd-disconnect': await disconnectGoogleDrive(); return;
    case 'gd-save-folder': await saveGoogleDriveFolder(); return;
    case 'gd-refresh': await loadGoogleDriveStatus(true); return;
    case 'export-report-csv': exportReportsCSV(); return;
    case 'export-report-xlsx': exportReportsXLSX(); return;
    case 'export-invoices-csv': exportInvoicesCSV(); return;
    case 'export-invoices-xlsx': exportInvoicesXLSX(); return;
    case 'export-invoices-pdf': exportInvoicesPDF(); return;
    case 'export-report-pdf': exportReportsPDF(); return;
    case 'print-invoice': printInvoice(id); return;
    case 'import-data': {
      const input = document.getElementById('import-file');
      if (input) input.click();
      return;
    }
    case 'reset-data': resetData(); return;
    case 'reset-empty': resetToEmpty(); return;
    default: return;
  }
});

/* ---------- form submit ---------- */
function isISODate(s) { return /^\d{4}-\d{2}-\d{2}$/.test(String(s || '')); }
async function handleFormSubmit(type, fd, id) {
  if (!guardPermission(typePermission(type))) return null;
  if (type === 'project') {
    const name = String(fd.get('name') || '').trim();
    const clientId = String(fd.get('clientId') || '');
    const category = String(fd.get('category') || 'Lainnya');
    const status = String(fd.get('status') || 'briefing');
    const startDate = String(fd.get('startDate') || '');
    const deadline = String(fd.get('deadline') || '');
    const budget = Math.max(0, Number(fd.get('budget')) || 0);
    if (!name) { showToast(tr('Nama proyek wajib diisi.'), 'error'); return null; }
    if (!clientById(clientId)) { showToast(tr('Pilih klien untuk proyek ini.'), 'error'); return null; }
    if (!isISODate(startDate) || !isISODate(deadline)) { showToast(tr('Tanggal mulai dan tenggat wajib diisi.'), 'error'); return null; }
    if (deadline < startDate) { showToast(tr('Tenggat tidak boleh sebelum tanggal mulai.'), 'error'); return null; }
    const data = {
      name, clientId, category: CATEGORIES.includes(category) ? category : 'Lainnya',
      status: PROJECT_STATUS[status] ? status : 'briefing', budget, startDate, deadline,
      team: fd.getAll('team').filter(tid => teamById(tid)), description: String(fd.get('description') || '').trim()
    };
    if (id) {
      const p = projectById(id);
      if (!p) { showToast(tr('Proyek tidak ditemukan.'), 'error'); return null; }
      Object.assign(p, data);
      return tr('Proyek berhasil diperbarui.');
    }
    state.projects.push({ id: uid('p'), ...data });
    ui.projectFilter = 'semua'; ui.projectQuery = '';
    return tr('Proyek baru berhasil dibuat.');
  }

  if (type === 'deliverable') {
    const projectId = String(ui.modal && ui.modal.projectId || '');
    const p = projectById(projectId);
    if (!p) { showToast(tr('Proyek tidak ditemukan.'), 'error'); return null; }
    if (!canManageDeliverables(p)) { showToast(tr('Anda tidak dapat menambah hasil proyek ini.'), 'error'); return null; }
    const kind = String(fd.get('type') || 'file') === 'link' ? 'link' : 'file';
    const name = String(fd.get('name') || '').trim();
    if (!name) { showToast(tr('Nama hasil wajib diisi.'), 'error'); return null; }
    let url = '';
    let size = 0;
    if (kind === 'file') {
      const file = fd.get('file');
      if (!file || !file.name) { showToast(tr('Pilih file hasil.'), 'error'); return null; }
      if (file.size > 25 * 1024 * 1024) { showToast(tr('File maksimal 25 MB.'), 'error'); return null; }
      if (api.enabled) {
        try {
          const base64 = await fileToBase64(file);
          const res = await apiRequest('/api/uploads', { method: 'POST', body: JSON.stringify({ filename: file.name, contentType: file.type || 'application/octet-stream', data: base64 }) });
          if (!res.ok) { const b = await res.json().catch(() => ({})); showToast(b.error || tr('Gagal mengunggah file.'), 'error'); return null; }
          const body = await res.json();
          url = body.url; size = body.size || file.size;
        } catch (err) { showToast(tr('Gagal mengunggah file.'), 'error'); return null; }
      } else {
        url = await fileToDataUrl(file); size = file.size;
      }
    } else {
      url = String(fd.get('url') || '').trim();
      if (!/^https?:\/\//i.test(url)) { showToast(tr('Link harus diawali http:// atau https://.'), 'error'); return null; }
    }
    const versionRaw = String(fd.get('version') || '').trim();
    const version = versionRaw ? Math.max(1, Number(versionRaw) || 1) : nextDeliverableVersion(projectId, name);
    const status = String(fd.get('status') || 'draft');
    const notes = String(fd.get('notes') || '').trim();
    const createdBy = api.enabled && api.user ? api.user.id : '';
    state.deliverables.push({ id: uid('d'), projectId, type: kind, name, url, version, status: ['draft','review','approved','revision'].includes(status) ? status : 'draft', notes, createdBy, createdAt: todayISO(), size });
    ui.modal = null;
    return tr('Hasil proyek berhasil ditambahkan.');
  }

  if (type === 'client') {
    const name = String(fd.get('name') || '').trim();
    if (!name) { showToast(tr('Nama klien wajib diisi.'), 'error'); return null; }
    const status = String(fd.get('status') || 'aktif') === 'prospek' ? 'prospek' : 'aktif';
    const data = {
      name, industry: String(fd.get('industry') || '').trim(), contact: String(fd.get('contact') || '').trim(),
      email: String(fd.get('email') || '').trim(), phone: String(fd.get('phone') || '').trim(), status,
      notes: String(fd.get('notes') || '').trim()
    };
    if (id) {
      const c = clientById(id);
      if (!c) { showToast(tr('Klien tidak ditemukan.'), 'error'); return null; }
      Object.assign(c, data);
      return tr('Data klien berhasil diperbarui.');
    }
    const color = CLIENT_COLORS[state.clients.length % CLIENT_COLORS.length];
    state.clients.push({ id: uid('c'), ...data, since: new Date().getFullYear(), bg: color.bg, fg: color.fg });
    ui.clientQuery = '';
    return tr('Klien baru berhasil ditambahkan.');
  }

  if (type === 'task') {
    const title = String(fd.get('title') || '').trim();
    const projectId = String(fd.get('projectId') || '');
    const assigneeId = String(fd.get('assigneeId') || '');
    const status = String(fd.get('status') || 'todo');
    const priority = String(fd.get('priority') || 'medium');
    const due = String(fd.get('due') || '');
    if (!title) { showToast(tr('Judul tugas wajib diisi.'), 'error'); return null; }
    if (!teamById(assigneeId)) { showToast(tr('Pilih penanggung jawab tugas.'), 'error'); return null; }
    if (!isISODate(due)) { showToast(tr('Tenggat tugas wajib diisi.'), 'error'); return null; }
    const existing = id ? taskById(id) : null;
    if (id && !existing) { showToast(tr('Tugas tidak ditemukan.'), 'error'); return null; }
    const nextStatus = TASK_STATUS[status] ? status : 'todo';
    const order = existing && existing.status === nextStatus && Number.isFinite(existing.order) ? existing.order : nextTaskOrder(nextStatus);
    const data = {
      title, projectId: projectById(projectId) ? projectId : '', assigneeId, status: nextStatus,
      priority: PRIORITY[priority] ? priority : 'medium', due, notes: String(fd.get('notes') || '').trim(), order,
      completedAt: nextStatus === 'done' ? ((existing && existing.completedAt) || todayISO()) : null
    };
    if (existing) { Object.assign(existing, data); return tr('Tugas berhasil diperbarui.'); }
    state.tasks.push({ id: uid('t'), ...data });
    ui.taskProject = 'semua'; ui.taskAssignee = 'semua'; ui.taskQuery = '';
    return tr('Tugas baru berhasil dibuat.');
  }

  if (type === 'invoice') {
    const number = String(fd.get('number') || '').trim();
    const clientId = String(fd.get('clientId') || '');
    const projectId = String(fd.get('projectId') || '');
    const amount = Number(fd.get('amount'));
    const issued = String(fd.get('issued') || '');
    const due = String(fd.get('due') || '');
    const status = String(fd.get('status') || 'terkirim');
    if (!number) { showToast(tr('Nomor invoice wajib diisi.'), 'error'); return null; }
    if (state.invoices.some(inv => inv.id !== id && String(inv.number).toLowerCase() === number.toLowerCase())) { showToast(tr('Nomor invoice sudah dipakai.'), 'error'); return null; }
    if (!clientById(clientId)) { showToast(tr('Pilih klien untuk invoice ini.'), 'error'); return null; }
    if (!(amount > 0)) { showToast(tr('Nominal invoice harus lebih dari nol.'), 'error'); return null; }
    if (!isISODate(issued) || !isISODate(due)) { showToast(tr('Tanggal terbit dan jatuh tempo wajib diisi.'), 'error'); return null; }
    if (due < issued) { showToast(tr('Jatuh tempo tidak boleh sebelum tanggal terbit.'), 'error'); return null; }
    const existing = id ? invoiceById(id) : null;
    if (id && !existing) { showToast(tr('Invoice tidak ditemukan.'), 'error'); return null; }
    const nextStatus = ['draft', 'terkirim', 'lunas'].includes(status) ? status : 'terkirim';
    const data = {
      number, clientId, projectId: projectById(projectId) ? projectId : '', amount, issued, due, status: nextStatus,
      paidDate: nextStatus === 'lunas' ? ((existing && existing.paidDate) || todayISO()) : null
    };
    if (existing) { Object.assign(existing, data); return tr('Invoice berhasil diperbarui.'); }
    state.invoices.push({ id: uid('i'), ...data });
    ui.invoiceFilter = 'semua';
    return tr('Invoice baru berhasil dibuat.');
  }

  if (type === 'expense') {
    const title = String(fd.get('title') || '').trim();
    const category = String(fd.get('category') || 'Lainnya');
    const amount = Number(fd.get('amount'));
    const date = String(fd.get('date') || '');
    const projectId = String(fd.get('projectId') || '');
    if (!title) { showToast(tr('Deskripsi pengeluaran wajib diisi.'), 'error'); return null; }
    if (!(amount > 0)) { showToast(tr('Nominal pengeluaran harus lebih dari nol.'), 'error'); return null; }
    if (!isISODate(date)) { showToast(tr('Tanggal pengeluaran wajib diisi.'), 'error'); return null; }
    const data = { title, category: EXPENSE_CATS.includes(category) ? category : 'Lainnya', amount, date, projectId: projectById(projectId) ? projectId : '' };
    if (id) {
      const x = expenseById(id);
      if (!x) { showToast(tr('Pengeluaran tidak ditemukan.'), 'error'); return null; }
      Object.assign(x, data);
      return tr('Pengeluaran berhasil diperbarui.');
    }
    state.expenses.push({ id: uid('x'), ...data });
    return tr('Pengeluaran berhasil dicatat.');
  }

  if (type === 'event') {
    const title = String(fd.get('title') || '').trim();
    const date = String(fd.get('date') || '');
    const time = String(fd.get('time') || '');
    const typeVal = String(fd.get('type') || 'meeting');
    const projectId = String(fd.get('projectId') || '');
    if (!title) { showToast(tr('Judul agenda wajib diisi.'), 'error'); return null; }
    if (!isISODate(date)) { showToast(tr('Tanggal agenda wajib diisi.'), 'error'); return null; }
    const data = {
      title, date, time: /^\d{2}:\d{2}$/.test(time) ? time : '', type: EVENT_TYPES[typeVal] ? typeVal : 'lainnya',
      projectId: projectById(projectId) ? projectId : ''
    };
    const d = parseISO(date);
    ui.calMonth = new Date(d.getFullYear(), d.getMonth(), 1);
    ui.selectedDate = date;
    if (id) {
      const ev = eventById(id);
      if (!ev) { showToast(tr('Jadwal tidak ditemukan.'), 'error'); return null; }
      Object.assign(ev, data);
      return tr('Jadwal berhasil diperbarui.');
    }
    state.events.push({ id: uid('e'), ...data });
    return tr('Jadwal baru berhasil ditambahkan.');
  }

  if (type === 'lead') {
    const name = String(fd.get('name') || '').trim();
    const company = String(fd.get('company') || '').trim();
    const email = String(fd.get('email') || '').trim();
    const phone = String(fd.get('phone') || '').trim();
    const source = String(fd.get('source') || 'Lainnya');
    const stage = String(fd.get('stage') || 'baru');
    const value = Math.max(0, Number(fd.get('value')) || 0);
    const ownerId = String(fd.get('ownerId') || '');
    const nextFollowUp = String(fd.get('nextFollowUp') || '');
    if (!name) { showToast(tr('Nama kontak lead wajib diisi.'), 'error'); return null; }
    if (nextFollowUp && !isISODate(nextFollowUp)) { showToast(tr('Tanggal tindak lanjut tidak valid.'), 'error'); return null; }
    const existing = id ? leadById(id) : null;
    if (id && !existing) { showToast(tr('Lead tidak ditemukan.'), 'error'); return null; }
    const data = {
      name, company, email, phone, source: LEAD_SOURCES.includes(source) ? source : 'Lainnya',
      stage: LEAD_STAGES[stage] ? stage : 'baru', value, ownerId: teamById(ownerId) ? ownerId : '',
      nextFollowUp, notes: String(fd.get('notes') || '').trim()
    };
    if (existing) {
      Object.assign(existing, data);
      if (existing.stage === 'menang' && !existing.clientId) {
        const cl = convertLeadToClient(existing, true);
        if (cl) return tr('Lead diperbarui. Klien “{name}” dibuat di modul Klien.', { name: cl.name });
      }
      return tr('Lead berhasil diperbarui.');
    }
    const created = { id: uid('l'), ...data, clientId: '', createdAt: todayISO() };
    state.leads.push(created);
    ui.leadFilter = 'semua'; ui.leadQuery = '';
    if (created.stage === 'menang') {
      const cl = convertLeadToClient(created, true);
      if (cl) return tr('Lead baru dibuat. Klien “{name}” dibuat di modul Klien.', { name: cl.name });
    }
    return tr('Lead baru berhasil dibuat.');
  }

  if (type === 'offer') {
    const number = String(fd.get('number') || '').trim();
    const title = String(fd.get('title') || '').trim();
    const clientId = String(fd.get('clientId') || '');
    const category = String(fd.get('category') || 'Lainnya');
    const status = String(fd.get('status') || 'draft');
    const issued = String(fd.get('issued') || '');
    const validUntil = String(fd.get('validUntil') || '');
    if (!number) { showToast(tr('Nomor penawaran wajib diisi.'), 'error'); return null; }
    if (state.offers.some(o => o.id !== id && String(o.number).toLowerCase() === number.toLowerCase())) { showToast(tr('Nomor penawaran sudah dipakai.'), 'error'); return null; }
    if (!title) { showToast(tr('Judul penawaran wajib diisi.'), 'error'); return null; }
    if (!clientById(clientId)) { showToast(tr('Pilih klien untuk penawaran ini.'), 'error'); return null; }
    if (!isISODate(issued) || !isISODate(validUntil)) { showToast(tr('Tanggal terbit dan masa berlaku wajib diisi.'), 'error'); return null; }
    if (validUntil < issued) { showToast(tr('Masa berlaku tidak boleh sebelum tanggal terbit.'), 'error'); return null; }
    const descs = fd.getAll('itemDesc').map(v => String(v || '').trim());
    const qtys = fd.getAll('itemQty');
    const prices = fd.getAll('itemPrice');
    const items = [];
    for (let i = 0; i < descs.length; i++) {
      const qty = Math.round(Number(qtys[i]) || 0);
      const price = Math.round(Number(prices[i]) || 0);
      if (!descs[i] && !price) continue;
      if (!descs[i]) { showToast(tr('Deskripsi item ke-{n} wajib diisi.', { n: i + 1 }), 'error'); return null; }
      if (!(qty > 0)) { showToast(tr('Jumlah item ke-{n} minimal 1.', { n: i + 1 }), 'error'); return null; }
      if (!(price > 0)) { showToast(tr('Harga item ke-{n} harus lebih dari nol.', { n: i + 1 }), 'error'); return null; }
      items.push({ id: uid('oi'), description: descs[i], qty, price });
    }
    if (!items.length) { showToast(tr('Tambahkan minimal satu item penawaran.'), 'error'); return null; }
    const existing = id ? offerById(id) : null;
    if (id && !existing) { showToast(tr('Penawaran tidak ditemukan.'), 'error'); return null; }
    const data = {
      number, title, clientId, category: CATEGORIES.includes(category) ? category : 'Lainnya',
      status: OFFER_STATUS[status] ? status : 'draft', issued, validUntil, notes: String(fd.get('notes') || '').trim(), items
    };
    if (existing) { Object.assign(existing, data); return tr('Penawaran berhasil diperbarui.'); }
    const leadId = ui.modal && ui.modal.leadId ? ui.modal.leadId : '';
    state.offers.push({ id: uid('o'), ...data, leadId: leadById(leadId) ? leadId : '', projectId: '', invoiceId: '' });
    ui.offerFilter = 'semua'; ui.offerQuery = '';
    return tr('Penawaran baru berhasil dibuat.');
  }

  if (type === 'team') {
    const name = String(fd.get('name') || '').trim();
    const role = String(fd.get('role') || '').trim();
    const email = String(fd.get('email') || '').trim();
    if (!name) { showToast(tr('Nama anggota tim wajib diisi.'), 'error'); return null; }
    const avatarId = findAvatar(fd.get('avatarId')) ? String(fd.get('avatarId')) : '';
    const photo = safePhoto(fd.get('photo'));
    const systemRole = String(fd.get('systemRole') || '');
    if (api.enabled && api.user) {
      if (!can('manageUsers')) { showToast(tr('Hanya CEO yang dapat mengelola anggota tim.'), 'error'); return null; }
      if (id) {
        const payload = { name, position: role, email, avatarId: avatarId || undefined, photo };
        if (isCeoUser() && systemRole) payload.systemRole = systemRole;
        const res = await apiRequest(`/api/users/${encodeURIComponent(id)}`, { method: 'PATCH', body: JSON.stringify(payload) });
        const body = await res.json().catch(() => ({}));
        if (!res.ok) { showToast(body.error || tr('Gagal memperbarui anggota.'), 'error'); return null; }
        await syncStateFromServer();
        return tr('Data anggota tim berhasil diperbarui.');
      }
      const payload = { name, position: role, email, avatarId: avatarId || undefined, photo };
      if (isCeoUser() && systemRole) payload.systemRole = systemRole;
      const res = await apiRequest('/api/users', { method: 'POST', body: JSON.stringify(payload) });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) { showToast(body.error || tr('Gagal menambah anggota.'), 'error'); return null; }
      await syncStateFromServer();
      return tr('Anggota tim baru berhasil ditambahkan.');
    }
    if (id) {
      const t = teamById(id);
      if (!t) { showToast(tr('Anggota tim tidak ditemukan.'), 'error'); return null; }
      const existingAvatarId = findAvatar(t.avatarId) ? t.avatarId : AVATAR_OPTIONS[0].id;
      Object.assign(t, { name, role, email, initials: initials(name), avatarId: avatarId || existingAvatarId, photo });
      return tr('Data anggota tim berhasil diperbarui.');
    }
    const color = CLIENT_COLORS[state.team.length % CLIENT_COLORS.length];
    state.team.push({ id: uid('u'), name, role, email, initials: initials(name), bg: color.bg, fg: color.fg, avatarId: avatarId || AVATAR_OPTIONS[state.team.length % AVATAR_OPTIONS.length].id, photo });
    return tr('Anggota tim baru berhasil ditambahkan.');
  }
  return null;
}

document.addEventListener('submit', async e => {
  const target = e.target instanceof Element ? e.target : null;
  if (!target) return;
  if (target.id === 'login-form') {
    e.preventDefault();
    if (!target.reportValidity()) return;
    await handleLogin(target);
    return;
  }
  if (target.id === 'register-form') {
    e.preventDefault();
    if (!target.reportValidity()) return;
    await handleRegister(target);
    return;
  }
  if (target.id === 'reminders-form') {
    e.preventDefault();
    saveReminders(new FormData(target));
    return;
  }
  if (target.id === 'password-form') {
    e.preventDefault();
    if (!target.reportValidity()) return;
    await changePassword(new FormData(target));
    target.reset();
    return;
  }
  if (target.id === 'settings-form') {
    e.preventDefault();
    saveProfile(new FormData(target));
    return;
  }
  const form = target.closest('#modal-form');
  if (!form) return;
  e.preventDefault();
  if (!form.reportValidity()) return;
  const type = form.dataset.entity;
  const id = form.dataset.id || '';
  const msg = await handleFormSubmit(type, new FormData(form), id);
  if (!msg) return;
  save();
  ui.modal = null;
  render();
  showToast(msg);
});

/* ---------- delete ---------- */
async function deleteEntity(entity, id) {
  if (!id) return;
  const entityPerm = entity === 'member' ? 'manageUsers' : (entity === 'invoice' || entity === 'expense') ? 'manageFinance' : 'manageOperations';
  if (!guardPermission(entityPerm, entity === 'member' ? 'Hanya CEO yang dapat menghapus anggota.' : undefined)) return;
  if (entity === 'project') {
    const p = projectById(id);
    if (!p) return;
    const tCount = projectTasks(id).length;
    if (!confirm(tr('Hapus proyek “{name}”? {n} tugas dan jadwal terkait ikut dihapus. Invoice terkait tetap tersimpan tanpa proyek.', { name: p.name, n: tCount }))) return;
    state.projects = state.projects.filter(x => x.id !== id);
    state.tasks = state.tasks.filter(t => t.projectId !== id);
    state.events = state.events.filter(ev => ev.projectId !== id);
    state.invoices.forEach(inv => { if (inv.projectId === id) inv.projectId = ''; });
    state.offers.forEach(o => { if (o.projectId === id) o.projectId = ''; });
    if (ui.drawer && ui.drawer.type === 'project' && ui.drawer.id === id) ui.drawer = null;
    ui.modal = null; save(); render();
    showToast(tr('Proyek berhasil dihapus.'));
    return;
  }
  if (entity === 'client') {
    const c = clientById(id);
    if (!c) return;
    const pids = new Set(state.projects.filter(p => p.clientId === id).map(p => p.id));
    const invCount = state.invoices.filter(i => i.clientId === id || pids.has(i.projectId)).length;
    if (!confirm(tr('Hapus klien “{name}”? {p} proyek, {i} invoice, tugas, dan jadwal terkait ikut dihapus.', { name: c.name, p: pids.size, i: invCount }))) return;
    state.clients = state.clients.filter(x => x.id !== id);
    state.projects = state.projects.filter(p => p.clientId !== id);
    state.tasks = state.tasks.filter(t => !pids.has(t.projectId));
    state.events = state.events.filter(ev => !pids.has(ev.projectId));
    state.invoices = state.invoices.filter(i => i.clientId !== id && !pids.has(i.projectId));
    state.offers = state.offers.filter(o => o.clientId !== id);
    state.leads.forEach(l => { if (l.clientId === id) l.clientId = ''; });
    if (ui.drawer) {
      if (ui.drawer.type === 'client' && ui.drawer.id === id) ui.drawer = null;
      else if (ui.drawer.type === 'project' && pids.has(ui.drawer.id)) ui.drawer = null;
    }
    ui.modal = null; ui.searchOpen = false; ui.searchQuery = ''; save(); render();
    showToast(tr('Klien dan data terkait berhasil dihapus.'));
    return;
  }
  if (entity === 'task') {
    const t = taskById(id);
    if (!t || !confirm(tr('Hapus tugas “{title}”?', { title: t.title }))) return;
    state.tasks = state.tasks.filter(x => x.id !== id);
    ui.modal = null; save(); render(); showToast(tr('Tugas berhasil dihapus.'));
    return;
  }
  if (entity === 'invoice') {
    const inv = invoiceById(id);
    if (!inv || !confirm(tr('Hapus invoice {number}? Tindakan ini tidak dapat dibatalkan.', { number: inv.number }))) return;
    state.invoices = state.invoices.filter(x => x.id !== id);
    state.offers.forEach(o => { if (o.invoiceId === id) o.invoiceId = ''; });
    ui.modal = null; save(); render(); showToast(tr('Invoice berhasil dihapus.'));
    return;
  }
  if (entity === 'expense') {
    const x = expenseById(id);
    if (!x || !confirm(tr('Hapus pengeluaran “{title}”?', { title: x.title }))) return;
    state.expenses = state.expenses.filter(v => v.id !== id);
    ui.modal = null; save(); render(); showToast(tr('Pengeluaran berhasil dihapus.'));
    return;
  }
  if (entity === 'event') {
    const ev = eventById(id);
    if (!ev || !confirm(tr('Hapus jadwal “{title}”?', { title: ev.title }))) return;
    state.events = state.events.filter(v => v.id !== id);
    ui.modal = null; save(); render(); showToast(tr('Jadwal berhasil dihapus.'));
    return;
  }
  if (entity === 'lead') {
    const l = leadById(id);
    if (!l || !confirm(tr('Hapus lead “{name}”? Data klien dan penawaran yang sudah terhubung tetap tersimpan.', { name: `${l.name}${l.company ? ' — ' + l.company : ''}` }))) return;
    state.leads = state.leads.filter(x => x.id !== id);
    ui.modal = null; save(); render(); showToast(tr('Lead berhasil dihapus.'));
    return;
  }
  if (entity === 'offer') {
    const o = offerById(id);
    if (!o || !confirm(tr('Hapus penawaran {number}? Proyek dan invoice yang sudah dibuat tetap tersimpan.', { number: o.number }))) return;
    state.offers = state.offers.filter(x => x.id !== id);
    ui.modal = null; save(); render(); showToast(tr('Penawaran berhasil dihapus.'));
    return;
  }
  if (entity === 'team') {
    const t = teamById(id);
    if (!t) return;
    if (state.team.length <= 1) { showToast(tr('Minimal harus ada satu anggota tim.'), 'error'); return; }
    const assigned = state.tasks.filter(x => x.assigneeId === id).length;
    if (!confirm(tr('Hapus anggota “{name}”? {n} tugas akan menjadi tanpa PIC dan anggota dikeluarkan dari tim proyek.', { name: t.name, n: assigned }))) return;
    if (api.enabled && api.user) {
      const res = await apiRequest(`/api/users/${encodeURIComponent(id)}`, { method: 'DELETE' });
      const body = await res.json().catch(() => ({}));
      if (!res.ok) { showToast(body.error || tr('Gagal menghapus anggota.'), 'error'); return; }
      await syncStateFromServer();
      if (ui.drawer && ui.drawer.type === 'member' && ui.drawer.id === id) ui.drawer = null;
      ui.modal = null; render(); showToast(tr('Anggota tim berhasil dihapus.'));
      return;
    }
    state.team = state.team.filter(x => x.id !== id);
    state.tasks.forEach(x => { if (x.assigneeId === id) x.assigneeId = ''; });
    state.projects.forEach(p => { if (Array.isArray(p.team)) p.team = p.team.filter(tid => tid !== id); });
    state.leads.forEach(l => { if (l.ownerId === id) l.ownerId = ''; });
    if (ui.drawer && ui.drawer.type === 'member' && ui.drawer.id === id) ui.drawer = null;
    ui.modal = null; save(); render(); showToast(tr('Anggota tim berhasil dihapus.'));
    return;
  }
}

/* ---------- inputs, search, keyboard ---------- */
document.addEventListener('focusin', e => {
  const t = e.target;
  if (t && t.id === 'global-search') {
    if (!ui.searchOpen) ui.searchOpen = true;
    updateSearchResults();
  }
});

document.addEventListener('input', e => {
  const el = e.target;
  if (!el || !el.dataset) return;
  if (el.id === 'global-search') {
    ui.searchQuery = el.value;
    ui.searchOpen = true;
    updateSearchResults();
    return;
  }
  if (el.closest && el.closest('#offer-items')) { updateOfferTotal(); return; }
  const key = el.dataset.filter;
  if (key) {
    ui[key] = el.value;
    const focusId = el.id;
    render();
    const next = document.getElementById(focusId);
    if (next) {
      next.focus();
      try { next.setSelectionRange(next.value.length, next.value.length); } catch (err) { /* noop */ }
    }
  }
});

document.addEventListener('change', async e => {
  const el = e.target;
  if (el && el.id === 'import-file') {
    const file = el.files && el.files[0];
    el.value = '';
    importDataFile(file);
    return;
  }
  if (el && el.id === 'avatar-photo-input') {
    const file = el.files && el.files[0];
    el.value = '';
    handleAvatarPhotoFile(file);
    return;
  }
  if (el && el.id === 'member-photo-input') {
    const file = el.files && el.files[0];
    el.value = '';
    handleMemberPhotoFile(file);
    return;
  }
  if (el && el.id === 'drive-upload-input') {
    const file = el.files && el.files[0];
    const projectId = el.dataset.projectId || '';
    el.value = '';
    await uploadToGoogleDrive(file, projectId);
    return;
  }
  if (el && el.classList && el.classList.contains('deliverable-status')) {
    const d = (state.deliverables || []).find(x => x.id === el.dataset.deliverableId);
    if (d) { d.status = el.value; save(); render(); showToast(tr('Status hasil diperbarui.')); }
    return;
  }
  if (el && el.tagName === 'SELECT' && el.dataset && el.dataset.filter) {
    ui[el.dataset.filter] = el.value;
    render();
  }
});

document.addEventListener('keydown', e => {
  const t = e.target instanceof Element ? e.target : null;
  if ((e.metaKey || e.ctrlKey) && String(e.key).toLowerCase() === 'k') {
    e.preventDefault();
    const input = document.getElementById('global-search');
    if (input) { ui.searchOpen = true; input.focus(); updateSearchResults(); }
    return;
  }
  if (e.key === 'Escape') {
    if (ui.modal) { ui.modal = null; render(); return; }
    if (ui.drawer) { ui.drawer = null; render(); return; }
    if (ui.sidebarOpen) { ui.sidebarOpen = false; render(); return; }
    const menu = document.getElementById('add-menu');
    if (menu && !menu.hidden) {
      menu.hidden = true;
      const btn = document.querySelector('[data-action="toggle-add-menu"]');
      if (btn) btn.setAttribute('aria-expanded', 'false');
      return;
    }
    if (ui.searchOpen) hideSearchBox();
    return;
  }
  if (e.key === '/' && t && !/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) && !t.isContentEditable) {
    e.preventDefault();
    const input = document.getElementById('global-search');
    if (input) { ui.searchOpen = true; input.focus(); updateSearchResults(); }
    return;
  }
  if ((e.key === 'Enter' || e.key === ' ') && t && t.matches('[role="button"][tabindex]')) {
    e.preventDefault();
    t.click();
  }
});

/* ---------- drag & drop kanban ---------- */
function cleanupDrag() {
  dragTaskId = null;
  dragOverCol = null;
  dragCardHeight = 0;
  if (dragPlaceholder && dragPlaceholder.parentElement) dragPlaceholder.remove();
  dragPlaceholder = null;
  document.querySelectorAll('.tcard.dragging').forEach(c => c.classList.remove('dragging'));
  document.querySelectorAll('.kcol.drag-over').forEach(c => c.classList.remove('drag-over'));
}
function dropIndexInColumn(body) {
  if (!body || !dragPlaceholder || dragPlaceholder.parentElement !== body) return null;
  const cards = [...body.querySelectorAll('.tcard:not(.dragging)')];
  return cards.filter(c => dragPlaceholder.compareDocumentPosition(c) & Node.DOCUMENT_POSITION_PRECEDING).length;
}
function placeDragPlaceholder(col, clientY) {
  const body = col.querySelector('.kcol-body');
  if (!body) return;
  if (!dragPlaceholder) {
    dragPlaceholder = document.createElement('div');
    dragPlaceholder.className = 'tplaceholder';
    dragPlaceholder.setAttribute('aria-hidden', 'true');
  }
  dragPlaceholder.style.height = `${dragCardHeight}px`;
  const cards = [...body.querySelectorAll('.tcard:not(.dragging)')];
  const before = cards.find(card => {
    const r = card.getBoundingClientRect();
    return clientY < r.top + r.height / 2;
  }) || null;
  const inBody = dragPlaceholder.parentElement === body;
  if (inBody && (before ? dragPlaceholder.nextElementSibling === before : !dragPlaceholder.nextElementSibling)) return;
  const rects = captureTaskRects();
  if (before) body.insertBefore(dragPlaceholder, before);
  else body.appendChild(dragPlaceholder);
  animateTaskShift(rects, null);
}
document.addEventListener('dragstart', e => {
  const target = e.target instanceof Element ? e.target : null;
  const card = target ? target.closest('.tcard') : null;
  if (!card) return;
  dragTaskId = card.dataset.id;
  dragCardHeight = card.getBoundingClientRect().height;
  try {
    e.dataTransfer.setData('text/plain', dragTaskId);
    e.dataTransfer.effectAllowed = 'move';
  } catch (err) { /* noop */ }
  card.classList.add('dragging');
});
document.addEventListener('dragend', cleanupDrag);
document.addEventListener('dragover', e => {
  const target = e.target instanceof Element ? e.target : null;
  const col = target ? target.closest('.kcol') : null;
  if (!col || !dragTaskId) return;
  e.preventDefault();
  try { e.dataTransfer.dropEffect = 'move'; } catch (err) { /* noop */ }
  if (dragOverCol && dragOverCol !== col) dragOverCol.classList.remove('drag-over');
  dragOverCol = col;
  col.classList.add('drag-over');
  placeDragPlaceholder(col, e.clientY);
});
document.addEventListener('dragleave', e => {
  const target = e.target instanceof Element ? e.target : null;
  const col = target ? target.closest('.kcol') : null;
  if (col && !col.contains(e.relatedTarget)) {
    col.classList.remove('drag-over');
    if (dragOverCol === col) dragOverCol = null;
  }
});
document.addEventListener('drop', e => {
  const target = e.target instanceof Element ? e.target : null;
  const col = target ? target.closest('.kcol') : null;
  if (!col) return;
  e.preventDefault();
  let id = dragTaskId;
  try { id = e.dataTransfer.getData('text/plain') || dragTaskId; } catch (err) { /* noop */ }
  const status = col.dataset.status;
  const index = dropIndexInColumn(col.querySelector('.kcol-body'));
  dragTaskId = null;
  if (id) moveTask(id, status, index);
  cleanupDrag();
});

/* ---------- routing ---------- */
window.addEventListener('hashchange', () => {
  const parsed = parseHash();
  ui.route = parsed.route;
  if (parsed.view) ui.studioView = parsed.view;
  ui.drawer = null; ui.modal = null; ui.sidebarOpen = false; ui.searchOpen = false; ui.searchQuery = '';
  render();
  if (api.enabled && api.user && parsed.route === 'pengaturan') loadGoogleDriveStatus();
  window.scrollTo(0, 0);
  if (pendingAfterRoute) {
    const fn = pendingAfterRoute;
    pendingAfterRoute = null;
    fn();
  }
});

let clientErrorCount = 0;
function reportClientError(message, stack) {
  if (!api.enabled || !api.user || clientErrorCount >= 10) return;
  clientErrorCount += 1;
  try {
    fetch('/api/client-errors', {
      method: 'POST', keepalive: true,
      headers: { 'Content-Type': 'application/json', ...(api.token ? { Authorization: 'Bearer ' + api.token } : {}) },
      body: JSON.stringify({ message: String(message || 'Kesalahan browser').slice(0, 500), stack: String(stack || '').slice(0, 2000), path: (location.hash || location.pathname || '').slice(0, 300) })
    }).catch(() => {});
  } catch (err) { /* noop */ }
}
window.addEventListener('error', e => reportClientError(e.message || 'Error', e.error && e.error.stack));
window.addEventListener('unhandledrejection', e => { const r = e.reason; reportClientError(r && r.message ? r.message : String(r), r && r.stack); });

async function bootApp() {
  syncLangLocale();
  try {
    const res = await fetch('/api/health', { credentials: 'same-origin' });
    if (res.ok) {
      api.enabled = true;
      const ok = await refreshSession();
      if (ok) {
        await loadServerState();
        await loadGoogleDriveStatus(true);
        const q = new URLSearchParams(location.search);
        if (q.get('gd') === 'connected') { showToast(tr('Google Drive berhasil terhubung.')); history.replaceState(null, '', location.pathname + location.hash); }
        else if (q.get('gd') === 'error') { showToast(tr('Gagal menghubungkan Google Drive.'), 'error'); history.replaceState(null, '', location.pathname + location.hash); }
        else if (q.get('gd') === 'forbidden') { showToast(tr('Hanya CEO yang bisa menghubungkan Google Drive.'), 'error'); history.replaceState(null, '', location.pathname + location.hash); }
        if (q.get('google') === 'error') { showToast(tr('Login dengan Google gagal.'), 'error'); history.replaceState(null, '', location.pathname + location.hash); }
        return;
      }
      renderLogin();
      return;
    }
  } catch (err) { /* fallback local */ }
  state = load();
  render();
}
bootApp();

